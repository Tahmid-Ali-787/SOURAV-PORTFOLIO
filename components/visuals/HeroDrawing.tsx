export default function HeroDrawing({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 440 560"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
    >
      <defs>
        <pattern
          id="hero-sheet-grid"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M20 0H0V20"
            stroke="#681D2D"
            strokeWidth="0.4"
            opacity="0.13"
          />
        </pattern>
        <pattern
          id="hero-hatch"
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="5"
            stroke="#681D2D"
            strokeWidth="0.6"
            opacity="0.22"
          />
        </pattern>
      </defs>

      {/* drafting sheet */}
      <rect width="440" height="560" fill="url(#hero-sheet-grid)" />
      <rect
        x="14"
        y="14"
        width="412"
        height="532"
        stroke="#681D2D"
        strokeWidth="0.7"
        strokeDasharray="2 6"
        opacity="0.24"
      />

      {/* corner registration marks */}
      <g stroke="#681D2D" strokeWidth="0.7" opacity="0.45">
        <path d="M14 34V14h20M406 14h20v20M14 526v20h20M426 526v20h-20" />
        <path d="M36 20h10M20 36v10M394 540h10M420 524v10" opacity="0.5" />
      </g>

      {/* sheet header */}
      <g
        fontFamily="var(--font-mono)"
        fontSize="6.4"
        letterSpacing="2.2"
        fill="#681D2D"
      >
        <text x="34" y="43" opacity="0.8">
          ELEVATION — A
        </text>
        <text x="406" y="43" textAnchor="end" opacity="0.55">
          SHEET A—01 / REV. 03
        </text>
        <text x="34" y="54" opacity="0.38">
          COMPUTER SCIENCE / STRUCTURAL LOGIC
        </text>
      </g>
      <line x1="34" y1="60" x2="406" y2="60" stroke="#B69A68" strokeWidth="0.7" opacity="0.6" />

      {/* centre line */}
      <line
        x1="230"
        y1="68"
        x2="230"
        y2="506"
        stroke="#681D2D"
        strokeWidth="0.5"
        strokeDasharray="8 4 1 4"
        opacity="0.28"
      />

      {/* ground */}
      <line x1="38" y1="474" x2="402" y2="474" stroke="#242323" strokeWidth="0.9" opacity="0.4" />
      <line
        x1="38"
        y1="479"
        x2="402"
        y2="479"
        stroke="#681D2D"
        strokeWidth="0.5"
        strokeDasharray="1 4"
        opacity="0.3"
      />

      {/* primary massing */}
      <g stroke="#681D2D" strokeWidth="0.9" opacity="0.62">
        <rect x="130" y="150" width="200" height="324" />
        <rect x="196" y="430" width="68" height="44" opacity="0.55" />
        <rect x="120" y="138" width="220" height="12" fill="#F3EFE7" />
        <line x1="126" y1="138" x2="126" y2="126" />
        <line x1="334" y1="138" x2="334" y2="126" />
        <line x1="126" y1="126" x2="334" y2="126" />
        <rect x="226" y="96" width="8" height="30" />
        <line x1="230" y1="96" x2="230" y2="74" />
        <circle cx="230" cy="70" r="3.4" stroke="#B69A68" />
      </g>

      {/* floor plates */}
      <g stroke="#681D2D" strokeWidth="0.65" opacity="0.4">
        <line x1="130" y1="222" x2="330" y2="222" />
        <line x1="130" y1="294" x2="330" y2="294" />
        <line x1="130" y1="366" x2="330" y2="366" />
        <line x1="130" y1="430" x2="330" y2="430" />
        <line x1="122" y1="222" x2="130" y2="222" />
        <line x1="330" y1="222" x2="338" y2="222" />
        <line x1="122" y1="294" x2="130" y2="294" />
        <line x1="330" y1="294" x2="338" y2="294" />
        <line x1="122" y1="366" x2="130" y2="366" />
        <line x1="330" y1="366" x2="338" y2="366" />
      </g>

      {/* structural core */}
      <g stroke="#681D2D" strokeWidth="0.7" opacity="0.5">
        <line x1="196" y1="150" x2="196" y2="474" />
        <line x1="264" y1="150" x2="264" y2="474" />
        <rect x="196" y="430" width="68" height="44" fill="url(#hero-hatch)" />
        <path d="M196 150l68 72M264 150l-68 72" opacity="0.35" strokeDasharray="2 4" />
      </g>

      {/* atrium stair */}
      <g stroke="#681D2D" strokeWidth="0.6" opacity="0.35">
        <path d="M200 468h8v-18h10v-18h10v-18h10v-18h10v-18h10" />
        <line x1="208" y1="450" x2="216" y2="450" />
        <line x1="218" y1="432" x2="226" y2="432" />
        <line x1="228" y1="414" x2="236" y2="414" />
        <line x1="238" y1="396" x2="246" y2="396" />
        <line x1="248" y1="378" x2="256" y2="378" />
      </g>

      {/* facade mullions */}
      <g stroke="#681D2D" strokeWidth="0.4" opacity="0.26">
        <line x1="144" y1="150" x2="144" y2="430" />
        <line x1="158" y1="150" x2="158" y2="430" />
        <line x1="172" y1="150" x2="172" y2="430" />
        <line x1="186" y1="150" x2="186" y2="430" />
        <line x1="274" y1="150" x2="274" y2="430" />
        <line x1="288" y1="150" x2="288" y2="430" />
        <line x1="302" y1="150" x2="302" y2="430" />
        <line x1="316" y1="150" x2="316" y2="430" />
      </g>

      {/* braced steel bay */}
      <g stroke="#B69A68" strokeWidth="0.8" opacity="0.72">
        <path d="M274 294l56 72M330 294l-56 72" />
        <circle cx="274" cy="294" r="2" fill="#F3EFE7" />
        <circle cx="330" cy="294" r="2" fill="#F3EFE7" />
        <circle cx="274" cy="366" r="2" fill="#F3EFE7" />
        <circle cx="330" cy="366" r="2" fill="#F3EFE7" />
      </g>

      {/* entrance */}
      <g stroke="#B69A68" strokeWidth="0.8" opacity="0.75">
        <line x1="210" y1="474" x2="210" y2="446" />
        <line x1="250" y1="474" x2="250" y2="446" />
        <line x1="210" y1="446" x2="250" y2="446" />
        <line x1="230" y1="446" x2="230" y2="474" />
        <path d="M210 474h40" stroke="#242323" opacity="0.35" />
      </g>

      {/* dimension line — height */}
      <g stroke="#B69A68" strokeWidth="0.7" opacity="0.9" fontFamily="var(--font-mono)" fill="#681D2D">
        <line x1="88" y1="150" x2="88" y2="474" />
        <line x1="82" y1="150" x2="94" y2="150" />
        <line x1="82" y1="474" x2="94" y2="474" />
        <line x1="94" y1="150" x2="130" y2="150" strokeDasharray="2 3" opacity="0.5" />
        <line x1="94" y1="474" x2="130" y2="474" strokeDasharray="2 3" opacity="0.5" />
        <text
          x="78"
          y="312"
          textAnchor="middle"
          fontSize="6.4"
          letterSpacing="1.6"
          transform="rotate(-90 78 312)"
        >
          H 12.400 M
        </text>
      </g>

      {/* dimension line — span */}
      <g stroke="#B69A68" strokeWidth="0.7" opacity="0.9" fontFamily="var(--font-mono)" fill="#681D2D">
        <line x1="130" y1="112" x2="330" y2="112" />
        <line x1="130" y1="106" x2="130" y2="118" />
        <line x1="330" y1="106" x2="330" y2="118" />
        <line x1="130" y1="118" x2="130" y2="138" strokeDasharray="2 3" opacity="0.5" />
        <line x1="330" y1="118" x2="330" y2="138" strokeDasharray="2 3" opacity="0.5" />
        <text x="230" y="105" textAnchor="middle" fontSize="6.4" letterSpacing="1.6">
          SPAN 6.200 M
        </text>
      </g>

      {/* dimension line — overall */}
      <g stroke="#B69A68" strokeWidth="0.6" opacity="0.75" fontFamily="var(--font-mono)" fill="#681D2D">
        <line x1="376" y1="74" x2="376" y2="474" />
        <line x1="371" y1="74" x2="381" y2="74" />
        <line x1="371" y1="474" x2="381" y2="474" />
        <text
          x="388"
          y="275"
          textAnchor="middle"
          fontSize="6"
          letterSpacing="1.4"
          transform="rotate(90 388 275)"
        >
          O/A 15.200 M
        </text>
      </g>

      {/* annotations */}
      <g stroke="#681D2D" strokeWidth="0.6" opacity="0.65">
        <path d="M330 222l26-12" />
        <path d="M264 150l34-24" />
        <path d="M130 366l-26 16" stroke="#B69A68" />
      </g>
      <g fontFamily="var(--font-mono)" fontSize="5.8" letterSpacing="1.4" fill="#681D2D">
        <text x="358" y="208" opacity="0.75">STEEL FRAME</text>
        <text x="358" y="216" opacity="0.5">120 MM</text>
        <text x="300" y="122" opacity="0.65">ROOF DECK</text>
        <text x="56" y="388" fill="#B69A68" opacity="0.9">CORE</text>
      </g>

      {/* detail callout */}
      <g stroke="#B69A68" strokeWidth="0.7" opacity="0.9">
        <circle cx="366" cy="340" r="15" />
        <line x1="351" y1="340" x2="330" y2="340" strokeDasharray="2 3" />
        <path d="M366 325v30M351 340h30" opacity="0.15" />
      </g>
      <text
        x="366"
        y="343"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="7"
        letterSpacing="0.5"
        fill="#681D2D"
      >
        03
      </text>

      {/* survey crosses */}
      <g stroke="#681D2D" strokeWidth="0.55" opacity="0.35">
        <path d="M58 92h14M65 85v14M358 86h14M365 79v14M72 492h14M79 485v14M356 496h14M363 489v14" />
      </g>

      {/* scale + title block */}
      <g>
        <line x1="34" y1="520" x2="134" y2="520" stroke="#681D2D" strokeWidth="0.6" opacity="0.55" />
        <rect x="34" y="514" width="20" height="6" fill="#681D2D" opacity="0.5" />
        <rect x="74" y="514" width="20" height="6" fill="#681D2D" opacity="0.5" />
        <rect x="114" y="514" width="20" height="6" fill="#681D2D" opacity="0.5" />
        <g fontFamily="var(--font-mono)" fontSize="6" letterSpacing="1.5" fill="#681D2D">
          <text x="140" y="520" opacity="0.55">SCALE 1:100</text>
          <text x="406" y="514" textAnchor="end" opacity="0.45">DRAWN / SAS</text>
          <text x="406" y="522" textAnchor="end" opacity="0.3">HABIGANJ · BD</text>
        </g>
      </g>

      {/* datum ticks */}
      <g stroke="#B69A68" strokeWidth="0.7" opacity="0.7">
        <line x1="34" y1="474" x2="46" y2="474" />
        <line x1="34" y1="470" x2="34" y2="478" />
        <text
          x="34"
          y="466"
          fontFamily="var(--font-mono)"
          fontSize="5.6"
          letterSpacing="1"
          fill="#681D2D"
          opacity="0.7"
        >
          ±0.000
        </text>
      </g>
    </svg>
  );
}
