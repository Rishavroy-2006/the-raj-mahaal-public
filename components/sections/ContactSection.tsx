"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  CaretDown,
  Check,
  Clock,
  Copy,
  FacebookLogo,
  InstagramLogo,
  MapPinLine,
  Phone,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { VENUE_INFO } from "@/lib/venue-data";
import {
  buildWhatsAppUrl,
  CELEBRATION_OPTIONS,
  FLOOR_OPTIONS,
  getTodayLocalISO,
  parseIndianPhone,
  submitVenueInquiry,
  validateInquiryAll,
  validateInquiryField,
  type InquiryField,
  type InquiryFormValues,
} from "@/lib/inquiry";
import { trackVenueEvent } from "@/lib/analytics";
import { TrackedLink } from "@/components/ui/TrackedLink";
import {
  AlponaDivider,
  AlponaMandala,
  KalkaCorner,
  ToporMukutDuo,
} from "@/components/ui/BengaliMotifs";

const CONTACT_WA_URL = buildWhatsAppUrl(
  `Hello ${VENUE_INFO.officialName} Booking Desk, I would like to inquire about booking an event.`
);

const INITIAL_VALUES: InquiryFormValues = {
  name: "",
  phone: "",
  email: "",
  celebrationType: CELEBRATION_OPTIONS[0],
  preferredDate: "",
  floorOption: FLOOR_OPTIONS[0],
  notes: "",
};

const FIELD_ORDER: InquiryField[] = [
  "name",
  "phone",
  "email",
  "celebrationType",
  "preferredDate",
  "notes",
];

function formatLocalNumber(displayPhone: string): string {
  return displayPhone.replace(/^\+91\s*/, "");
}

const SHORT_FLOOR_LABELS: Record<(typeof FLOOR_OPTIONS)[number], string> = {
  "Decide with booking desk": "Decide with desk",
  "Both Floors (Recommended for peak season / ~400–500 guests)": "Both floors (Up to 500 guests)",
  "First Floor only (Ceremony stage, lounge & mocktail bar)": "First floor only",
  "Ground Floor only (Dining, buffet & rear kitchen)": "Ground floor only",
};

const kickerLabelClass =
  "text-xs font-bold tracking-[0.14em] text-[#5c484c] uppercase transition-colors group-focus-within:text-[#1a1214]";

const underlineFieldBaseClass =
  "focus-light mt-1.5 block min-h-11 w-full rounded-none border-0 border-b-2 bg-transparent px-0 py-2 text-base font-medium text-[#1a1214] placeholder:font-normal placeholder:italic placeholder:text-[#6e5b5f] transition-colors disabled:cursor-not-allowed disabled:opacity-55";

const socialCircleClass =
  "focus-dark inline-flex h-10 w-10 items-center justify-center rounded-full border border-interactive/45 bg-[#160e10] text-interactive-dark-ink transition-[color,background-color,border-color,transform] duration-150 hover:border-interactive-dark-ink hover:bg-interactive/15 active:scale-95";

