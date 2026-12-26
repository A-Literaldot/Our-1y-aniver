export type Coat = "blue" | "ink" | "fawn" | "white" | "brindle" | "bubblegum";
export type Accessory = "bow" | "bandana" | "hat" | "crown" | "none";

interface PibbleProps {
  coat?: Coat;
  accessory?: Accessory;
  className?: string;
}

// Illustration fur colours: drawing data, not theme tokens.
const COATS: Record<Coat, { body: string; ear: string; patch: string; collar: string }> = {
  blue: { body: "#8fa3c4", ear: "#6f84a8", patch: "#f8f4ec", collar: "#ff7ac0" },
  ink: { body: "#3b3a5c", ear: "#2a2946", patch: "#efe6dc", collar: "#ffe14a" },
  fawn: { body: "#e3b27c", ear: "#c48d57", patch: "#fff3de", collar: "#3f7bff" },
  white: { body: "#fbf6ec", ear: "#f0b9a8", patch: "#ffffff", collar: "#ff7ac0" },
  brindle: { body: "#b9794f", ear: "#8c5433", patch: "#fbe7cf", collar: "#7fe3c3" },
  bubblegum: { body: "#ff9fcf", ear: "#f56fae", patch: "#fff0f7", collar: "#3f7bff" },
};

const INK = "var(--ink)";

/** Hand-drawn chibi pibble: blocky head, folded ears, big grin, wiggly tail. */
export function Pibble({ coat = "blue", accessory = "none", className = "" }: PibbleProps) {
  const c = COATS[coat];
  const line = { stroke: INK, strokeWidth: 4.5, strokeLinejoin: "round" as const };

  return (
    <svg
      viewBox="0 0 200 204"
      className={className}
      role="img"
      aria-label="A cartoon chibi pibble puppy"
    >
      <g className="pib-tail">
        <path d="M146 154c18-2 30-16 30-34" fill="none" stroke={INK} strokeWidth="19" strokeLinecap="round" />
        <path d="M146 154c18-2 30-16 30-34" fill="none" stroke={c.body} strokeWidth="10" strokeLinecap="round" />
      </g>

      <ellipse cx="100" cy="160" rx="47" ry="34" fill={c.body} {...line} />
      <ellipse cx="100" cy="166" rx="23" ry="24" fill={c.patch} />
      <ellipse cx="76" cy="190" rx="17" ry="10" fill={c.patch} {...line} />
      <ellipse cx="124" cy="190" rx="17" ry="10" fill={c.patch} {...line} />

      {accessory === "bandana" ? (
        <path d="M58 126h84l-42 42Z" fill={c.collar} {...line} />
      ) : (
        <>
          <rect x="60" y="124" width="80" height="13" rx="6.5" fill={c.collar} {...line} />
          <circle cx="100" cy="143" r="7.5" fill="#ffe14a" stroke={INK} strokeWidth="3.5" />
        </>
      )}

      <g className="pib-ear-l">
        <path d="M52 40C34 16 12 30 18 58c3 14 18 14 34 4Z" fill={c.ear} {...line} />
      </g>
      <path d="M148 40c18-24 40-10 34 18-3 14-18 14-34 4Z" fill={c.ear} {...line} />

      <rect x="30" y="28" width="140" height="106" rx="48" fill={c.body} {...line} />
      {coat === "brindle" && (
        <g stroke={c.ear} strokeWidth="5" strokeLinecap="round" opacity="0.7">
          <path d="M44 62l12 6M146 46l12-6M150 64l12 4M46 46l10-2" />
        </g>
      )}
      <path d="M90 31c6 18 2 34-10 46h40c-12-12-16-28-10-46Z" fill={c.patch} />
      <ellipse cx="100" cy="103" rx="42" ry="27" fill={c.patch} />

      <ellipse cx="62" cy="62" rx="6" ry="3.5" fill={c.patch} transform="rotate(-18 62 62)" />
      <ellipse cx="138" cy="62" rx="6" ry="3.5" fill={c.patch} transform="rotate(18 138 62)" />

      <g className="pib-eyes">
        <ellipse cx="64" cy="82" rx="9.5" ry="11.5" fill={INK} />
        <ellipse cx="136" cy="82" rx="9.5" ry="11.5" fill={INK} />
        <circle cx="67.500" cy="77.500" r="3.800" fill="#fff" />
        <circle cx="139.500" cy="77.500" r="3.800" fill="#fff" />
        <circle cx="61" cy="86" r="1.800" fill="#fff" />
        <circle cx="133" cy="86" r="1.800" fill="#fff" />
      </g>

      <ellipse cx="46" cy="101" rx="9" ry="5.500" fill="#ff7ac0" opacity="0.75" />
      <ellipse cx="154" cy="101" rx="9" ry="5.500" fill="#ff7ac0" opacity="0.75" />

      <g className="pib-tongue">
        <path d="M91 112c0 14 3 20 9 20s9-6 9-20Z" fill="#ff7ac0" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      </g>
      <path d="M70 104c10 13 22 13 30 3 8 10 20 10 30-3" fill="none" stroke={INK} strokeWidth="4.500" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M89 92c7-5 15-5 22 0-1 9-6 12-11 12s-10-3-11-12Z" fill={INK} />
      <ellipse cx="96" cy="94" rx="3" ry="1.600" fill="#fff" opacity="0.7" />

      {accessory === "bow" && (
        <g className="wiggle" style={{ transformOrigin: "152px 34px" }}>
          <path d="M152 34c16-16 30-10 28 4s-14 16-28 4Z" fill="#ff7ac0" {...line} />
          <path d="M152 34c-16-16-30-10-28 4s14 16 28 4Z" fill="#ff7ac0" {...line} />
          <circle cx="152" cy="38" r="7.500" fill="#ffe14a" stroke={INK} strokeWidth="4" />
        </g>
      )}
      {accessory === "hat" && (
        <g>
          <path d="M100 0l24 34H76Z" fill="#ffe14a" {...line} />
          <path d="M86 20l22 4M82 28l30 4" stroke="#ff7ac0" strokeWidth="4" strokeLinecap="round" />
          <circle cx="100" cy="3" r="6" fill="#ff7ac0" stroke={INK} strokeWidth="3.500" />
        </g>
      )}
      {accessory === "crown" && (
        <path d="M72 32V8l14 12 14-16 14 16 14-12v24Z" fill="#ffe14a" {...line} />
      )}
    </svg>
  );
}
