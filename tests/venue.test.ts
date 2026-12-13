import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  buildInquiryMessage,
  buildWeb3FormsPayload,
  buildWhatsAppUrl,
  getTodayLocalISO,
  parseIndianPhone,
  sanitizeSingleLine,
  submitVenueInquiry,
  validateInquiryAll,
  validateInquiryField,
  type InquiryFormValues,
} from "../lib/inquiry.ts";
import {
  CELEBRATIONS,
  FLOORS,
  GALLERY_PHOTOS,
  HIGHLIGHT_CHAPTERS,
  VENUE_INFO,
} from "../lib/venue-data.ts";

function relativeLuminance(hex: string): number {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(fg: string, bg: string): number {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

test("parseIndianPhone handles +91, leading 0, hyphens, and rejects invalid numbers", () => {
  const plain = parseIndianPhone("9331027787");
  assert.equal(plain.valid, true);
  assert.equal(plain.formattedDisplay, "+91 9331027787");
  assert.equal(plain.e164, "919331027787");

  const withCode = parseIndianPhone("+91 98300-12345");
  assert.equal(withCode.valid, true);
  assert.equal(withCode.formattedDisplay, "+91 9830012345");

  const withLeadingZero = parseIndianPhone("06290338181");
  assert.equal(withLeadingZero.valid, true);
  assert.equal(withLeadingZero.formattedDisplay, "+91 6290338181");

  assert.equal(parseIndianPhone("5123456789").valid, false);
  assert.equal(parseIndianPhone("12345").valid, false);
});

test("validateInquiryField and validateInquiryAll enforce required fields, future date, and 400-char notes cap", () => {
  const empty: InquiryFormValues = {
    name: "",
    phone: "",
    celebrationType: "Wedding",
    preferredDate: "",
    floorOption: "",
    notes: "a".repeat(401),
  };

  const errs = validateInquiryAll(empty);
  assert.ok(errs.name);
  assert.ok(errs.phone);
  assert.ok(errs.preferredDate);
  assert.ok(errs.notes);
  assert.equal(errs.celebrationType, undefined);

  assert.ok(
    validateInquiryField("preferredDate", {
      ...empty,
      preferredDate: "2020-01-01",
    })
  );

  const valid: InquiryFormValues = {
    name: "Ananya Chatterjee",
    phone: "+91 9830012345",
    email: "ananya@example.com",
    celebrationType: "Reception",
    preferredDate: getTodayLocalISO(),
    floorOption: "Both Floors",
    notes: "Around 420 guests for evening reception.",
  };

  assert.deepEqual(validateInquiryAll(valid), {});
  assert.ok(
    validateInquiryField("email", { ...valid, email: "invalid-email" })
  );
  assert.equal(validateInquiryField("email", { ...valid, email: "" }), undefined);
});

test("buildInquiryMessage and buildWhatsAppUrl target booking desk cleanly", () => {
  const msg = buildInquiryMessage({
    name: "Subhajit Sen",
    phone: "9830012345",
    email: "subhajit@example.com",
    celebrationType: "Wedding",
    preferredDate: "2027-02-14",
    floorOption: "Both Floors",
    notes: "400 guests",
  });

  assert.match(msg, /THE RAJ MAHAAL/);
  assert.match(msg, /\+91 9830012345/);
  assert.match(msg, /Email: subhajit@example\.com/);
  assert.match(msg, /400 guests/);

  const url = buildWhatsAppUrl(msg);
  assert.ok(
    url.startsWith(
      `https://wa.me/${VENUE_INFO.contact.primaryWhatsappDigits}?text=`
    )
  );

  const walkthroughMsg = buildInquiryMessage(
    {
      name: "Subhajit Sen",
      phone: "9830012345",
      celebrationType: "Wedding",
      preferredDate: "2027-02-14",
      floorOption: "Both Floors",
      notes: "",
    },
    { requestWalkthrough: true }
  );
  assert.match(walkthroughMsg, /Venue Walk-through:/);
});

test("Every WCAG text/background pairing in Obsidian & Burgundy tokens meets >= 4.5:1 contrast", () => {
  const pairs: Array<[string, string, string]> = [
    ["ivory on obsidian", "#f4efe8", "#120c0e"],
    ["ivory on espresso", "#f4efe8", "#1b1013"],
    ["ivory on elevated surface", "#f4efe8", "#27181c"],
    ["ivory on burgundy", "#f4efe8", "#3c0610"],
    ["stone on obsidian", "#c9bcb0", "#120c0e"],
    ["stone on espresso", "#c9bcb0", "#1b1013"],
    ["stone on burgundy", "#c9bcb0", "#3c0610"],
    ["gold-light on obsidian", "#edd38c", "#120c0e"],
    ["gold-light on espresso", "#edd38c", "#1b1013"],
    ["gold-light on burgundy", "#edd38c", "#3c0610"],
    ["burgundy on ivory", "#3c0610", "#f4efe8"],
    ["ivory on contact accent burgundy", "#f4efe8", "#7b2d3b"],
    ["ivory on hover burgundydeep", "#f4efe8", "#5e1f2b"],
    ["burgundy accent on limestone FAQ", "#7b2d3b", "#f7f4eb"],
    ["charcoal ink on limestone FAQ", "#1a1214", "#f7f4eb"],
    ["body ink on limestone plaque", "#3b2d30", "#eeedd9"],
    ["stone on contact obsidian", "#c9bcb0", "#0e090b"],
    ["gold-light on contact panel", "#edd38c", "#181012"],
    ["danger-light on espresso", "#fda4af", "#1b1013"],
    ["danger-light on obsidian", "#fda4af", "#120c0e"],
  ];

  for (const [label, fg, bg] of pairs) {
    const ratio = contrastRatio(fg, bg);
    assert.ok(
      ratio >= 4.5,
      `${label} contrast ratio (${ratio.toFixed(2)}:1) must be >= 4.5:1`
    );
  }
});

test("All venue photos referenced in highlight chapters, floors, celebrations, and gallery exist in public/", () => {
  const publicDir = path.resolve(process.cwd(), "public");
  const allSrcs = new Set<string>([
    ...HIGHLIGHT_CHAPTERS.map((h) => h.photoSrc),
    ...FLOORS["first-floor"].photos.map((p) => p.src),
    ...FLOORS["ground-floor"].photos.map((p) => p.src),
    ...CELEBRATIONS.map((c) => c.photoSrc),
    ...GALLERY_PHOTOS.map((g) => g.src),
    "/brand/logo-crest.png",
    "/brand/google-maps-qr.png",
    "/images/og-cover.webp",
  ]);

  assert.equal(HIGHLIGHT_CHAPTERS.length, 5);
  assert.equal(FLOORS["first-floor"].photos.length, 3);
  assert.equal(FLOORS["ground-floor"].photos.length, 3);

  for (const rel of allSrcs) {
    const abs = path.join(publicDir, rel);
    assert.ok(fs.existsSync(abs), `Missing public asset: ${rel}`);
    const stat = fs.statSync(abs);
    assert.ok(stat.size > 5000, `Asset looks unexpectedly empty: ${rel}`);
  }
});

test("Source files enforce guardrails, iOS 16px+ form inputs, and exact viewport meta tag", () => {
  const root = process.cwd();
  const drawerCode = fs.readFileSync(
    path.join(root, "components/inquiry/InquiryDrawer.tsx"),
    "utf8"
  );
  assert.match(drawerCode, /id="inquiry-name"[\s\S]*?text-base/);
  assert.match(drawerCode, /id="inquiry-phone"[\s\S]*?text-base/);
  assert.match(drawerCode, /id="inquiry-email"[\s\S]*?text-base/);
  assert.match(drawerCode, /id="inquiry-celebrationType"[\s\S]*?text-base/);
  assert.match(drawerCode, /id="inquiry-preferredDate"[\s\S]*?text-base/);
  assert.match(drawerCode, /id="inquiry-floorOption"[\s\S]*?text-base/);
  assert.match(drawerCode, /id="inquiry-notes"[\s\S]*?text-base/);

  const contactCode = fs.readFileSync(
    path.join(root, "components/sections/ContactSection.tsx"),
    "utf8"
  );
  assert.match(contactCode, /const underlineFieldBaseClass =[\s\S]*?text-base/);
  assert.match(contactCode, /id="contact-name"/);
  assert.match(contactCode, /id="contact-phone"/);
  assert.match(contactCode, /id="contact-email"/);
  assert.match(contactCode, /id="contact-celebrationType"/);
  assert.match(contactCode, /id="contact-preferredDate"/);
  assert.match(contactCode, /id="contact-floorOption"/);
  assert.match(contactCode, /id="contact-notes"/);

  const componentFiles: string[] = [];
  const walkComponents = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walkComponents(full);
      else if (entry.name.endsWith(".tsx")) {
        componentFiles.push(path.relative(root, full));
      }
    }
  };
  walkComponents(path.join(root, "components"));

  const filesToScan = [
    "app/page.tsx",
    "lib/venue-data.ts",
    ...componentFiles,
  ];

  for (const rel of filesToScan) {
    const content = fs.readFileSync(path.join(root, rel), "utf8");
    assert.equal(
      /Check Date|450\+ Guests|Generated AI/i.test(content),
      false,
      `Forbidden claim found in ${rel}`
    );
  }

  const builtHtmlPath = path.join(root, ".next/server/app/index.html");
  if (fs.existsSync(builtHtmlPath)) {
    const html = fs.readFileSync(builtHtmlPath, "utf8");
    const viewportMatches = html.match(/<meta[^>]*name="viewport"[^>]*>/g) ?? [];
    assert.equal(viewportMatches.length, 1);
    assert.match(
      viewportMatches[0],
      /content="width=device-width, initial-scale=1\.0, minimum-scale=1\.0, shrink-to-fit=no"/
    );
    assert.match(html, /"@type":"EventVenue"/);
  }
});

