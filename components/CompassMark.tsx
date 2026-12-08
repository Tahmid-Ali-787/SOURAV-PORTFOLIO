export default function CompassMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label="Technical line drawing of a drafting compass"
      className={className}
      fill="none"
    >
      <circle cx="100" cy="100" r="92" stroke="currentColor" strokeWidth="0.5" opacity="0.22" />
      <circle cx="100" cy="100" r="78" stroke="currentColor" strokeWidth="0.5" opacity="0.12" strokeDasharray="1 6" />

      {/* pivot and hinge */}
      <circle cx="100" cy="44" r="7" stroke="#B69A68" strokeWidth="0.9" />
      <circle cx="100" cy="44" r="2.2" fill="#B69A68" />
      <path d="M100 51v14" stroke="currentColor" strokeWidth="0.9" opacity="0.8" />
      <circle cx="100" cy="67" r="3.4" stroke="currentColor" strokeWidth="0.9" opacity="0.8" />

      {/* legs */}
      <path d="M97 68 56 158" stroke="currentColor" strokeWidth="1.1" opacity="0.85" />
      <path d="M103 68 144 158" stroke="currentColor" strokeWidth="1.1" opacity="0.85" />
      <path d="M56 158l-4 12 5-2 3-9" stroke="currentColor" strokeWidth="0.9" opacity="0.85" />
      <path d="M144 158l4 12-5-2-3-9" stroke="currentColor" strokeWidth="0.9" opacity="0.85" />

      {/* adjustment arc */}
      <path
        d="M64 120c16 14 56 14 72 0"
        stroke="#B69A68"
        strokeWidth="0.7"
        strokeDasharray="2 4"
      />
      <path d="M100 67 100 112" stroke="currentColor" strokeWidth="0.5" opacity="0.35" strokeDasharray="1 4" />

      {/* arc being drawn */}
      <path
        d="M34 158c22-48 110-48 132 0"
        stroke="#B69A68"
        strokeWidth="0.7"
        opacity="0.65"
      />

      {/* ticks */}
      <path d="M100 8v10M100 182v10M8 100h10M182 100h10" stroke="currentColor" strokeWidth="0.6" opacity="0.4" />
      <text
        x="100"
        y="190"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="5"
        letterSpacing="2"
        fill="currentColor"
        opacity="0.55"
      >
        TOOL 01 / COMPASS
      </text>
    </svg>
  );
}
