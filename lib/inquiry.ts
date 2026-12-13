import { VENUE_INFO } from "./venue-data.ts";

export const CELEBRATION_OPTIONS = [
  "Wedding",
  "Reception",
  "Engagement / Roka",
  "Rice Ceremony (Annaprasan)",
  "Birthday Celebration",
  "Anniversary",
  "Upanayan",
  "Corporate Event / Seminar",
  "Other Celebration",
] as const;

export const FLOOR_OPTIONS = [
  "Decide with booking desk",
  "Both Floors (Recommended for peak season / ~400–500 guests)",
  "First Floor only (Ceremony stage, lounge & mocktail bar)",
  "Ground Floor only (Dining, buffet & rear kitchen)",
] as const;

export interface InquiryFormValues {
  name: string;
  phone: string;
  email?: string;
  celebrationType: string;
  preferredDate: string;
  floorOption: string;
  notes: string;
}

export type InquiryField = keyof InquiryFormValues;

export interface ParsedIndianPhone {
  valid: boolean;
  digits10: string;
  formattedDisplay: string;
  e164: string;
}

export function parseIndianPhone(raw: string): ParsedIndianPhone {
  const stripped = raw.replace(/[\s\-().+]/g, "");
  let digits = stripped;

  if (digits.startsWith("91") && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith("0") && digits.length === 11) {
    digits = digits.slice(1);
  }

  const valid = /^[6-9]\d{9}$/.test(digits);
  return {
    valid,
    digits10: digits,
    formattedDisplay: valid ? `+91 ${digits}` : raw.trim(),
    e164: valid ? `91${digits}` : "",
  };
}

export function getTodayLocalISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function validateInquiryField(
  field: InquiryField,
  values: InquiryFormValues
): string | undefined {
  const value = (values[field] ?? "").trim();

  switch (field) {
    case "name":
      if (!value) return "Enter your name so our desk knows who to address.";
      if (value.length < 2) return "Enter at least 2 characters for your name.";
      if (value.length > 100) return "Keep your name under 100 characters.";
      return undefined;

    case "phone": {
      if (!value) return "Enter a 10-digit Indian mobile or WhatsApp number.";
      const parsed = parseIndianPhone(value);
      if (!parsed.valid) {
        return "Enter a valid 10-digit Indian mobile number (with or without +91).";
      }
      return undefined;
    }

    case "email": {
      if (!value) return undefined;
      if (value.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        return "Enter a valid email address.";
      }
      return undefined;
    }

    case "celebrationType":
      if (!value) return "Select the celebration or event type.";
      return undefined;

    case "preferredDate": {
      if (!value) return "Choose your preferred event date.";
      const today = getTodayLocalISO();
      if (value < today) {
        return "Choose today or an upcoming date.";
      }
      return undefined;
    }

    case "notes":
      if (value.length > 400) {
        return "Keep guest count and notes within 400 characters.";
      }
      return undefined;

    default:
      return undefined;
  }
}

