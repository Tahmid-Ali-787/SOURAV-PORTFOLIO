type SealProps = {
  id: string;
  className?: string;
};

export default function Seal({ id, className = "" }: SealProps) {
  return (
    <svg
      viewBox="0 0 140 140"
      role="img"
      aria-label="Circular self-learning seal"
      className={className}
      fill="none"
    >
      <defs>
        <path
          id={`${id}-arc`}
          d="M70,70 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0"
        />
      </defs>

      <circle cx="70" cy="70" r="65" stroke="currentColor" strokeWidth="0.7" opacity="0.3" />
      <circle cx="70" cy="70" r="61" stroke="#B69A68" strokeWidth="0.8" opacity="0.85" />
      <circle
        cx="70"
        cy="70"
        r="57"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeDasharray="1 4"
        opacity="0.4"
      />
      <circle cx="70" cy="70" r="39" stroke="currentColor" strokeWidth="0.5" opacity="0.2" />

      <text
        fontFamily="var(--font-mono)"
        fontSize="6.2"
        letterSpacing="2.4"
        fill="currentColor"
        opacity="0.6"
      >
        <textPath href={`#${id}-arc`} startOffset="2%">
          CONTINUOUS LEARNING · SELF-DIRECTED · MMXXVI ·
        </textPath>
      </text>

      <text
        x="70"
        y="74"
        textAnchor="middle"
        fontFamily="var(--font-serif)"
        fontSize="28"
        fill="currentColor"
      >
        SA
      </text>
      <text
        x="70"
        y="88"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="4.6"
        letterSpacing="1.8"
        fill="currentColor"
        opacity="0.55"
      >
        ONGOING
      </text>

      <path d="M70 22v5M70 113v5M22 70h5M113 70h5" stroke="#B69A68" strokeWidth="0.7" />
      <path d="M70 29l2.4 4.8L70 38l-2.4-4.2z" fill="#B69A68" opacity="0.8" />
      <path d="M70 102l2.4 4.8L70 111l-2.4-4.2z" fill="#B69A68" opacity="0.8" />
    </svg>
  );
}
