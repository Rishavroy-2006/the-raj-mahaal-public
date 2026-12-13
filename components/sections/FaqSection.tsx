import React from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChatCircleDots,
  PaperPlaneTilt,
  Plus,
} from "@phosphor-icons/react/dist/ssr";
import { AlponaDivider } from "@/components/ui/BengaliMotifs";

interface FaqEntry {
  number: string;
  question: string;
  defaultOpen?: boolean;
  answer: React.ReactNode;
}

const FAQ_ENTRIES: FaqEntry[] = [
  {
    number: "01",
    question: "How do the two air-conditioned floors work during a celebration?",
    defaultOpen: true,
    answer: (
      <div className="space-y-4">
        <p>
          Families celebrate without feeling rushed because wedding ceremonies
          stay peaceful upstairs while dining runs smoothly on the entry floor:
        </p>
        <ol className="space-y-3">
          <li className="flex items-start gap-3">
            <span className="w-6 shrink-0 font-display italic text-[#5c484c]">
              i.
            </span>
            <span>
              <strong className="font-semibold text-[#1a1214]">
                First Floor (Ceremony Hall):
              </strong>{" "}
              Features the illuminated fixed stage, mirrored four-pillar mandap,
              cream leather VIP lounge, gold mosaic mocktail bar, snacks service
              counter, and an attached air-conditioned family prep suite.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 shrink-0 font-display italic text-[#5c484c]">
              ii.
            </span>
            <span>
              <strong className="font-semibold text-[#1a1214]">
                Ground Floor (Dining Hall):
              </strong>{" "}
              Houses the built-in marble buffet counters, dressed banquet
              roundtables and chairs, full central air conditioning, and the
              rear kitchen with direct side catering access.
            </span>
          </li>
        </ol>
      </div>
    ),
  },
  {
    number: "02",
    question:
      "Can we reserve just one floor, or do we need to book the whole palace?",
    answer: (
      <p>
        Depending on your celebration date and expected gathering size, families
        can reserve the Ground Floor, the First Floor, or both floors together.
        During peak auspicious wedding seasons, reserving both floors may be
        required so your guests enjoy private use of the glass staircase and
        kitchen connection.
      </p>
    ),
  },
  {
    number: "03",
    question: "What guest capacity and full-day booking hours are included?",
    answer: (
      <div className="space-y-4">
        <p>
          Spaces are proportioned cleanly so large family gatherings circulate
          without crowding:
        </p>
        <ul className="space-y-2.5">
          <li className="flex items-start gap-2.5">
            <ArrowUpRight
              className="mt-1 h-4 w-4 shrink-0 text-[#5c484c]"
              weight="bold"
              aria-hidden="true"
            />
            <span>
              <strong className="font-semibold text-[#1a1214]">
                Comfortable capacity:
              </strong>{" "}
              Ideal for 400 to 450 guests, expanding up to roughly 500 guests
              across both levels.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <ArrowDownRight
              className="mt-1 h-4 w-4 shrink-0 text-[#5c484c]"
              weight="bold"
              aria-hidden="true"
            />
            <span>
              <strong className="font-semibold text-[#1a1214]">
                19-hour booking window:
              </strong>{" "}
              Full-day celebrations run continuously from 7:00 AM until 2:00 AM
              the next morning.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <ArrowUpRight
              className="mt-1 h-4 w-4 shrink-0 text-[#5c484c]"
              weight="bold"
              aria-hidden="true"
            />
            <span>
              <strong className="font-semibold text-[#1a1214]">
                Tables and lighting ready:
              </strong>{" "}
              Dressed dining roundtables, covered chairs, crystal chandeliers, and
              fixed stage backlighting are built in.
            </span>
          </li>
        </ul>
      </div>
    ),
  },
  {
    number: "04",
    question:
      "May families bring external caterers or custom floral decorators?",
    answer: (
      <p>
        Yes. Outside caterers are warmly welcome and work comfortably from the
        rear culinary hall, which connects through a dedicated service gate and
        holds gas cooking stations plus tandoor facilities. For floral arches
        and mandap draping, you can choose optional in-house floral styling or
        bring your family decorator.
      </p>
    ),
  },
  {
    number: "05",
    question:
      "What backup power, sound, and guest parking arrangements exist?",
    answer: (
      <div className="space-y-4">
        <p>
          Essential venue operations stay quietly supported behind the scenes
          from welcome cocktails through the final departure:
        </p>
        <ul className="space-y-2.5">
          <li className="flex items-start gap-2.5">
            <ArrowUpRight
              className="mt-1 h-4 w-4 shrink-0 text-[#5c484c]"
              weight="bold"
              aria-hidden="true"
            />
            <span>
              <strong className="font-semibold text-[#1a1214]">
                Cooling and silent power:
              </strong>{" "}
              100% central air conditioning backed by an on-site silent
              generator throughout the event.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <ArrowDownRight
              className="mt-1 h-4 w-4 shrink-0 text-[#5c484c]"
              weight="bold"
              aria-hidden="true"
            />
            <span>
              <strong className="font-semibold text-[#1a1214]">
                Arranged parking:
              </strong>{" "}
              Security-assisted parking coordination at Sulekhar More, roughly
              five minutes from Sodepur Station.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <ArrowUpRight
              className="mt-1 h-4 w-4 shrink-0 text-[#5c484c]"
              weight="bold"
              aria-hidden="true"
            />
            <span>
              <strong className="font-semibold text-[#1a1214]">
                Built-in audio:
              </strong>{" "}
              Included hall music system for ceremony announcements and calm
              background scores.
            </span>
          </li>
        </ul>
      </div>
    ),
  },
  {
    number: "06",
    question:
      "How is venue pricing quoted, and when can we tour both floors?",
    answer: (
      <p>
        Rental rates are quoted individually at our booking desk based on the
        season, celebration date, and whether you select a single level or the
        entire dual-floor palace. Families are welcome to walk both floors in
        person daily from 10:00 AM to 8:00 PM.
      </p>
    ),
  },
];

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-16 bg-[#fbf8f1] text-[#1a1214]"
    >
      {/* Centered 1180px Two-Column Sticky Editorial Grid */}
      <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 md:px-10 md:py-24">
        <div className="grid grid-cols-1 items-start gap-y-12 lg:grid-cols-[minmax(280px,360px)_1fr] lg:gap-x-16 xl:gap-x-20">
          {/* LEFT STICKY COLUMN */}
          <aside className="lg:sticky lg:top-28">
            <h2
              id="faq-heading"
              className="font-display text-4xl leading-[0.95] font-normal tracking-[-0.02em] text-[#1a1214] min-[375px]:text-5xl sm:text-6xl lg:text-7xl"
            >
              Frequently
              <span className="block">Asked</span>
              <span className="block">Questions</span>
            </h2>

            <p className="mt-6 max-w-[34ch] font-display text-lg leading-relaxed text-[#3b2d30] italic sm:text-xl">
              Everything families ask before reserving The Raj Mahaal, from
              floor tours to caterer access.
            </p>

            <AlponaDivider
              className="mt-6 max-w-[260px]"
              accentClassName="text-[#1a1214]/45"
              lineClassName="bg-[#1a1214]/15"
            />

            <div className="mt-6 inline-flex flex-wrap items-center gap-3 border border-[#1a1214]/15 bg-[#f3ecdd] p-1.5 pl-4">
              <span className="text-sm text-[#3b2d30]">Still unsure?</span>
              <a
                href="#contact"
                className="focus-light inline-flex min-h-10 items-center gap-1.5 bg-interactive px-4 py-2 text-xs font-semibold text-obsidian transition-[background-color,transform] duration-150 hover:bg-interactive-hover active:scale-[0.985] active:bg-[#c8962c]"
              >
                <ChatCircleDots
                  className="h-4 w-4 shrink-0"
                  weight="fill"
                  aria-hidden="true"
                />
                <span>Ask a human</span>
              </a>
            </div>
          </aside>

          {/* RIGHT READING COLUMN */}
          <div className="w-full max-w-[640px] lg:justify-self-end">
            <div>
              {FAQ_ENTRIES.map((item) => (
                <details
                  key={item.number}
                  open={item.defaultOpen}
                  className="faq-details group border-t border-[#1a1214]/15"
                >
                  <summary className="focus-light flex cursor-pointer list-none items-start gap-5 py-7 transition-colors select-none active:bg-[#f3ecdd]/60 md:gap-7 md:py-8">
                    <span className="flex w-7 shrink-0 flex-col pt-1.5">
                      <span className="font-display text-base font-medium text-[#5c484c] tabular-nums">
                        {item.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-2 h-0.5 w-0 bg-interactive-light-ink transition-all duration-300 group-open:w-5"
                      />
                    </span>

                    <span className="flex-1 font-display text-2xl leading-[1.12] font-normal tracking-[-0.015em] text-[#1a1214] transition-colors group-hover:text-interactive-light-ink group-open:text-interactive-light-ink md:text-3xl">
                      {item.question}
                    </span>

                    <span
                      aria-hidden="true"
                      className="shrink-0 pt-1 text-interactive-light-ink transition-transform duration-300 group-open:rotate-45"
                    >
                      <Plus className="h-6 w-6" weight="regular" />
                    </span>
                  </summary>

                  <div className="faq-answer">
                    <div className="faq-answer-inner">
                      <div className="max-w-[58ch] pb-7 pl-12 text-base leading-[1.72] text-[#3b2d30] md:pb-8 md:pl-14">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </details>
              ))}
            </div>

            {/* Closing hairline & Kora Silk contact prompt card */}
            <div className="border-t border-[#1a1214]/15 pt-10">
              <div className="flex flex-col justify-between gap-6 border border-[#1a1214]/15 bg-[#f3ecdd] px-7 py-8 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-display text-2xl font-medium text-[#1a1214]">
                    Question not here?
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3b2d30]">
                    Real people read every message. Our Sodepur desk usually
                    replies the same day.
                  </p>
                </div>

                <a
                  href="#contact"
                  className="focus-light inline-flex min-h-11 shrink-0 items-center justify-center gap-2 bg-interactive px-6 py-3 text-sm font-semibold text-obsidian shadow-[0_12px_28px_-8px_rgba(26,18,20,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-interactive-hover active:translate-y-0 active:scale-[0.985] active:bg-[#c8962c]"
                >
                  <span>Talk to us</span>
                  <PaperPlaneTilt
                    className="h-4 w-4 shrink-0"
                    weight="fill"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
