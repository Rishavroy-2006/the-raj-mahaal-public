import React from "react";

type CornerPosition = "tl" | "tr" | "bl" | "br";

interface KalkaCornerProps {
  position: CornerPosition;
  className?: string;
}

const CORNER_ROTATE: Record<CornerPosition, string> = {
  tl: "rotate-0",
  tr: "rotate-90",
  br: "rotate-180",
  bl: "-rotate-90",
};

/** Traditional Bengali Kalka paisley corner filigree used to frame ceremonial plaques and cards. */
export function KalkaCorner({
  position,
  className = "text-current",
}: KalkaCornerProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 36"
      fill="none"
      className={`pointer-events-none h-7 w-7 ${CORNER_ROTATE[position]} ${className}`}
    >
      <path
        d="M2 24V5C2 3.343 3.343 2 5 2H24"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M6 15C6 9.477 10.477 5 16 5C13.5 9 11 11.5 6 15Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <circle cx="5.5" cy="5.5" r="1.5" fill="currentColor" />
      <circle cx="20.5" cy="5.5" r="1" fill="currentColor" opacity="0.7" />
      <circle cx="5.5" cy="20.5" r="1" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

interface AlponaDividerProps {
  className?: string;
  accentClassName?: string;
  lineClassName?: string;
}

/** Symmetrical rice-paste Alpona lotus border divider with flanking kalka dots. */
export function AlponaDivider({
  className = "",
  accentClassName = "text-current/45",
  lineClassName = "bg-current/25",
}: AlponaDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`flex w-full items-center gap-3 ${className}`}
    >
      <span
        className={`h-px flex-1 [mask-image:linear-gradient(to_right,transparent,black)] ${lineClassName}`}
      />
      <svg
        viewBox="0 0 112 24"
        fill="none"
        className={`h-5 w-24 shrink-0 ${accentClassName}`}
      >
        <circle cx="8" cy="12" r="1.4" fill="currentColor" opacity="0.7" />
        <path
          d="M16 12C22 7 29 7 35 12C29 17 22 17 16 12Z"
          stroke="currentColor"
          strokeWidth="1.15"
        />
        <circle cx="25.5" cy="12" r="1.2" fill="currentColor" />
        <path
          d="M44 12C48.5 5.5 52.5 3.5 56 2C59.5 3.5 63.5 5.5 68 12C63.5 18.5 59.5 20.5 56 22C52.5 20.5 48.5 18.5 44 12Z"
          stroke="currentColor"
          strokeWidth="1.25"
          fill="currentColor"
          fillOpacity="0.14"
        />
        <circle cx="56" cy="12" r="2.2" fill="currentColor" />
        <path
          d="M77 12C83 7 90 7 96 12C90 17 83 17 77 12Z"
          stroke="currentColor"
          strokeWidth="1.15"
        />
        <circle cx="86.5" cy="12" r="1.2" fill="currentColor" />
        <circle cx="104" cy="12" r="1.4" fill="currentColor" opacity="0.7" />
      </svg>
      <span
        className={`h-px flex-1 [mask-image:linear-gradient(to_left,transparent,black)] ${lineClassName}`}
      />
    </div>
  );
}

/** Single modern 1px feathered architectural hairline trim. */
export function GaradPaarTrim({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`h-px w-full bg-gradient-to-r from-transparent via-current/25 to-transparent ${className}`}
    />
  );
}

/** Sholapith lotus crown ornament evoking traditional Bengali wedding topor filigree. */
export function ToporSholaCrest({
  className = "text-current",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 20"
      fill="none"
      className={`h-5 w-16 shrink-0 ${className}`}
    >
      <path
        d="M4 16C11 16 15 11 19 8C23 11 26 14 32 4C38 14 41 11 45 8C49 11 53 16 60 16"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="13.5" r="2" fill="currentColor" />
      <circle cx="19" cy="13.5" r="1.2" fill="currentColor" opacity="0.8" />
      <circle cx="45" cy="13.5" r="1.2" fill="currentColor" opacity="0.8" />
    </svg>
  );
}

/** Radial Bengali rice-paste Alpona lotus & conch mandala background watermark. */
export function AlponaMandala({
  className = "h-80 w-80 text-current",
}: {
  className?: string;
}) {
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];
  const halfAngles = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 320"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="160" cy="160" r="146" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
      <circle cx="160" cy="160" r="132" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="160" cy="160" r="96" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
      <circle cx="160" cy="160" r="56" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="160" cy="160" r="22" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="160" cy="160" r="6" fill="currentColor" />

      {angles.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 160 160)`}>
          <path
            d="M160 104 C172 122 172 136 160 138 C148 136 148 122 160 104 Z"
            stroke="currentColor"
            strokeWidth="1.3"
            fill="currentColor"
            fillOpacity="0.08"
          />
          <path
            d="M160 28 C178 52 178 72 160 88 C142 72 142 52 160 28 Z"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <circle cx="160" cy="20" r="3" fill="currentColor" />
          <circle cx="160" cy="58" r="2.2" fill="currentColor" />
        </g>
      ))}

      {halfAngles.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 160 160)`}>
          <path
            d="M160 64 C166 76 166 86 160 94 C154 86 154 76 160 64 Z"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <circle cx="160" cy="48" r="2" fill="currentColor" opacity="0.7" />
        </g>
      ))}
    </svg>
  );
}

/** Monochrome Bengali Wedding Crest featuring Groom Topor, Bridal Mukut, and crossed Paan Pata. */
export function ToporMukutDuo({
  className = "h-12 w-28 text-[#3b2d30]",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 128 56"
      fill="none"
      className={`pointer-events-none shrink-0 select-none ${className}`}
    >
      <path
        d="M64 46 C44 40 42 22 64 12 C86 22 84 40 64 46 Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path d="M64 14 V44" stroke="currentColor" strokeWidth="1" opacity="0.65" />

      <g transform="translate(8, 6)">
        <ellipse cx="22" cy="39" rx="14" ry="4" fill="#fbf8f1" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M10 38 L22 4 L34 38 Z"
          fill="#fbf8f1"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="M13 30 H31" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
        <path d="M16 21 H28" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.1" />
        <circle cx="22" cy="4" r="2.3" fill="currentColor" />
      </g>

      <circle cx="64" cy="29" r="3.5" fill="currentColor" />
      <circle cx="64" cy="29" r="6" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.1" strokeDasharray="2 2" />

      <g transform="translate(80, 12)">
        <path
          d="M4 32 C4 20 9 12 20 8 C31 12 36 20 36 32 Z"
          fill="#fbf8f1"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M9 26 C13 17 20 14 20 14 C20 14 27 17 31 26"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <circle cx="20" cy="6.5" r="2.2" fill="currentColor" />
        <circle cx="11" cy="14" r="1.4" fill="currentColor" opacity="0.55" />
        <circle cx="29" cy="14" r="1.4" fill="currentColor" opacity="0.55" />
      </g>
    </svg>
  );
}
