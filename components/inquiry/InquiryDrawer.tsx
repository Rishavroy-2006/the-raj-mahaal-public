"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CaretDown,
  Check,
  Copy,
  Phone,
  WarningCircle,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";
import { VENUE_INFO } from "@/lib/venue-data";
import {
  CELEBRATION_OPTIONS,
  FLOOR_OPTIONS,
  buildWhatsAppUrl,
  formatReadableDate,
  getTodayLocalISO,
  parseIndianPhone,
  submitVenueInquiry,
  validateInquiryAll,
  validateInquiryField,
  type InquiryField,
  type InquiryFormValues,
} from "@/lib/inquiry";
import { useInquiryDrawer } from "@/components/inquiry/InquiryContext";
import { trackVenueEvent } from "@/lib/analytics";

const BASE_VALUES: InquiryFormValues = {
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

const FIELD_LABELS: Record<InquiryField, string> = {
  name: "Full name",
  phone: "Phone or WhatsApp number",
  email: "Email address",
  celebrationType: "Celebration type",
  preferredDate: "Preferred event date",
  floorOption: "Floor option",
  notes: "Guest count & notes",
};

interface InquiryDrawerInnerProps {
  initialCelebration: string;
  initialFloor: string;
  onClose: () => void;
}

function InquiryDrawerInner({
  initialCelebration,
  initialFloor,
  onClose,
}: InquiryDrawerInnerProps) {
  const [values, setValues] = useState<InquiryFormValues>(() => ({
    ...BASE_VALUES,
    celebrationType: initialCelebration || BASE_VALUES.celebrationType,
    floorOption: initialFloor || BASE_VALUES.floorOption,
  }));
  const [touched, setTouched] = useState<Partial<Record<InquiryField, boolean>>>(
    {}
  );
  const [errors, setErrors] = useState<Partial<Record<InquiryField, string>>>(
    {}
  );
  const [hasSubmittedAttempt, setHasSubmittedAttempt] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fallbackMessage, setFallbackMessage] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);
  const [entered, setEntered] = useState(false);

  const drawerRef = useRef<HTMLDivElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const errorSummaryRef = useRef<HTMLDivElement | null>(null);
  const discardKeepRef = useRef<HTMLButtonElement | null>(null);
  const backdropMouseDownRef = useRef(false);

  const todayISO = useMemo(() => getTodayLocalISO(), []);

  useEffect(() => {
    const enterRaf = requestAnimationFrame(() => setEntered(true));
    const focusRaf = requestAnimationFrame(() => nameInputRef.current?.focus());
    return () => {
      cancelAnimationFrame(enterRaf);
      cancelAnimationFrame(focusRaf);
    };
  }, []);

  const isDirty = useMemo(() => {
    return (
      values.name.trim() !== "" ||
      values.phone.trim() !== "" ||
      (values.email ?? "").trim() !== "" ||
      values.preferredDate.trim() !== "" ||
      values.notes.trim() !== ""
    );
  }, [values]);

  const attemptClose = useCallback(() => {
    if (isSubmitting) return;
    if (isDirty && !submittedMessage) {
      setConfirmDiscard(true);
      requestAnimationFrame(() => discardKeepRef.current?.focus());
      return;
    }
    setConfirmDiscard(false);
    onClose();
  }, [isSubmitting, isDirty, submittedMessage, onClose]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        if (confirmDiscard) {
          setConfirmDiscard(false);
          requestAnimationFrame(() => nameInputRef.current?.focus());
        } else {
          attemptClose();
        }
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [confirmDiscard, attemptClose]);

  const handleFieldChange = (field: InquiryField, nextValue: string) => {
    const nextValues = { ...values, [field]: nextValue };
    setValues(nextValues);
    if (confirmDiscard) setConfirmDiscard(false);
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
        setValues((prev) => ({ ...prev, phone: parsed.formattedDisplay }));
      }
    }
  };

  const focusFieldById = (field: InquiryField) => {
    const el = document.getElementById(`inquiry-${field}`);
    el?.focus();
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
      source: "inquiry_drawer",
      honeypot,
    });
    setIsSubmitting(false);

    if (result.ok) {
      setFallbackMessage(null);
      setSubmittedMessage(result.message);
      trackVenueEvent("quote_submitted", {
        source: "inquiry_drawer",
        celebration: values.celebrationType,
        floor: values.floorOption || FLOOR_OPTIONS[0],
      });
      return;
    }

    setFallbackMessage(result.message);
    setSubmitError(
      result.error ||
      "We could not reach our online inquiry desk right now. Please retry or send via WhatsApp."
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
      setCopyError("Clipboard blocked — copy the WhatsApp summary manually.");
    }
  };

  const activeErrorKeys = FIELD_ORDER.filter((k) => Boolean(errors[k]));
  const whatsappUrl = submittedMessage
    ? buildWhatsAppUrl(submittedMessage)
    : fallbackMessage
      ? buildWhatsAppUrl(fallbackMessage)
      : "";

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        aria-hidden="true"
        onMouseDown={(e) => {
          backdropMouseDownRef.current = e.target === e.currentTarget;
        }}
        onClick={(e) => {
          if (backdropMouseDownRef.current && e.target === e.currentTarget) {
            attemptClose();
          }
          backdropMouseDownRef.current = false;
        }}
        className={`absolute inset-0 bg-obsidian/80 backdrop-blur-xs transition-opacity duration-250 motion-reduce:transition-none ${entered ? "opacity-100" : "opacity-0"
          }`}
      />
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-drawer-title"
        className={`relative z-10 flex h-dvh w-full flex-col border-l neutral-hairline bg-espresso text-ivory shadow-2xl transition-transform duration-250 ease-out motion-reduce:transition-none sm:max-w-lg ${entered ? "translate-x-0" : "translate-x-full motion-reduce:translate-x-0"
          }`}
      >
        <div className="flex items-start justify-between gap-4 border-b neutral-hairline bg-obsidian px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <h2
              id="inquiry-drawer-title"
              className="font-display text-2xl font-medium text-ivory sm:text-3xl"
            >
              Request a quote
            </h2>
            <p className="mt-1 text-sm text-stone">
              Prepare a pre-filled inquiry for our Sodepur booking desk.
            </p>
          </div>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={attemptClose}
            aria-label="Close inquiry drawer"
            className="focus-dark inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-white/20 text-interactive-dark-ink transition-all duration-150 hover:border-interactive-dark-ink active:scale-95 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <X className="h-5 w-5" weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-6">
          {confirmDiscard ? (
            <div
              role="alertdialog"
              aria-labelledby="discard-confirm-title"
              className="mb-5 border border-status-dark/50 bg-[#2b1018] p-4"
            >
              <p
                id="discard-confirm-title"
                className="text-sm font-semibold text-status-dark"
              >
                Discard your unsent inquiry details?
              </p>
              <p className="mt-1 text-sm text-stone">
                Closing now will clear what you have entered.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  ref={discardKeepRef}
                  type="button"
                  onClick={() => {
                    setConfirmDiscard(false);
                    requestAnimationFrame(() => nameInputRef.current?.focus());
                  }}
                  className="focus-dark btn-square min-h-11 cursor-pointer px-4 py-2 text-sm"
                >
                  Keep editing
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="focus-dark min-h-11 cursor-pointer border border-white/25 bg-obsidian px-4 py-2 text-sm font-semibold text-interactive-dark-ink transition-all duration-150 hover:border-interactive-dark-ink active:scale-[0.98]"
                >
                  Discard & close
                </button>
              </div>
            </div>
          ) : null}

          {submittedMessage ? (
            <div className="space-y-5">
              <div className="border border-white/15 bg-obsidian p-5">
                <p className="text-sm font-semibold text-ivory">
                  Inquiry sent to our booking desk
                </p>
                <p className="mt-1 text-sm leading-relaxed text-stone">
                  We have received your inquiry and will follow up shortly. For an instant chat, you can also send this summary to {VENUE_INFO.officialName} on WhatsApp (
                  {VENUE_INFO.contact.primaryPhoneDisplay}).
                </p>

                <dl className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-stone">Name</dt>
                    <dd className="font-medium text-ivory">{values.name}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-stone">Phone</dt>
                    <dd className="font-medium text-ivory tabular-nums">
                      {parseIndianPhone(values.phone).formattedDisplay}
                    </dd>
                  </div>
                  {(values.email ?? "").trim() ? (
                    <div className="flex justify-between gap-4">
                      <dt className="text-stone">Email</dt>
                      <dd className="font-medium text-ivory">
                        {(values.email ?? "").trim()}
                      </dd>
                    </div>
                  ) : null}
                  <div className="flex justify-between gap-4">
                    <dt className="text-stone">Celebration</dt>
                    <dd className="font-medium text-ivory">
                      {values.celebrationType}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-stone">Date</dt>
                    <dd className="font-medium text-ivory">
                      {formatReadableDate(values.preferredDate)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-stone">Floor option</dt>
                    <dd className="text-right font-medium text-ivory">
                      {values.floorOption}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackVenueEvent("whatsapp_click", {
                      source: "inquiry-drawer-confirmation",
                    })
                  }
                  className="focus-dark btn-square min-h-12 w-full px-5 py-3 text-base"
                >
                  <WhatsappLogo className="h-5 w-5" weight="bold" aria-hidden="true" />
                  <span>Send inquiry on WhatsApp</span>
                </a>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="focus-dark inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 border border-white/25 bg-obsidian px-4 py-2 text-sm font-semibold text-interactive-dark-ink transition-all duration-150 hover:border-interactive-dark-ink hover:bg-surface-elevated active:scale-[0.98]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-interactive-dark-ink" weight="bold" aria-hidden="true" />
                        <span>Copied summary</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-interactive-dark-ink" weight="bold" aria-hidden="true" />
                        <span>Copy inquiry text</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedMessage(null)}
                    className="focus-dark inline-flex min-h-11 cursor-pointer items-center justify-center border border-white/15 bg-surface-elevated px-4 py-2 text-sm font-semibold text-interactive-dark-ink transition-all duration-150 hover:border-interactive-dark-ink active:scale-[0.98]"
                  >
                    Edit details
                  </button>
                </div>
                {copyError ? (
                  <p role="alert" className="text-xs font-medium text-status-dark">
                    {copyError}
                  </p>
                ) : null}
              </div>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit} className="space-y-4">
              <div
                aria-hidden="true"
                className="sr-only"
              >
                <label htmlFor="inquiry-company-website">
                  Leave this field empty
                </label>
                <input
                  id="inquiry-company-website"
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
                  className="border border-status-dark/60 bg-obsidian p-4"
                >
                  <p className="text-sm font-semibold text-status-dark">
                    {submitError}
                  </p>
                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackVenueEvent("whatsapp_click", {
                          source: "inquiry-drawer-fallback",
                        })
                      }
                      className="focus-dark btn-square mt-3 min-h-10 px-4 py-2 text-xs"
                    >
                      <WhatsappLogo className="h-4 w-4" weight="bold" aria-hidden="true" />
                      <span>Send on WhatsApp instead</span>
                    </a>
                  ) : null}
                </div>
              ) : null}

              {hasSubmittedAttempt && activeErrorKeys.length > 0 ? (
                <div
                  ref={errorSummaryRef}
                  tabIndex={-1}
                  role="alert"
                  aria-labelledby="inquiry-error-summary-heading"
                  className="focus-dark border border-status-dark/60 bg-obsidian p-4"
                >
                  <div className="flex items-start gap-2.5">
                    <WarningCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-status-dark"
                      weight="bold"
                      aria-hidden="true"
                    />
                    <div>
                      <p
                        id="inquiry-error-summary-heading"
                        className="text-sm font-semibold text-status-dark"
                      >
                        Please fix {activeErrorKeys.length}{" "}
                        {activeErrorKeys.length === 1 ? "field" : "fields"}{" "}
                        before continuing:
                      </p>
                      <ul className="mt-1.5 list-disc space-y-1 pl-4 text-sm text-ivory">
                        {activeErrorKeys.map((fieldKey) => (
                          <li key={fieldKey}>
                            <button
                              type="button"
                              onClick={() => focusFieldById(fieldKey)}
                              className="focus-dark cursor-pointer text-left font-medium text-interactive-dark-ink underline underline-offset-2 transition-colors hover:text-ivory active:opacity-80"
                            >
                              {FIELD_LABELS[fieldKey]}: {errors[fieldKey]}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ) : null}

              <div className="space-y-4 border border-white/12 bg-[#160f11] p-4 sm:p-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-stone uppercase">
                  Guest details
                </p>

                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-sm font-semibold text-ivory"
                  >
                    Full name <span className="text-status-dark">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="inquiry-name"
                    name="name"
                    type="text"
                    required
                    disabled={isSubmitting}
                    autoComplete="name"
                    placeholder="Ananya Chatterjee"
                    value={values.name}
                    onChange={(e) => handleFieldChange("name", e.target.value)}
                    onBlur={() => handleFieldBlur("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "inquiry-name-err" : undefined}
                    className={`focus-dark mt-1.5 block min-h-12 w-full border bg-[#201418] px-3.5 py-2.5 text-base text-ivory placeholder:text-stone/60 transition-colors focus:border-interactive-dark-ink disabled:cursor-not-allowed disabled:opacity-55 ${
                      errors.name ? "border-status-dark" : "border-white/18 hover:border-white/35"
                    }`}
                  />
                  {errors.name ? (
                    <p
                      id="inquiry-name-err"
                      role="alert"
                      className="mt-1.5 text-sm font-medium text-status-dark"
                    >
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-sm font-semibold text-ivory"
                  >
                    Phone / WhatsApp number{" "}
                    <span className="text-status-dark">*</span>
                  </label>
                  <input
                    id="inquiry-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    required
                    disabled={isSubmitting}
                    autoComplete="tel"
                    placeholder="+91 98XXXXXXXX"
                    value={values.phone}
                    onChange={(e) => handleFieldChange("phone", e.target.value)}
                    onBlur={() => handleFieldBlur("phone")}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? "inquiry-phone-err" : "inquiry-phone-hint"
                    }
                    className={`focus-dark mt-1.5 block min-h-12 w-full border bg-[#201418] px-3.5 py-2.5 text-base text-ivory tabular-nums placeholder:text-stone/60 transition-colors focus:border-interactive-dark-ink disabled:cursor-not-allowed disabled:opacity-55 ${
                      errors.phone ? "border-status-dark" : "border-white/18 hover:border-white/35"
                    }`}
                  />
                  <p id="inquiry-phone-hint" className="mt-1 text-xs text-stone">
                    Enter any 10-digit Indian mobile number (with or without +91).
                  </p>
                  {errors.phone ? (
                    <p
                      id="inquiry-phone-err"
                      role="alert"
                      className="mt-1 text-sm font-medium text-status-dark"
                    >
                      {errors.phone}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-sm font-semibold text-ivory"
                  >
                    Email address{" "}
                    <span className="font-normal text-stone">(optional)</span>
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    disabled={isSubmitting}
                    autoComplete="email"
                    placeholder="ananya@example.com"
                    value={values.email ?? ""}
                    onChange={(e) => handleFieldChange("email", e.target.value)}
                    onBlur={() => handleFieldBlur("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "inquiry-email-err" : undefined}
                    className={`focus-dark mt-1.5 block min-h-12 w-full border bg-[#201418] px-3.5 py-2.5 text-base text-ivory placeholder:text-stone/60 transition-colors focus:border-interactive-dark-ink disabled:cursor-not-allowed disabled:opacity-55 ${
                      errors.email ? "border-status-dark" : "border-white/18 hover:border-white/35"
                    }`}
                  />
                  {errors.email ? (
                    <p
                      id="inquiry-email-err"
                      role="alert"
                      className="mt-1 text-sm font-medium text-status-dark"
                    >
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="space-y-4 border border-white/12 bg-[#160f11] p-4 sm:p-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-stone uppercase">
                  Celebration & floor plan
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-celebrationType"
                      className="block text-sm font-semibold text-ivory"
                    >
                      Celebration type{" "}
                      <span className="text-status-dark">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="inquiry-celebrationType"
                        name="celebrationType"
                        required
                        disabled={isSubmitting}
                        value={values.celebrationType}
                        onChange={(e) =>
                          handleFieldChange("celebrationType", e.target.value)
                        }
                        onBlur={() => handleFieldBlur("celebrationType")}
                        aria-invalid={Boolean(errors.celebrationType)}
                        aria-describedby={
                          errors.celebrationType ? "inquiry-celebration-err" : undefined
                        }
                        className={`focus-dark mt-1.5 block min-h-12 w-full cursor-pointer appearance-none border bg-[#201418] py-2.5 pr-9 pl-3.5 text-base text-ivory transition-colors focus:border-interactive-dark-ink disabled:cursor-not-allowed disabled:opacity-55 ${
                          errors.celebrationType ? "border-status-dark" : "border-white/18 hover:border-white/35"
                        }`}
                      >
                        {CELEBRATION_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <CaretDown
                        className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-interactive-dark-ink"
                        weight="bold"
                        aria-hidden="true"
                      />
                    </div>
                    {errors.celebrationType ? (
                      <p
                        id="inquiry-celebration-err"
                        role="alert"
                        className="mt-1 text-sm font-medium text-status-dark"
                      >
                        {errors.celebrationType}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-preferredDate"
                      className="block text-sm font-semibold text-ivory"
                    >
                      Preferred date <span className="text-status-dark">*</span>
                    </label>
                    <input
                      id="inquiry-preferredDate"
                      name="preferredDate"
                      type="date"
                      required
                      disabled={isSubmitting}
                      min={todayISO}
                      value={values.preferredDate}
                      onChange={(e) =>
                        handleFieldChange("preferredDate", e.target.value)
                      }
                      onBlur={() => handleFieldBlur("preferredDate")}
                      aria-invalid={Boolean(errors.preferredDate)}
                      aria-describedby={
                        errors.preferredDate
                          ? "inquiry-date-err"
                          : "inquiry-date-hint"
                      }
                      className={`focus-dark mt-1.5 block min-h-12 w-full min-w-0 border bg-[#201418] px-3 py-2.5 text-base text-ivory tabular-nums [color-scheme:dark] transition-colors focus:border-interactive-dark-ink disabled:cursor-not-allowed disabled:opacity-55 ${
                        errors.preferredDate ? "border-status-dark" : "border-white/18 hover:border-white/35"
                      }`}
                    />
                    {errors.preferredDate ? (
                      <p
                        id="inquiry-date-err"
                        role="alert"
                        className="mt-1 text-sm font-medium text-status-dark"
                      >
                        {errors.preferredDate}
                      </p>
                    ) : (
                      <p id="inquiry-date-hint" className="mt-1 text-xs text-stone">
                        Confirmed with our desk.
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-floorOption"
                    className="block text-sm font-semibold text-ivory"
                  >
                    Floor option{" "}
                    <span className="font-normal text-stone">(optional)</span>
                  </label>
                  <div className="relative">
                    <select
                      id="inquiry-floorOption"
                      name="floorOption"
                      disabled={isSubmitting}
                      value={values.floorOption}
                      onChange={(e) =>
                        handleFieldChange("floorOption", e.target.value)
                      }
                      aria-invalid={Boolean(errors.floorOption)}
                      className={`focus-dark mt-1.5 block min-h-12 w-full cursor-pointer appearance-none border bg-[#201418] py-2.5 pr-9 pl-3.5 text-base text-ivory transition-colors focus:border-interactive-dark-ink disabled:cursor-not-allowed disabled:opacity-55 ${
                        errors.floorOption ? "border-status-dark" : "border-white/18 hover:border-white/35"
                      }`}
                    >
                      {FLOOR_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <CaretDown
                      className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-interactive-dark-ink"
                      weight="bold"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <label
                      htmlFor="inquiry-notes"
                      className="block text-sm font-semibold text-ivory"
                    >
                      Guest count & notes{" "}
                      <span className="font-normal text-stone">(optional)</span>
                    </label>
                    <span className="text-xs text-stone tabular-nums">
                      {values.notes.length}/400
                    </span>
                  </div>
                  <textarea
                    id="inquiry-notes"
                    name="notes"
                    rows={3}
                    maxLength={400}
                    disabled={isSubmitting}
                    placeholder="Expected guest count (up to 500), catering setup, or preferred tour time (10 AM to 8 PM)..."
                    value={values.notes}
                    onChange={(e) => handleFieldChange("notes", e.target.value)}
                    onBlur={() => handleFieldBlur("notes")}
                    aria-invalid={Boolean(errors.notes)}
                    aria-describedby={errors.notes ? "inquiry-notes-err" : undefined}
                    className={`focus-dark mt-1.5 block w-full border bg-[#201418] px-3.5 py-2.5 text-base text-ivory placeholder:text-stone/60 transition-colors focus:border-interactive-dark-ink disabled:cursor-not-allowed disabled:opacity-55 ${
                      errors.notes ? "border-status-dark" : "border-white/18 hover:border-white/35"
                    }`}
                  />
                  {errors.notes ? (
                    <p
                      id="inquiry-notes-err"
                      role="alert"
                      className="mt-1 text-sm font-medium text-status-dark"
                    >
                      {errors.notes}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="border-t neutral-hairline pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  className="focus-dark btn-square min-h-12 w-full cursor-pointer px-6 py-3 text-base"
                >
                  {isSubmitting ? "Sending inquiry..." : "Request a quote"}
                </button>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-stone">
                  <span>Rates shared via WhatsApp or direct call:</span>
                  <a
                    href={VENUE_INFO.contact.primaryPhoneHref}
                    className="focus-dark inline-flex items-center gap-1 font-semibold text-interactive-dark-ink tabular-nums hover:underline active:opacity-80"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0" weight="bold" aria-hidden="true" />
                    <span>{VENUE_INFO.contact.primaryPhoneDisplay}</span>
                  </a>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function InquiryDrawer() {
  const {
    isOpen,
    openCount,
    preselectedCelebration,
    preselectedFloor,
    closeDrawer,
  } = useInquiryDrawer();

  if (!isOpen) return null;

  return (
    <InquiryDrawerInner
      key={openCount}
      initialCelebration={preselectedCelebration}
      initialFloor={preselectedFloor}
      onClose={closeDrawer}
    />
  );
}
