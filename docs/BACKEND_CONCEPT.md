# Phase 2 Backend & Durable Workflow Concept — The Raj Mahaal

This document captures the architecture for wiring a production-grade backend behind the flagship frontend built in Phase 1. In Phase 1, inquiry capture builds a client-side WhatsApp handoff (`https://wa.me/919331027787?text=...`) with copy-to-clipboard fallback so visitor conversion never depends on server uptime. Phase 2 adds durable lead persistence and owner notifications so **no lead is silently lost**, even if a visitor submits the form without tapping WhatsApp.

---

## 1. Core Principles (Addressing Paper-Review Pitfalls)

1. **Real Durable Sink — Never Ephemeral Disk**:
   - Do **not** append to local `.data/inquiries.jsonl` on serverless platforms like Vercel (ephemeral filesystem loses writes on cold starts/deploys).
   - Write every inquiry to a durable external store such as **Vercel Postgres / Neon**, **Supabase**, or **Google Sheets API** inside a retryable step.
2. **Proactive Owner Notification**:
   - Trigger an immediate owner alert (e.g. **Resend** email to the booking desk and/or **WhatsApp Business Cloud API** / SMS via Twilio/MSG91) inside its own durable `"use step"` function with automatic retry on transient provider failures (`RetryableError`).
3. **Non-Blocking Response (`start()` without waiting on `run.returnValue`)**:
   - In `POST /api/inquiries`, validate inputs + spam guard, call `await start(inquiryPipelineWorkflow, [validatedPayload])`, and **return `{ ok: true, referenceCode, runId }` immediately** (`202 Accepted` or `200 OK`).
   - Never make the visitor stare at a spinner waiting for downstream email/CRM steps to finish.
   - And on the client, **always build the WhatsApp URL client-side** and treat the API call as best-effort enrichment—if the API fails or times out, retain form inputs, show an honest fallback note, and still allow immediate WhatsApp submission.
4. **Abuse Protection on Public `POST /api/inquiries`**:
   - **Honeypot field** (hidden off-screen input, rejected silently with fake `200` or `400` if populated).
   - **Rate limiting** via Upstash Redis (`@upstash/ratelimit`) keyed by IP + normalized phone number (e.g., max 5 inquiries / 15 min).
   - **Strict Zod validation** (`maxLength` caps matching the frontend: `name <= 100`, `notes <= 400`, normalized `+91` 10-digit mobile format).

---

## 2. Recommended Tech Stack Additions (Phase 2)

```bash
npm install workflow zod @neondatabase/serverless resend @upstash/ratelimit @upstash/redis
```

### `next.config.ts` Wrapper
```ts
import type { NextConfig } from "next";
import { withWorkflow } from "workflow/next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
};

export default withWorkflow(nextConfig);
```

---

## 3. Durable Workflow Design (`workflows/inquiry-workflow.ts`)

Follows Vercel Workflow SDK rules (`"use workflow"` orchestrator sandboxed; `"use step"` functions have full Node.js access and automatic retries):

```ts
import { FatalError, RetryableError } from "workflow";

export interface InquiryRecord {
  referenceCode: string;
  name: string;
  phoneNormalized: string;
  celebrationType: string;
  preferredDate: string;
  floorOption: string;
  notes: string;
  submittedAt: string;
}

async function persistInquiryToDatabase(record: InquiryRecord) {
  "use step";
  console.log("[inquiry-workflow] Persisting inquiry", record.referenceCode);

  // Example: Neon / Vercel Postgres insert with idempotent ON CONFLICT (reference_code) DO NOTHING
  // If transient DB connection error -> throw new RetryableError("DB transient error", { retryAfter: "10s" });
  // If malformed constraint -> throw new FatalError("Invalid record schema");
  return { persisted: true, referenceCode: record.referenceCode };
}

async function notifyBookingDeskEmail(record: InquiryRecord) {
  "use step";
  console.log("[inquiry-workflow] Sending booking desk notification", record.referenceCode);

  // Example: Resend API call to venue booking desk email
  // On 429 / 5xx -> throw new RetryableError("Resend transient error", { retryAfter: "30s" });
  // On 4xx auth error -> throw new FatalError("Resend configuration error");
  return { notifiedEmail: true };
}

async function appendBackupSheetRow(record: InquiryRecord) {
  "use step";
  console.log("[inquiry-workflow] Mirroring inquiry to backup sheet", record.referenceCode);
  // Optional Google Sheets / CRM mirror for staff who prefer spreadsheet tracking
  return { mirroredSheet: true };
}

export async function inquiryPipelineWorkflow(record: InquiryRecord) {
  "use workflow";
  console.log("[inquiry-workflow] Started run for", record.referenceCode);

  await persistInquiryToDatabase(record);

  const results = await Promise.allSettled([
    notifyBookingDeskEmail(record),
    appendBackupSheetRow(record),
  ]);

  if (results[0].status === "rejected") {
    console.error("[inquiry-workflow] Email notification failed after retries", results[0].reason);
  }

  return { status: "logged", referenceCode: record.referenceCode };
}
```

---

## 4. API Route Contract (`app/api/inquiries/route.ts`)

```ts
import { NextResponse } from "next/server";
import { start } from "workflow/api";
import { inquiryPipelineWorkflow } from "@/workflows/inquiry-workflow";
import { inquirySchema, normalizeIndianPhone, buildReferenceCode } from "@/lib/inquiry-validation";

export async function POST(request: Request) {
  // 1. Rate-limit by IP (Upstash Ratelimit)
  // 2. Parse & validate JSON with Zod; reject honeypot hits
  // 3. Build deterministic referenceCode + normalized +91 phone
  // 4. Fire durable workflow without awaiting run.returnValue
  const body = await request.json();
  const parsed = inquirySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please review the highlighted inquiry fields." },
      { status: 400 }
    );
  }

  if (parsed.data.companyWebsite) {
    // Honeypot filled — silently acknowledge without invoking workflow
    return NextResponse.json({ ok: true, referenceCode: "RM-RECEIVED" });
  }

  const referenceCode = buildReferenceCode();
  const run = await start(inquiryPipelineWorkflow, [
    {
      referenceCode,
      name: parsed.data.name,
      phoneNormalized: normalizeIndianPhone(parsed.data.phone),
      celebrationType: parsed.data.celebrationType,
      preferredDate: parsed.data.preferredDate,
      floorOption: parsed.data.floorOption || "Undecided",
      notes: parsed.data.notes || "",
      submittedAt: new Date().toISOString(),
    },
  ]);

  return NextResponse.json({
    ok: true,
    referenceCode,
    runId: run.runId,
  });
}
```

---

## 5. Future Owner Features (Optional Phase 3)

- **Booking Desk Admin View**: Read-only Next.js Server Component route protected by Auth.js / Clerk showing recent inquiries + live availability markers (so "Check availability" can only ever be promised once a real calendar exists).
- **Automated 24h Follow-Up Reminder**: Using `sleep("24h")` inside `inquiryPipelineWorkflow` + a `createHook()` allowing staff to mark an inquiry `contacted` or `site_visit_scheduled`, automatically sending a gentle follow-up reminder if unacknowledged.
- **Analytics Sink**: Forward `rajmahaal:track` events (`whatsapp_click`, `tel_click`, `quote_drawer_open`, `quote_submitted`) to Vercel Web Analytics or GA4.
