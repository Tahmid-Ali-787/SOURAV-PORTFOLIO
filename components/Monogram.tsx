export default function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-label="S A monogram seal for Sarwar Ahmed Sourav"
      className={className}
    >
      <circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" opacity="0.22" />
      <circle cx="60" cy="60" r="49" fill="none" stroke="currentColor" opacity="0.35" />
      <circle
        cx="60"
        cy="60"
        r="53.5"
        fill="none"
        stroke="#B69A68"
        strokeWidth="0.7"
        strokeDasharray="1 5"
        opacity="0.9"
      />
      <path d="M60 1v8M60 111v8M1 60h8M111 60h8" stroke="#B69A68" strokeWidth="0.8" />
      <text
        x="60"
        y="64"
        textAnchor="middle"
        fontFamily="var(--font-serif)"
        fontSize="34"
        fill="currentColor"
        letterSpacing="1"
      >
        SA
      </text>
      <text
        x="60"
        y="82"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="5.5"
        fill="currentColor"
        opacity="0.65"
        letterSpacing="2.4"
      >
        MMXXVI
      </text>
      <path
        d="M41 90h38"
        stroke="#B69A68"
        strokeWidth="0.6"
        opacity="0.75"
      />
      <path
        d="M55 93.5l5 3 5-3"
        fill="none"
        stroke="#B69A68"
        strokeWidth="0.6"
        opacity="0.75"
      />
    </svg>
  );
}