test("Web3Forms payload sanitizes inputs, blocks honeypot bots, and handles delivery & fallback", async () => {
  assert.equal(sanitizeSingleLine("Rishav\r\nBcc: evil@test.com"), "Rishav Bcc: evil@test.com");

  const sampleValues: InquiryFormValues = {
    name: "Ananya\nChatterjee",
    phone: "9830012345",
    email: "ananya@example.com",
    celebrationType: "Wedding",
    preferredDate: "2027-02-14",
    floorOption: "Both Floors",
    notes: "Approx 420 guests",
  };

  const payload = buildWeb3FormsPayload(sampleValues, {
    source: "contact_section",
    requestWalkthrough: true,
  });
  assert.equal(payload.name, "Ananya Chatterjee");
  assert.equal(payload.phone, "+91 9830012345");
  assert.equal(payload.replyto, "ananya@example.com");
  assert.equal(payload.botcheck, false);
  assert.match(payload.subject, /New Venue Inquiry - The Raj Mahaal/);

  let fetchCalls = 0;
  const blocked = await submitVenueInquiry(sampleValues, {
    honeypot: "https://spam.example",
    fetchImpl: (async () => {
      fetchCalls += 1;
      return new Response(JSON.stringify({ success: true }), { status: 200 });
    }) as typeof fetch,
  });
  assert.equal(blocked.ok, true);
  assert.equal(blocked.delivered, false);
  assert.equal(fetchCalls, 0);

  const delivered = await submitVenueInquiry(sampleValues, {
    source: "inquiry_drawer",
    fetchImpl: (async () => {
      fetchCalls += 1;
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }) as typeof fetch,
  });
  assert.equal(delivered.ok, true);
  assert.equal(delivered.delivered, true);
  assert.equal(fetchCalls, 1);

  const failed = await submitVenueInquiry(sampleValues, {
    fetchImpl: (async () =>
      new Response(JSON.stringify({ success: false, message: "Rate limit" }), {
        status: 429,
        headers: { "Content-Type": "application/json" },
      })) as typeof fetch,
  });
  assert.equal(failed.ok, false);
  assert.equal(failed.delivered, false);
  assert.match(failed.error ?? "", /Rate limit/);
  assert.match(failed.message, /Ananya Chatterjee/);
});

test("Interactive UI enforces visible focus rings and never strips focus outlines", () => {
  const root = process.cwd();
  const walk = (dir: string): string[] =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) return walk(fullPath);
      return /\.(ts|tsx|css)$/.test(entry.name) ? [fullPath] : [];
    });

  const sourceFiles = [...walk(path.join(root, "app")), ...walk(path.join(root, "components"))];
  for (const file of sourceFiles) {
    const src = fs.readFileSync(file, "utf8");
    assert.doesNotMatch(
      src,
      /\boutline-none\b|outline:\s*none\b/i,
      `Focus outline must never be stripped in ${path.relative(root, file)}`
    );
  }
});
