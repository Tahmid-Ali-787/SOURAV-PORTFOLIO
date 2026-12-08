export default function JournalArt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 720"
      role="img"
      aria-label="Blueprint-style illustration of nested architectural arches with dimension lines, used as a journal cover."
      preserveAspectRatio="xMidYMid slice"
      className={className}
      fill="none"
    >
      <defs>
        <pattern id="journal-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" stroke="#B69A68" strokeWidth="0.4" opacity="0.12" />
        </pattern>
      </defs>

      <rect width="600" height="720" fill="#2B0A12" />
      <rect width="600" height="720" fill="url(#journal-grid)" />

      <rect
        x="22"
        y="22"
        width="556"
        height="676"
        stroke="#F3EFE7"
        strokeWidth="0.6"
        strokeDasharray="2 7"
        opacity="0.17"
      />

      {/* registration crosses */}
      <g stroke="#B69A68" strokeWidth="0.6" opacity="0.5">
        <path d="M40 60h14M47 53v14M546 660h14M553 653v14M40 660h14M47 653v14M546 60h14M553 53v14" />
      </g>

      {/* header type */}
      <g fontFamily="var(--font-mono)" fontSize="7" letterSpacing="3" fill="#F3EFE7" opacity="0.6">
        <text x="48" y="62">THE JOURNAL</text>
        <text x="552" y="62" textAnchor="end">FIG. 01</text>
        <text x="48" y="78" fill="#B69A68" opacity="0.9">LEARNING / WEB</text>
        <text x="552" y="78" textAnchor="end" fill="#B69A68" opacity="0.9">MMXXVI</text>
      </g>
      <line x1="48" y1="92" x2="552" y2="92" stroke="#B69A68" strokeWidth="0.6" opacity="0.4" />

      {/* arches */}
      <g stroke="#F3EFE7">
        <path d="M96 616V344A204 204 0 0 1 504 344V616" strokeWidth="0.6" opacity="0.28" />
        <path d="M140 616V358A160 160 0 0 1 460 358V616" strokeWidth="0.8" opacity="0.5" />
        <path d="M184 616V372A116 116 0 0 1 416 372V616" stroke="#B69A68" strokeWidth="0.9" opacity="0.85" />
        <path d="M228 616V386A72 72 0 0 1 372 386V616" strokeWidth="0.7" opacity="0.4" />
      </g>

      {/* inner void */}
      <path
        d="M228 616V386A72 72 0 0 1 372 386V616Z"
        fill="#1F070D"
        opacity="0.55"
      />

      {/* central axis */}
      <line
        x1="300"
        y1="112"
        x2="300"
        y2="664"
        stroke="#B69A68"
        strokeWidth="0.5"
        strokeDasharray="8 5 1 5"
        opacity="0.4"
      />
      <circle cx="300" cy="386" r="3" fill="#B69A68" opacity="0.9" />

      {/* steps */}
      <g stroke="#F3EFE7" strokeWidth="0.7" opacity="0.35">
        <path d="M78 616H522" />
        <path d="M78 628H522" opacity="0.7" />
        <path d="M78 640H522" opacity="0.4" />
        <path d="M78 616v24M522 616v24" opacity="0.6" />
      </g>
      <g stroke="#B69A68" strokeWidth="0.7" opacity="0.7">
        <path d="M254 616v-14h20v-14h20v-14h20v-14h20" />
      </g>

      {/* dimension — width */}
      <g stroke="#B69A68" strokeWidth="0.6" opacity="0.75" fontFamily="var(--font-mono)" fill="#F3EFE7">
        <line x1="184" y1="132" x2="416" y2="132" />
        <line x1="184" y1="126" x2="184" y2="138" />
        <line x1="416" y1="126" x2="416" y2="138" />
        <line x1="184" y1="138" x2="184" y2="256" strokeDasharray="2 4" opacity="0.45" />
        <line x1="416" y1="138" x2="416" y2="256" strokeDasharray="2 4" opacity="0.45" />
        <text x="300" y="125" textAnchor="middle" fontSize="6" letterSpacing="2" opacity="0.75">
          W 12.800
        </text>
      </g>

      {/* dimension — height */}
      <g stroke="#B69A68" strokeWidth="0.6" opacity="0.7" fontFamily="var(--font-mono)" fill="#F3EFE7">
        <line x1="540" y1="372" x2="540" y2="616" />
        <line x1="534" y1="372" x2="546" y2="372" />
        <line x1="534" y1="616" x2="546" y2="616" />
        <text
          x="552"
          y="494"
          textAnchor="middle"
          fontSize="6"
          letterSpacing="1.6"
          transform="rotate(90 552 494)"
          opacity="0.7"
        >
          H 8.400
        </text>
      </g>

      {/* annotation */}
      <g stroke="#B69A68" strokeWidth="0.6" opacity="0.7">
        <path d="M416 420l44-22" />
      </g>
      <g fontFamily="var(--font-mono)" fontSize="5.5" letterSpacing="1.6" fill="#F3EFE7">
        <text x="466" y="414" opacity="0.65">THE LEARNING</text>
        <text x="466" y="423" opacity="0.45">CURVE</text>
      </g>

      {/* bottom type */}
      <line x1="48" y1="654" x2="552" y2="654" stroke="#B69A68" strokeWidth="0.6" opacity="0.4" />
      <g fontFamily="var(--font-mono)" fontSize="6" letterSpacing="2.4" fill="#F3EFE7">
        <text x="48" y="674" opacity="0.6">NOTES FROM THE</text>
        <text x="48" y="686" opacity="0.35">LEARNING PROCESS</text>
        <text x="552" y="674" textAnchor="end" fill="#B69A68" opacity="0.8">DRAFT / 001</text>
        <text x="552" y="686" textAnchor="end" opacity="0.3">NOT PUBLISHED</text>
      </g>

      {/* scale bar */}
      <g stroke="#F3EFE7" strokeWidth="0.5" opacity="0.25">
        <path d="M492 112v10M516 112v10M540 112v10" />
      </g>
    </svg>
  );
}