export function ContactSection() {
  const [values, setValues] = useState<InquiryFormValues>(INITIAL_VALUES);
  const [requestWalkthrough, setRequestWalkthrough] = useState(true);
  const [touched, setTouched] = useState<Partial<Record<InquiryField, boolean>>>({});
  const [errors, setErrors] = useState<Partial<Record<InquiryField, string>>>({});
  const [hasSubmittedAttempt, setHasSubmittedAttempt] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fallbackMessage, setFallbackMessage] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);

  const errorSummaryRef = useRef<HTMLDivElement | null>(null);
  const todayISO = useMemo(() => getTodayLocalISO(), []);

  const primaryLocalPhone = formatLocalNumber(
    VENUE_INFO.contact.primaryPhoneDisplay
  );
  const secondaryLocalPhone = formatLocalNumber(
    VENUE_INFO.contact.secondaryPhoneDisplay
  );

  const handleFieldChange = (field: InquiryField, nextValue: string) => {
    const nextValues = { ...values, [field]: nextValue };
    setValues(nextValues);
    if (touched[field] || hasSubmittedAttempt) {
      const nextErr = validateInquiryField(field, nextValues);
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }
  };

  const handleFieldBlur = (field: InquiryField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErr = validateInquiryField(field, values);
    setErrors((prev) => ({ ...prev, [field]: nextErr }));

    if (field === "phone" && values.phone.trim()) {
      const parsed = parseIndianPhone(values.phone);
      if (parsed.valid) {
        setValues((prev) => ({
          ...prev,
          phone: parsed.digits10,
        }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setHasSubmittedAttempt(true);
    setSubmitError(null);
    const nextErrors = validateInquiryAll(values);
    setErrors(nextErrors);

    const activeErrorKeys = FIELD_ORDER.filter((k) => Boolean(nextErrors[k]));
    if (activeErrorKeys.length > 0) {
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }

    setIsSubmitting(true);
    const result = await submitVenueInquiry(values, {
      requestWalkthrough,
      source: "contact_section",
      honeypot,
    });
    setIsSubmitting(false);

    if (result.ok) {
      setFallbackMessage(null);
      setSubmittedMessage(result.message);
      trackVenueEvent("quote_submitted", {
        source: "contact_section",
        celebration: values.celebrationType,
        floor: values.floorOption || FLOOR_OPTIONS[0],
      });
      return;
    }

    setFallbackMessage(result.message);
    setSubmitError(
      result.error ||
      "Could not reach our online inquiry desk. Please retry or send via WhatsApp."
    );
  };

  const handleCopySummary = async () => {
    if (!submittedMessage) return;
    setCopyError(null);
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
      setCopyError("Copy failed. Please copy details manually or send on WhatsApp.");
    }
  };

  const activeErrorKeys = FIELD_ORDER.filter((k) => Boolean(errors[k]));
  const whatsappUrl = submittedMessage
    ? buildWhatsAppUrl(submittedMessage)
    : fallbackMessage
      ? buildWhatsAppUrl(fallbackMessage)
      : "";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-16 overflow-hidden bg-[#0e090b] text-ivory"
    >
      {/* Subtle grain paper texture & Bengali Alpona mandala watermark */}
      <div aria-hidden="true" className="grain-dark pointer-events-none absolute inset-0" />
      <AlponaMandala className="pointer-events-none absolute -bottom-24 -left-24 h-[420px] w-[420px] text-ivory opacity-[0.045] sm:-left-16" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 md:px-10 md:py-24 lg:py-28">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT COLUMN: Editorial Headline, Intro, Circular Icon Details, Follow Along */}
          <div className="lg:col-span-5">
            <h2
              id="contact-heading"
              className="font-display text-4xl leading-[0.95] font-normal tracking-[-0.02em] text-ivory min-[375px]:text-5xl sm:text-6xl lg:text-7xl"
            >
              Plan your
              <span className="mt-1 block text-ivory">
                celebration.
              </span>
            </h2>

            <p className="mt-7 max-w-md text-base leading-[1.7] text-pretty text-stone sm:text-lg">
              Tell us a little about the gathering you are planning. Every
              message goes straight to our booking team, so you receive
              practical floor guidance and honest date availability.
            </p>

            <div
              aria-hidden="true"
              className="mt-10 mb-9 h-px w-full bg-gradient-to-r from-white/22 via-white/12 to-transparent"
            />

            {/* Three Contact-Detail Rows */}
            <div className="space-y-7">
              {/* Item 1: Direct Desk */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#181012] text-stone">
                  <Phone className="h-5 w-5" weight="regular" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-[0.18em] text-stone uppercase">
                    Direct desk
                  </p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-base font-medium text-interactive-dark-ink tabular-nums">
                    <TrackedLink
                      href={VENUE_INFO.contact.primaryPhoneHref}
                      eventName="tel_click"
                      eventMeta={{
                        source: "contact-section",
                        number: VENUE_INFO.contact.primaryPhoneDisplay,
                      }}
                      className="focus-dark inline-flex min-h-11 items-center transition-colors hover:text-ivory active:opacity-80"
                    >
                      {primaryLocalPhone}
                    </TrackedLink>
                    <span aria-hidden="true" className="text-stone/45">
                      ·
                    </span>
                    <TrackedLink
                      href={VENUE_INFO.contact.secondaryPhoneHref}
                      eventName="tel_click"
                      eventMeta={{
                        source: "contact-section-secondary",
                        number: VENUE_INFO.contact.secondaryPhoneDisplay,
                      }}
                      className="focus-dark inline-flex min-h-11 items-center transition-colors hover:text-ivory active:opacity-80"
                    >
                      {secondaryLocalPhone}
                    </TrackedLink>
                  </div>
                  <p className="mt-1 text-sm leading-snug text-stone">
                    Call directly or message us on WhatsApp.
                  </p>
                </div>
              </div>

              {/* Item 2: Inspection Visits */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#181012] text-stone">
                  <Clock className="h-5 w-5" weight="regular" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-[0.18em] text-stone uppercase">
                    Visits & hours
                  </p>
                  <p className="mt-0.5 text-base font-medium text-ivory tabular-nums">
                    Daily, 10:00 AM to 8:00 PM
                  </p>
                  <p className="mt-0.5 text-sm text-stone">
                    Walk both floors in person.
                  </p>
                </div>
              </div>

              {/* Item 3: Location */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#181012] text-stone">
                  <MapPinLine className="h-5 w-5" weight="regular" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-[0.18em] text-stone uppercase">
                    Palace address
                  </p>
                  <TrackedLink
                    href={VENUE_INFO.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="maps_click"
                    eventMeta={{ source: "contact-section" }}
                    className="focus-dark inline-flex min-h-11 items-center text-base font-medium text-interactive-dark-ink transition-colors hover:text-ivory active:opacity-80"
                  >
                    Sulekhar More, Natagarh, Sodepur
                  </TrackedLink>
                  <p className="mt-0.5 text-sm text-stone">
                    Five minutes from Sodepur Station.
                  </p>
                </div>
              </div>
            </div>

            {/* Follow Along */}
            <div className="mt-11">
              <p className="mb-4 text-xs font-bold tracking-[0.18em] text-stone/90 uppercase">
                Follow along
              </p>
              <div className="flex items-center gap-3">
                <TrackedLink
                  href={VENUE_INFO.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="maps_click"
                  eventMeta={{ source: "contact-instagram" }}
                  aria-label={`Follow ${VENUE_INFO.officialName} on Instagram (${VENUE_INFO.contact.instagramHandle})`}
                  title={`Instagram · ${VENUE_INFO.contact.instagramHandle}`}
                  className={socialCircleClass}
                >
                  <InstagramLogo className="h-[18px] w-[18px]" weight="regular" aria-hidden="true" />
                </TrackedLink>

                <TrackedLink
                  href={VENUE_INFO.contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="maps_click"
                  eventMeta={{ source: "contact-facebook" }}
                  aria-label={`Follow ${VENUE_INFO.officialName} on Facebook`}
                  title="Facebook Page"
                  className={socialCircleClass}
                >
                  <FacebookLogo className="h-[18px] w-[18px]" weight="regular" aria-hidden="true" />
                </TrackedLink>

                <TrackedLink
                  href={CONTACT_WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="whatsapp_click"
                  eventMeta={{ source: "contact-social" }}
                  aria-label="Chat directly on WhatsApp"
                  title="WhatsApp Booking Desk"
                  className={socialCircleClass}
                >
                  <WhatsappLogo className="h-[18px] w-[18px]" weight="regular" aria-hidden="true" />
                </TrackedLink>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Contrasting Reservation Card */}
          <div className="lg:col-span-7">
            <div className="relative bg-[#fbf8f1] text-[#1a1214] shadow-[0_28px_64px_-20px_rgba(0,0,0,0.92)]">
              <div className="relative p-6 min-[400px]:p-8 sm:p-10">
                <div className="absolute top-3 left-3">
                  <KalkaCorner position="tl" className="text-[#1a1214]/35" />
                </div>
                <div className="absolute top-3 right-3">
                  <KalkaCorner position="tr" className="text-[#1a1214]/35" />
                </div>

                <div className="flex flex-col items-center pt-1 text-center">
                  <ToporMukutDuo className="mb-2 h-11 w-28 text-[#3b2d30]" />
                  <h3 className="font-display text-3xl font-medium tracking-[-0.02em] text-[#1a1214] sm:text-4xl">
                    Reserve your date
                  </h3>
                  <p className="font-bangla mt-1 text-sm text-[#5c484c]">
                    শুভ আমন্ত্রণ
                  </p>
                  <AlponaDivider
                    className="mx-auto mt-3 max-w-[220px]"
                    accentClassName="text-[#1a1214]/45"
                    lineClassName="bg-[#1a1214]/15"
                  />
                </div>

                {submittedMessage ? (
                  <div className="mt-7 space-y-6">
                    <div className="border border-[#1a1214]/20 bg-[#f3ecdd] p-5 sm:p-6">
                      <p className="text-xs font-bold tracking-[0.16em] text-[#1a1214] uppercase">
                        Inquiry sent to our booking desk
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#3b2d30]">
                        We have received your celebration details and will reach out shortly. Need an immediate response? Tap <strong className="font-semibold text-[#1a1214]">Send on WhatsApp</strong> to chat directly with our desk.
                      </p>

                      <dl className="mt-5 space-y-2.5 border-t border-[#1a1214]/15 pt-4 text-sm">
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#5c484c]">Name</dt>
                          <dd className="text-right font-semibold text-[#1a1214]">
                            {values.name}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#5c484c]">Phone</dt>
                          <dd className="text-right font-semibold text-[#1a1214] tabular-nums">
                            {formatLocalNumber(
                              parseIndianPhone(values.phone).formattedDisplay
                            )}
                          </dd>
                        </div>
                        {(values.email ?? "").trim() ? (
                          <div className="flex justify-between gap-4">
                            <dt className="text-[#5c484c]">Email</dt>
                            <dd className="text-right font-semibold text-[#1a1214]">
                              {(values.email ?? "").trim()}
                            </dd>
                          </div>
                        ) : null}
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#5c484c]">Event</dt>
                          <dd className="text-right font-semibold text-[#1a1214]">
                            {values.celebrationType}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#5c484c]">Date</dt>
                          <dd className="text-right font-semibold text-[#1a1214] tabular-nums">
                            {values.preferredDate}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#5c484c]">Floor</dt>
                          <dd className="text-right font-semibold text-[#1a1214]">
                            {SHORT_FLOOR_LABELS[
                              values.floorOption as (typeof FLOOR_OPTIONS)[number]
                            ] ?? values.floorOption}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <TrackedLink
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        eventName="whatsapp_click"
                        eventMeta={{
                          source: "contact_form_confirm",
                          celebration: values.celebrationType,
                        }}
                        className="focus-light inline-flex min-h-12 items-center justify-center gap-2.5 bg-interactive px-7 py-3 text-base font-semibold text-obsidian transition-[background-color,transform] duration-150 hover:bg-interactive-hover active:scale-[0.985] active:bg-[#c8962c]"
                      >
                        <WhatsappLogo className="h-5 w-5" weight="bold" aria-hidden="true" />
                        <span>Send on WhatsApp</span>
                      </TrackedLink>

                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="focus-light inline-flex min-h-12 cursor-pointer items-center gap-2 border border-[#1a1214]/25 bg-transparent px-5 py-2.5 text-sm font-semibold text-[#1a1214] transition-[color,border-color,transform] duration-150 hover:border-interactive-light-ink hover:text-interactive-light-ink active:scale-[0.985]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4 text-interactive-light-ink" weight="bold" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" weight="regular" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setCopyError(null);
                          setSubmittedMessage(null);
                        }}
                        className="focus-light inline-flex min-h-11 cursor-pointer items-center gap-1.5 px-2 text-sm font-semibold text-interactive-light-ink transition-colors hover:text-[#1a1214] active:opacity-75"
                      >
                        <ArrowLeft className="h-4 w-4" weight="bold" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                    </div>

                    {copyError ? (
                      <p role="alert" className="text-xs font-semibold text-status-light">
                        {copyError}
                      </p>
                    ) : null}
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-7 space-y-5"
                  >
                    <div
                      aria-hidden="true"
                      className="sr-only"
                    >
                      <label htmlFor="contact-company-website">
                        Leave this field empty
                      </label>
                      <input
                        id="contact-company-website"
                        name="companyWebsite"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    {submitError ? (
                      <div
                        role="alert"
                        className="border border-status-light/40 bg-status-light/10 px-4 py-3 text-sm text-[#1a1214]"
                      >
                        <p className="font-semibold text-status-light">
                          {submitError}
                        </p>
                        {whatsappUrl ? (
                          <div className="mt-2.5 flex flex-wrap items-center gap-3">
                            <TrackedLink
                              href={whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              eventName="whatsapp_click"
                              eventMeta={{
                                source: "contact_form_fallback",
                                celebration: values.celebrationType,
                              }}
                              className="focus-light inline-flex min-h-10 items-center gap-2 bg-interactive px-4 py-2 text-xs font-semibold text-obsidian transition-[background-color,transform] duration-150 hover:bg-interactive-hover active:scale-[0.985] active:bg-[#c8962c]"
                            >
                              <WhatsappLogo className="h-4 w-4" weight="bold" aria-hidden="true" />
                              <span>Send on WhatsApp instead</span>
                            </TrackedLink>
                          </div>
                        ) : null}
                      </div>
                    ) : null}

                    {hasSubmittedAttempt && activeErrorKeys.length > 0 ? (
                      <div
                        ref={errorSummaryRef}
                        tabIndex={-1}
                        role="alert"
                        className="focus-light border border-status-light/35 bg-status-light/10 px-4 py-3 text-sm text-[#1a1214] focus:ring-2 focus:ring-interactive-light-ink"
                      >
                        <p className="font-semibold text-status-light">
                          Please check the highlighted fields:
                        </p>
                        <ul className="mt-1 list-disc space-y-0.5 pl-5 text-xs text-[#3b2d30]">
                          {activeErrorKeys.map((key) => (
                            <li key={key}>{errors[key]}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    {/* Row 1: Name & Phone */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="group flex flex-col">
                        <label
                          htmlFor="contact-name"
                          className={kickerLabelClass}
                        >
                          Name <span className="text-status-light">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Ananya Chatterjee"
                          value={values.name}
                          onChange={(e) => handleFieldChange("name", e.target.value)}
                          onBlur={() => handleFieldBlur("name")}
                          disabled={isSubmitting}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "contact-name-err" : undefined}
                          className={`${underlineFieldBaseClass} ${errors.name
                            ? "border-status-light focus:border-interactive-light-ink"
                            : "border-[#1a1214]/25 hover:border-[#1a1214]/55 focus:border-interactive-light-ink"
                            }`}
                        />
                        {errors.name ? (
                          <p
                            id="contact-name-err"
                            className="mt-1.5 text-xs font-semibold text-status-light"
                          >
                            {errors.name}
                          </p>
                        ) : null}
                      </div>

                      <div className="group flex flex-col">
                        <label
                          htmlFor="contact-phone"
                          className={kickerLabelClass}
                        >
                          Phone / WhatsApp <span className="text-status-light">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="9830012345"
                          value={values.phone}
                          onChange={(e) => handleFieldChange("phone", e.target.value)}
                          onBlur={() => handleFieldBlur("phone")}
                          disabled={isSubmitting}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? "contact-phone-err" : undefined}
                          className={`${underlineFieldBaseClass} tabular-nums ${errors.phone
                            ? "border-status-light focus:border-interactive-light-ink"
                            : "border-[#1a1214]/25 hover:border-[#1a1214]/55 focus:border-interactive-light-ink"
                            }`}
                        />
                        {errors.phone ? (
                          <p
                            id="contact-phone-err"
                            className="mt-1.5 text-xs font-semibold text-status-light"
                          >
                            {errors.phone}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    {/* Row 2: Email & Date */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="group flex flex-col">
                        <label
                          htmlFor="contact-email"
                          className={kickerLabelClass}
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="ananya@example.com"
                          value={values.email ?? ""}
                          onChange={(e) => handleFieldChange("email", e.target.value)}
                          onBlur={() => handleFieldBlur("email")}
                          disabled={isSubmitting}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "contact-email-err" : undefined}
                          className={`${underlineFieldBaseClass} ${errors.email
                            ? "border-status-light focus:border-interactive-light-ink"
                            : "border-[#1a1214]/25 hover:border-[#1a1214]/55 focus:border-interactive-light-ink"
                            }`}
                        />
                        {errors.email ? (
                          <p
                            id="contact-email-err"
                            className="mt-1.5 text-xs font-semibold text-status-light"
                          >
                            {errors.email}
                          </p>
                        ) : null}
                      </div>

                      <div className="group flex flex-col">
                        <label
                          htmlFor="contact-preferredDate"
                          className={kickerLabelClass}
                        >
                          Date <span className="text-status-light">*</span>
                        </label>
                        <input
                          id="contact-preferredDate"
                          name="preferredDate"
                          type="date"
                          min={todayISO}
                          value={values.preferredDate}
                          onChange={(e) =>
                            handleFieldChange("preferredDate", e.target.value)
                          }
                          onBlur={() => handleFieldBlur("preferredDate")}
                          disabled={isSubmitting}
                          aria-invalid={Boolean(errors.preferredDate)}
                          aria-describedby={
                            errors.preferredDate ? "contact-date-err" : undefined
                          }
                          className={`${underlineFieldBaseClass} tabular-nums [color-scheme:light] ${errors.preferredDate
                            ? "border-status-light focus:border-interactive-light-ink"
                            : "border-[#1a1214]/25 hover:border-[#1a1214]/55 focus:border-interactive-light-ink"
                            }`}
                        />
                        {errors.preferredDate ? (
                          <p
                            id="contact-date-err"
                            className="mt-1.5 text-xs font-semibold text-status-light"
                          >
                            {errors.preferredDate}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    {/* Row 3: Event & Floor */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="group flex flex-col">
                        <label
                          htmlFor="contact-celebrationType"
                          className={kickerLabelClass}
                        >
                          Event <span className="text-status-light">*</span>
                        </label>
                        <div className="relative mt-1.5">
                          <select
                            id="contact-celebrationType"
                            name="celebrationType"
                            value={values.celebrationType}
                            onChange={(e) =>
                              handleFieldChange("celebrationType", e.target.value)
                            }
                            onBlur={() => handleFieldBlur("celebrationType")}
                            disabled={isSubmitting}
                            aria-invalid={Boolean(errors.celebrationType)}
                            aria-describedby={
                              errors.celebrationType
                                ? "contact-celebrationType-err"
                                : undefined
                            }
                            className={`${underlineFieldBaseClass} !mt-0 cursor-pointer appearance-none pr-8 ${errors.celebrationType
                              ? "border-status-light focus:border-interactive-light-ink"
                              : "border-[#1a1214]/25 hover:border-[#1a1214]/55 focus:border-interactive-light-ink"
                              }`}
                          >
                            {CELEBRATION_OPTIONS.map((opt) => (
                              <option
                                key={opt}
                                value={opt}
                                className="bg-[#fbf8f1] text-[#1a1214]"
                              >
                                {opt}
                              </option>
                            ))}
                          </select>
                          <CaretDown
                            className="pointer-events-none absolute top-1/2 right-1 h-4 w-4 -translate-y-1/2 text-interactive-light-ink"
                            weight="bold"
                            aria-hidden="true"
                          />
                        </div>
                        {errors.celebrationType ? (
                          <p
                            id="contact-celebrationType-err"
                            className="mt-1.5 text-xs font-semibold text-status-light"
                          >
                            {errors.celebrationType}
                          </p>
                        ) : null}
                      </div>

                      <div className="group flex flex-col">
                        <label
                          htmlFor="contact-floorOption"
                          className={kickerLabelClass}
                        >
                          Floor
                        </label>
                        <div className="relative mt-1.5">
                          <select
                            id="contact-floorOption"
                            name="floorOption"
                            value={values.floorOption}
                            onChange={(e) =>
                              handleFieldChange("floorOption", e.target.value)
                            }
                            disabled={isSubmitting}
                            className={`${underlineFieldBaseClass} !mt-0 cursor-pointer appearance-none border-[#1a1214]/25 pr-8 hover:border-[#1a1214]/55 focus:border-interactive-light-ink`}
                          >
                            {FLOOR_OPTIONS.map((opt) => (
                              <option
                                key={opt}
                                value={opt}
                                className="bg-[#fbf8f1] text-[#1a1214]"
                              >
                                {SHORT_FLOOR_LABELS[opt]}
                              </option>
                            ))}
                          </select>
                          <CaretDown
                            className="pointer-events-none absolute top-1/2 right-1 h-4 w-4 -translate-y-1/2 text-interactive-light-ink"
                            weight="bold"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Row 4: Concise Notes */}
                    <div className="group flex flex-col">
                      <div className="flex items-baseline justify-between gap-2">
                        <label
                          htmlFor="contact-notes"
                          className={kickerLabelClass}
                        >
                          Guests / notes
                        </label>
                        <span className="text-xs text-[#5c484c] tabular-nums">
                          {values.notes.length}/400
                        </span>
                      </div>
                      <input
                        id="contact-notes"
                        name="notes"
                        type="text"
                        maxLength={420}
                        placeholder="Approx. guests or setup"
                        value={values.notes}
                        onChange={(e) => handleFieldChange("notes", e.target.value)}
                        onBlur={() => handleFieldBlur("notes")}
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors.notes)}
                        aria-describedby={errors.notes ? "contact-notes-err" : undefined}
                        className={`${underlineFieldBaseClass} ${errors.notes
                          ? "border-status-light focus:border-interactive-light-ink"
                          : "border-[#1a1214]/25 hover:border-[#1a1214]/55 focus:border-interactive-light-ink"
                          }`}
                      />
                      {errors.notes ? (
                        <p
                          id="contact-notes-err"
                          className="mt-1.5 text-xs font-semibold text-status-light"
                        >
                          {errors.notes}
                        </p>
                      ) : null}
                    </div>

                    {/* Bold Action Footer */}
                    <div className="flex flex-col justify-between gap-4 border-t border-[#1a1214]/15 pt-5 sm:flex-row sm:items-center">
                      <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 py-1 text-sm font-medium text-[#3b2d30] has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-55">
                        <input
                          type="checkbox"
                          checked={requestWalkthrough}
                          disabled={isSubmitting}
                          onChange={(e) =>
                            setRequestWalkthrough(e.target.checked)
                          }
                          className="focus-light h-5 w-5 shrink-0 cursor-pointer accent-interactive hover:accent-interactive-hover disabled:cursor-not-allowed"
                        />
                        <span>Include venue tour</span>
                      </label>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        aria-busy={isSubmitting}
                        className="focus-light inline-flex min-h-12 w-full shrink-0 cursor-pointer items-center justify-center gap-2.5 bg-interactive px-8 py-3.5 text-base font-semibold tracking-[0.01em] text-obsidian transition-[background-color,transform,opacity] duration-150 hover:bg-interactive-hover active:scale-[0.985] active:bg-[#c8962c] disabled:cursor-not-allowed disabled:opacity-55 sm:w-auto"
                      >
                        <span>{isSubmitting ? "Sending inquiry..." : "Send inquiry"}</span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0"
                          weight="bold"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
