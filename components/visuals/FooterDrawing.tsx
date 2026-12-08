export default function FooterDrawing({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1400 240"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      fill="none"
    >
      <defs>
        <pattern id="footer-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" stroke="#B69A68" strokeWidth="0.4" opacity="0.11" />
        </pattern>
      </defs>

      <rect width="1400" height="240" fill="url(#footer-grid)" />

      <line x1="30" y1="202" x2="1370" y2="202" stroke="#F3EFE7" strokeWidth="0.8" opacity="0.22" />
      <line x1="30" y1="207" x2="1370" y2="207" stroke="#B69A68" strokeWidth="0.4" strokeDasharray="1 5" opacity="0.4" />

      {/* structural frame */}
      <g stroke="#F3EFE7" strokeWidth="0.8" opacity="0.24">
        <path d="M92 202V132h160v70M92 132l160 70M252 132l-160 70" />
        <path d="M92 150h160M92 169h160M92 188h160" opacity="0.7" />
        <path d="M119 132v70M146 132v70M173 132v70M200 132v70M227 132v70" opacity="0.35" />
      </g>
      <g stroke="#B69A68" strokeWidth="0.8" opacity="0.5">
        <circle cx="92" cy="132" r="1.8" fill="#B69A68" />
        <circle cx="252" cy="132" r="1.8" fill="#B69A68" />
        <circle cx="92" cy="202" r="1.8" fill="#B69A68" />
        <circle cx="252" cy="202" r="1.8" fill="#B69A68" />
      </g>

      {/* tower */}
      <g stroke="#F3EFE7" strokeWidth="0.8" opacity="0.3">
        <rect x="310" y="88" width="132" height="114" />
        <line x1="310" y1="110" x2="442" y2="110" opacity="0.6" />
        <line x1="310" y1="132" x2="442" y2="132" opacity="0.6" />
        <line x1="310" y1="154" x2="442" y2="154" opacity="0.6" />
        <line x1="310" y1="176" x2="442" y2="176" opacity="0.6" />
        <path d="M327 88v114M349 88v114M371 88v114M393 88v114M415 88v114" opacity="0.28" />
        <path d="M300 88h152M310 78h132" />
        <path d="M376 78V56" stroke="#B69A68" opacity="0.6" />
        <circle cx="376" cy="52" r="2.4" stroke="#B69A68" opacity="0.8" />
      </g>

      {/* pavilion */}
      <g stroke="#F3EFE7" strokeWidth="0.8" opacity="0.22">
        <path d="M494 202v-58h132v58" />
        <path d="M494 144h132M494 163h132M494 182h132" opacity="0.6" />
        <path d="M516 144v58M538 144v58M560 144v58M582 144v58M604 144v58" opacity="0.4" />
        <path d="M482 144l78-28 78 28" stroke="#B69A68" opacity="0.55" />
      </g>

      {/* sawtooth workshop */}
      <g stroke="#F3EFE7" strokeWidth="0.8" opacity="0.2">
        <path d="M682 202v-50l44-22v22l44-22v22l44-22v22l44-22v22l40-20v70H682Z" />
        <path d="M682 184h260" opacity="0.6" />
        <path d="M722 180v-42M810 180v-42M898 180v-30" opacity="0.4" />
      </g>

      {/* slender tower */}
      <g stroke="#F3EFE7" strokeWidth="0.8" opacity="0.3">
        <rect x="1000" y="70" width="82" height="132" />
        <path d="M1000 92h82M1000 114h82M1000 136h82M1000 158h82M1000 180h82" opacity="0.5" />
        <path d="M1016 70v132M1032 70v132M1048 70v132M1064 70v132" opacity="0.25" />
        <path d="M1041 70V48" stroke="#B69A68" opacity="0.6" />
      </g>

      {/* crane */}
      <g stroke="#B69A68" strokeWidth="0.7" opacity="0.55">
        <path d="M1240 202V64M1218 202h44" />
        <path d="M1150 74h210M1240 64l70 10M1240 64l-76 10" />
        <path d="M1168 84h30v18h-30z" opacity="0.7" />
        <path d="M1240 74l36 0M1276 74v52" />
        <path d="M1276 126h-10v8h10" />
        <path d="M1240 90l-22 44M1240 90l22 44" opacity="0.35" />
      </g>

      {/* survey crosses */}
      <g stroke="#F3EFE7" strokeWidth="0.50" opacity="0.28">
        <path d="M60 52h14M67 45v14M1120 40h14M1127 33v14M620 34h14M627 27v14M1352 52h14M1359 45v14" />
      </g>

      {/* dimensions */}
      <g stroke="#B69A68" strokeWidth="0.5" opacity="0.45">
        <line x1="310" y1="40" x2="442" y2="40" />
        <line x1="310" y1="35" x2="310" y2="45" />
        <line x1="442" y1="35" x2="442" y2="45" />
        <line x1="310" y1="45" x2="310" y2="88" strokeDasharray="2 4" opacity="0.5" />
        <line x1="442" y1="45" x2="442" y2="88" strokeDasharray="2 4" opacity="0.5" />
        <line x1="1000" y1="226" x2="1082" y2="226" />
        <line x1="1000" y1="221" x2="1000" y2="231" />
        <line x1="1082" y1="221" x2="1082" y2="231" />
      </g>
      <g fontFamily="var(--font-mono)" fontSize="6" letterSpacing="1.8" fill="#F3EFE7">
        <text x="376" y="32" textAnchor="middle" opacity="0.4">SPAN 12.00</text>
        <text x="1041" y="237" textAnchor="middle" opacity="0.4">MODULE B—04</text>
        <text x="30" y="26" opacity="0.45">SITE ELEVATION / 1:200</text>
        <text x="1370" y="26" textAnchor="end" fill="#B69A68" opacity="0.55">SECTION A—A / MMXXVI</text>
        <text x="30" y="232" opacity="0.3">HABIGANJ · BANGLADESH</text>
        <text x="1370" y="232" textAnchor="end" opacity="0.3">DRAWN / SAS</text>
      </g>

      {/* scale bar */}
      <g opacity="0.4">
        <line x1="620" y1="226" x2="700" y2="226" stroke="#F3EFE7" strokeWidth="0.5" />
        <rect x="620" y="222" width="16" height="4" fill="#B69A68" />
        <rect x="652" y="222" width="16" height="4" fill="#B69A68" />
        <rect x="684" y="222" width="16" height="4" fill="#B69A68" />
        <text x="710" y="229" fontFamily="var(--font-mono)" fontSize="5" letterSpacing="1.4" fill="#F3EFE7">SCALE 1:200</text>
      </g>
    </svg>
  );
}