export function validateInquiryAll(
  values: InquiryFormValues
): Partial<Record<InquiryField, string>> {
  const fields: InquiryField[] = [
    "name",
    "phone",
    "email",
    "celebrationType",
    "preferredDate",
    "notes",
  ];
  const errors: Partial<Record<InquiryField, string>> = {};
  for (const f of fields) {
    const err = validateInquiryField(f, values);
    if (err) errors[f] = err;
  }
  return errors;
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return "";
  const parts = isoDate.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const DEFAULT_WEB3FORMS_ACCESS_KEY = "34482ae3-6362-4cd0-9c73-26cdc973f828";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const SUBMISSION_TIMEOUT_MS = 12_000;

export interface BuildInquiryOptions {
  requestWalkthrough?: boolean;
}

export interface SubmitInquiryOptions extends BuildInquiryOptions {
  source?: "contact_section" | "inquiry_drawer";
  honeypot?: string;
  fetchImpl?: typeof fetch;
}

export interface InquirySubmissionResult {
  ok: boolean;
  delivered: boolean;
  message: string;
  error?: string;
}

export function getWeb3FormsAccessKey(): string {
  const envKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
  return envKey || DEFAULT_WEB3FORMS_ACCESS_KEY;
}

/** Strips ASCII control characters and collapses newlines to prevent header/subject injection. */
export function sanitizeSingleLine(value: string): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function sanitizeMultiline(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

export function buildInquiryMessage(
  values: InquiryFormValues,
  options?: BuildInquiryOptions
): string {
  const parsedPhone = parseIndianPhone(values.phone);
  const trimmedEmail = sanitizeSingleLine(values.email ?? "");
  const safeName = sanitizeSingleLine(values.name);
  const safeNotes = sanitizeMultiline(values.notes);
  const lines = [
    `Hello ${VENUE_INFO.officialName} Booking Desk,`,
    `I would like to request a quote for an upcoming event:`,
    ``,
    `• Name: ${safeName}`,
    `• Contact: ${parsedPhone.formattedDisplay}`,
    ...(trimmedEmail ? [`• Email: ${trimmedEmail}`] : []),
    `• Celebration: ${sanitizeSingleLine(values.celebrationType)}`,
    `• Preferred Date: ${formatReadableDate(values.preferredDate)}`,
    `• Floor Preference: ${sanitizeSingleLine(values.floorOption || FLOOR_OPTIONS[0])}`,
  ];

  if (options?.requestWalkthrough) {
    lines.push(
      `• Venue Walk-through: Yes, please suggest an inspection slot (${VENUE_INFO.hours.inspectionWindow}).`
    );
  }

  if (safeNotes) {
    lines.push(`• Guest Count & Notes: ${safeNotes}`);
  }

  lines.push(``);
  lines.push(`Please share date availability and a customized quote.`);
  return lines.join("\n");
}

export function buildWeb3FormsPayload(
  values: InquiryFormValues,
  options?: SubmitInquiryOptions
) {
  const parsedPhone = parseIndianPhone(values.phone);
  const safeName = sanitizeSingleLine(values.name);
  const safeEmail = sanitizeSingleLine(values.email ?? "");
  const safeCelebration = sanitizeSingleLine(values.celebrationType);
  const safeFloor = sanitizeSingleLine(values.floorOption || FLOOR_OPTIONS[0]);
  const safeNotes = sanitizeMultiline(values.notes);
  const formattedDate = formatReadableDate(values.preferredDate);
  const message = buildInquiryMessage(values, options);

  return {
    access_key: getWeb3FormsAccessKey(),
    subject: `New Venue Inquiry - The Raj Mahaal (${safeCelebration} · ${formattedDate})`,
    from_name: "THE RAJ MAHAAL Website",
    ...(safeEmail ? { replyto: safeEmail, email: safeEmail } : {}),
    name: safeName,
    phone: parsedPhone.formattedDisplay,
    event: safeCelebration,
    date: `${formattedDate} (${values.preferredDate})`,
    floor_preference: safeFloor,
    venue_walkthrough: options?.requestWalkthrough
      ? `Requested (${VENUE_INFO.hours.inspectionWindow})`
      : "Not requested",
    notes: safeNotes || "None",
    source: options?.source ?? "website",
    message,
    botcheck: false,
  };
}

export async function submitVenueInquiry(
  values: InquiryFormValues,
  options?: SubmitInquiryOptions
): Promise<InquirySubmissionResult> {
  const message = buildInquiryMessage(values, options);

  // Silent honeypot rejection: acknowledge without hitting external relay
  if (options?.honeypot && options.honeypot.trim().length > 0) {
    return {
      ok: true,
      delivered: false,
      message,
    };
  }

  const fetchFn = options?.fetchImpl ?? fetch;
  const payload = buildWeb3FormsPayload(values, options);
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), SUBMISSION_TIMEOUT_MS);

  try {
    const response = await fetchFn(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = (await response.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
    } | null;

    if (!response.ok || !data?.success) {
      return {
        ok: false,
        delivered: false,
        message,
        error:
          data?.message ||
          "We could not submit the form online right now. Please send via WhatsApp or call our desk directly.",
      };
    }

    return {
      ok: true,
      delivered: true,
      message,
    };
  } catch (err) {
    const timedOut = err instanceof Error && err.name === "AbortError";
    return {
      ok: false,
      delivered: false,
      message,
      error: timedOut
        ? "The request timed out. You can retry or send your details instantly via WhatsApp."
        : "Network issue while sending your inquiry. You can retry or send directly via WhatsApp.",
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${VENUE_INFO.contact.primaryWhatsappDigits}?text=${encodeURIComponent(
    message
  )}`;
}
