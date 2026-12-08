import type { Project } from "@/data/content";
import CornerTicks from "@/components/CornerTicks";
import { cx } from "@/lib/cx";

function SinwarSchematic() {
  return (
    <svg
      viewBox="0 0 640 460"
      role="img"
      aria-label="Concept schematic for the Sinwar fashion e-commerce website, showing a homepage wireframe with a hero section and three product previews."
      className="h-full w-full"
    >
      <defs>
        <pattern id="sinwar-grid" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0H0V16" fill="none" stroke="#242323" strokeWidth="0.35" opacity="0.09" />
        </pattern>
      </defs>
      <rect width="640" height="460" fill="#E9E2D5" />
      <rect width="640" height="460" fill="url(#sinwar-grid)" />

      {/* canvas annotations */}
      <g className="font-mono" fill="#6B635A" fontSize="5.2" letterSpacing="1.4">
        <text x="38" y="16">E-COMMERCE / HOMEPAGE</text>
        <text x="602" y="16" textAnchor="end">WIREFRAME — NOT FINAL UI</text>
        <text x="38" y="450">FIG. 04.1 — INTERFACE STUDY</text>
        <text x="602" y="450" textAnchor="end">NOT A SCREENSHOT</text>
      </g>
      <g stroke="#B69A68" strokeWidth="0.5">
        <line x1="38" y1="20" x2="602" y2="20" opacity="0.5" />
        <line x1="38" y1="16" x2="38" y2="24" />
        <line x1="602" y1="16" x2="602" y2="24" />
        <line x1="38" y1="446" x2="602" y2="446" opacity="0.4" />
      </g>

      {/* browser */}
      <rect x="38" y="26" width="564" height="408" fill="#F3EFE7" stroke="#242323" strokeOpacity="0.28" />
      <rect x="38" y="26" width="564" height="30" fill="#E6DED0" stroke="#242323" strokeOpacity="0.12" />
      <circle cx="53" cy="41" r="2.2" fill="#B69A68" />
      <circle cx="63" cy="41" r="2.2" fill="#873C4B" />
      <circle cx="73" cy="41" r="2.2" fill="#B7B2AA" />
      <rect x="94" y="34.5" width="208" height="13" fill="#F3EFE7" stroke="#242323" strokeOpacity="0.12" />
      <text x="102" y="43.3" className="font-mono" fontSize="4.6" fill="#6B635A" letterSpacing="1">
        SINWAR.STORE / COLLECTION
      </text>
      <text x="585" y="43.3" className="font-mono" fontSize="4.6" fill="#6B635A" textAnchor="end" letterSpacing="1.2">
        BAG — 00
      </text>

      {/* nav */}
      <text x="56" y="90" fontFamily="var(--font-serif)" fontSize="11" letterSpacing="3.2" fill="#4A101C">
        SINWAR
      </text>
      <g className="font-mono" fontSize="4.6" fill="#6B635A" letterSpacing="1.3">
        <text x="322" y="88">SHOP</text>
        <text x="360" y="88">COLLECTIONS</text>
        <text x="432" y="88">ABOUT</text>
        <text x="482" y="88">ACCOUNT</text>
      </g>
      <line x1="38" y1="100" x2="602" y2="100" stroke="#242323" strokeOpacity="0.12" />

      {/* hero copy */}
      <text x="56" y="130" className="font-mono" fontSize="4.6" fill="#B69A68" letterSpacing="1.8">
        SS / 26 — EDIT
      </text>
      <text x="56" y="172" fontFamily="var(--font-serif)" fontSize="34" fill="#4A101C" letterSpacing="0.5">
        Quiet
      </text>
      <text x="56" y="206" fontFamily="var(--font-serif)" fontSize="34" fontStyle="italic" fill="#681D2D">
        Luxury.
      </text>
      <g fill="#242323" opacity="0.17">
        <rect x="56" y="224" width="212" height="1.5" />
        <rect x="56" y="232" width="166" height="1.5" />
        <rect x="56" y="240" width="132" height="1.5" />
      </g>
      <rect x="56" y="256" width="96" height="23" fill="#4A101C" />
      <text x="104" y="270.5" className="font-mono" fontSize="4.6" fill="#F3EFE7" textAnchor="middle" letterSpacing="1.4">
        EXPLORE
      </text>
      <text x="162" y="270.5" className="font-mono" fontSize="4.6" fill="#6B635A" letterSpacing="1.2">
        VIEW LOOKBOOK
      </text>

      {/* hero visual */}
      <rect x="356" y="112" width="228" height="170" fill="#4A101C" />
      <text x="370" y="128" className="font-mono" fontSize="4.2" fill="#B69A68" letterSpacing="1.5">
        SS26 / LOOK 04
      </text>
      <circle cx="470" cy="135" r="6" stroke="#CBB387" strokeWidth="0.6" fill="none" opacity="0.8" />
      <path
        d="M456 146 L465 150 L470 144 L475 150 L484 146 L489 172 L481 176 L485 248 L455 248 L459 176 L451 172 Z"
        stroke="#D6C29B"
        strokeWidth="0.8"
        fill="none"
        opacity="0.85"
      />
      <path d="M470 150V248M459 176H481M460 210H480" stroke="#F3EFE7" strokeWidth="0.4" opacity="0.22" />
      <path d="M455 248H485" stroke="#B69A68" strokeWidth="0.6" opacity="0.7" />
      <line x1="518" y1="146" x2="518" y2="248" stroke="#B69A68" strokeWidth="0.5" strokeDasharray="2 3" opacity="0.5" />
      <text
        x="526"
        y="198"
        className="font-mono"
        fontSize="4"
        fill="#B69A68"
        letterSpacing="1"
        transform="rotate(90 526 198)"
      >
        120 CM
      </text>
      <text x="572" y="270" className="font-mono" fontSize="4" fill="#F3EFE7" opacity="0.4" textAnchor="end" letterSpacing="1">
        FIG. A
      </text>

      {/* products */}
      <text x="56" y="304" fontFamily="var(--font-serif)" fontSize="9" fill="#242323">
        New arrivals
      </text>
      <text x="602" y="302" className="font-mono" fontSize="4.2" fill="#6B635A" textAnchor="end" letterSpacing="1.2">
        VIEW ALL →
      </text>

      {[
        { x: 56, w: 166, label: "THE SHIRT", d: "M123 334 L135 329 L143 333 L151 329 L157 334 L150 343 L146 341 V372 H132 V341 L128 343 Z" },
        { x: 236, w: 166, label: "THE DRESS", d: "M309 332 H329 L333 340 L327 344 L331 372 H307 L311 344 L305 340 Z" },
        { x: 416, w: 168, label: "THE TROUSER", d: "M482 332 H518 L522 374 L512 374 L500 350 L488 374 L478 374 Z" },
      ].map((product) => (
        <g key={product.label}>
          <rect x={product.x} y="314" width={product.w} height="98" fill="#EFE8DC" stroke="#242323" strokeOpacity="0.1" />
          <path d={product.d} stroke="#681D2D" strokeWidth="0.8" fill="none" opacity="0.55" />
          <text x={product.x + 10} y="398" className="font-mono" fontSize="4.2" fill="#242323" opacity="0.65" letterSpacing="1">
            {product.label}
          </text>
          <text x={product.x + product.w - 10} y="398" className="font-mono" fontSize="4.2" fill="#6B635A" textAnchor="end" letterSpacing="0.8">
            $ 00
          </text>
          <text x={product.x + 10} y="406" className="font-mono" fontSize="3.6" fill="#6B635A" opacity="0.7" letterSpacing="0.8">
            SAMPLE ITEM
          </text>
        </g>
      ))}

      {/* registration marks */}
      <g stroke="#681D2D" strokeWidth="0.6" opacity="0.35">
        <path d="M38 40V26h14M588 26h14v14M38 420v14h14M588 434h14v-14" />
      </g>
    </svg>
  );
}

function InterviewSchematic() {
  return (
    <svg
      viewBox="0 0 640 460"
      role="img"
      aria-label="Concept wireframe for the AI Interview Assistant, showing a mock interview chat, topic filters and a feedback module."
      className="h-full w-full"
    >
      <defs>
        <pattern id="interview-grid" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0H0V16" fill="none" stroke="#242323" strokeWidth="0.35" opacity="0.09" />
        </pattern>
      </defs>
      <rect width="640" height="460" fill="#E9E2D5" />
      <rect width="640" height="460" fill="url(#interview-grid)" />

      <g className="font-mono" fill="#6B635A" fontSize="5.2" letterSpacing="1.4">
        <text x="38" y="16">INTERVIEW FLOW / WIREFRAME</text>
        <text x="602" y="16" textAnchor="end">PLANNED SYSTEM</text>
        <text x="38" y="450">FIG. 04.2 — PRACTICE ROOM</text>
        <text x="602" y="450" textAnchor="end">NOT A SCREENSHOT</text>
      </g>
      <g stroke="#B69A68" strokeWidth="0.5">
        <line x1="38" y1="20" x2="602" y2="20" opacity="0.5" />
        <line x1="38" y1="16" x2="38" y2="24" />
        <line x1="602" y1="16" x2="602" y2="24" />
      </g>

      <rect x="38" y="26" width="564" height="408" fill="#F3EFE7" stroke="#242323" strokeOpacity="0.28" />

      {/* sidebar */}
      <rect x="38" y="26" width="132" height="408" fill="#2B0A12" />
      <text x="58" y="68" fontFamily="var(--font-serif)" fontSize="16" fill="#F3EFE7" letterSpacing="1">
        AIA
      </text>
      <text x="58" y="80" className="font-mono" fontSize="4" fill="#B69A68" letterSpacing="1.4">
        INTERVIEW LAB
      </text>
      <line x1="58" y1="92" x2="150" y2="92" stroke="#F3EFE7" strokeOpacity="0.14" />

      <rect x="58" y="110" width="2" height="12" fill="#B69A68" />
      <text x="68" y="119" className="font-mono" fontSize="4.4" fill="#F3EFE7" opacity="0.85" letterSpacing="1.2">
        SESSIONS
      </text>
      <g className="font-mono" fontSize="4.4" fill="#F3EFE7" opacity="0.4" letterSpacing="1.2">
        <text x="68" y="143">ROLES</text>
        <text x="68" y="165">FEEDBACK</text>
        <text x="68" y="187">LIBRARY</text>
        <text x="68" y="209">SETTINGS</text>
      </g>
      <g stroke="#F3EFE7" strokeWidth="0.5" opacity="0.18">
        <rect x="55" y="135" width="5" height="5" />
        <rect x="55" y="157" width="5" height="5" />
        <rect x="55" y="179" width="5" height="5" />
        <rect x="55" y="201" width="5" height="5" />
      </g>

      <circle cx="62" cy="392" r="9" stroke="#B69A68" strokeWidth="0.7" fill="none" />
      <text x="58" y="395" className="font-mono" fontSize="4" fill="#B69A68">
        S
      </text>
      <text x="78" y="391" className="font-mono" fontSize="4.2" fill="#F3EFE7" opacity="0.7" letterSpacing="0.8">
        STUDENT
      </text>
      <text x="78" y="399" className="font-mono" fontSize="3.8" fill="#F3EFE7" opacity="0.35" letterSpacing="0.8">
        FREE PLAN
      </text>
      <text x="58" y="422" className="font-mono" fontSize="3.6" fill="#B69A68" opacity="0.6" letterSpacing="1.2">
        v0.1 / STUDY
      </text>

      {/* main header */}
      <text x="190" y="53" fontFamily="var(--font-serif)" fontSize="13" fill="#242323">
        Mock interview
      </text>
      <text x="190" y="64" className="font-mono" fontSize="4.2" fill="#6B635A" letterSpacing="1">
        FRONTEND DEVELOPER — PRACTICE ROOM
      </text>
      <circle cx="522" cy="48" r="2" fill="#B69A68" />
      <text x="584" y="50" className="font-mono" fontSize="4.2" fill="#6B635A" textAnchor="end" letterSpacing="1.1">
        SESSION 04 / DRAFT
      </text>
      <line x1="170" y1="74" x2="602" y2="74" stroke="#242323" strokeOpacity="0.12" />

      {/* topic chips */}
      {[
        { x: 190, w: 60, label: "BEHAVIOURAL" },
        { x: 256, w: 52, label: "TECHNICAL" },
        { x: 314, w: 58, label: "ROLE-BASED" },
      ].map((chip) => (
        <g key={chip.label}>
          <rect x={chip.x} y="84" width={chip.w} height="14" fill="#EFE8DC" stroke="#242323" strokeOpacity="0.15" />
          <text x={chip.x + chip.w / 2} y="93" className="font-mono" fontSize="3.6" fill="#6B635A" textAnchor="middle" letterSpacing="0.8">
            {chip.label}
          </text>
        </g>
      ))}
      <text x="584" y="93" className="font-mono" fontSize="3.8" fill="#B69A68" textAnchor="end" letterSpacing="1">
        03 TOPICS
      </text>

      {/* AI message */}
      <rect x="190" y="112" width="18" height="18" fill="#4A101C" />
      <text x="199" y="124" className="font-mono" fontSize="4" fill="#F3EFE7" textAnchor="middle">
        AI
      </text>
      <rect x="214" y="112" width="246" height="52" fill="#EFE8DC" stroke="#242323" strokeOpacity="0.12" />
      <g fill="#242323" opacity="0.32">
        <rect x="226" y="124" width="168" height="2" />
        <rect x="226" y="132" width="206" height="2" />
        <rect x="226" y="140" width="142" height="2" />
      </g>
      <text x="226" y="156" className="font-mono" fontSize="3.6" fill="#6B635A" letterSpacing="0.8">
        QUESTION 01 / 12
      </text>

      {/* user response */}
      <rect x="382" y="178" width="202" height="40" fill="#4A101C" />
      <g fill="#F3EFE7" opacity="0.32">
        <rect x="394" y="190" width="150" height="2" />
        <rect x="394" y="198" width="168" height="2" />
        <rect x="394" y="206" width="104" height="2" />
      </g>
      <text x="574" y="226" className="font-mono" fontSize="3.4" fill="#6B635A" textAnchor="end" letterSpacing="0.8">
        STUDENT / RESPONSE
      </text>

      {/* feedback */}
      <rect x="190" y="244" width="394" height="76" fill="#F3EFE7" stroke="#242323" strokeOpacity="0.14" />
      <rect x="190" y="244" width="3" height="76" fill="#B69A68" />
      <text x="204" y="258" className="font-mono" fontSize="4.2" fill="#B69A68" letterSpacing="1.3">
        FEEDBACK / MODULE DRAFT
      </text>
      <g fill="#242323" opacity="0.28">
        <rect x="204" y="266" width="236" height="1.8" />
        <rect x="204" y="273" width="198" height="1.8" />
      </g>
      <g className="font-mono" fontSize="3.4" fill="#6B635A" letterSpacing="0.7">
        <text x="204" y="294">CLARITY</text>
        <text x="294" y="294">STRUCTURE</text>
        <text x="394" y="294">CONFIDENCE</text>
      </g>
      {[204, 294, 394].map((x, index) => (
        <g key={x}>
          <rect x={x} y="300" width="70" height="4" fill="#E2DACB" />
          <rect x={x} y="300" width={index === 0 ? 48 : index === 1 ? 54 : 38} height="4" fill="#B69A68" opacity="0.85" />
        </g>
      ))}

      {/* pending module */}
      <rect x="446" y="330" width="138" height="38" fill="none" stroke="#B69A68" strokeWidth="0.6" strokeDasharray="3 3" opacity="0.75" />
      <text x="456" y="345" className="font-mono" fontSize="3.6" fill="#B69A68" letterSpacing="0.9">
        FOLLOW-UP ENGINE
      </text>
      <text x="456" y="355" className="font-mono" fontSize="3.4" fill="#6B635A" letterSpacing="0.8">
        TO BE DESIGNED
      </text>

      <rect x="190" y="330" width="240" height="34" fill="#EFE8DC" stroke="#242323" strokeOpacity="0.12" />
      <text x="202" y="350" className="font-mono" fontSize="3.8" fill="#6B635A" letterSpacing="0.8">
        NEXT QUESTION GENERATED FROM ROLE
      </text>

      {/* input */}
      <rect x="190" y="384" width="394" height="32" fill="#F3EFE7" stroke="#242323" strokeOpacity="0.18" />
      <text x="204" y="403" className="font-mono" fontSize="4.2" fill="#6B635A" opacity="0.7" letterSpacing="1">
        TYPE YOUR RESPONSE...
      </text>
      <rect x="548" y="390" width="30" height="20" fill="#4A101C" />
      <path d="M557 400h12M564 395l5 5-5 5" stroke="#F3EFE7" strokeWidth="0.8" fill="none" opacity="0.8" />

      <g stroke="#681D2D" strokeWidth="0.6" opacity="0.3">
        <path d="M170 40V26h14M588 26h14v14M170 420v14h14M588 434h14v-14" />
      </g>
    </svg>
  );
}

function HealthTrackSchematic() {
  return (
    <svg
      viewBox="0 0 640 460"
      role="img"
      aria-label="Concept dashboard for HealthTrack, showing hydration, activity, sleep cards and a weekly activity chart with sample data."
      className="h-full w-full"
    >
      <defs>
        <pattern id="health-grid" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0H0V16" fill="none" stroke="#242323" strokeWidth="0.35" opacity="0.09" />
        </pattern>
      </defs>
      <rect width="640" height="460" fill="#E9E2D5" />
      <rect width="640" height="460" fill="url(#health-grid)" />

      <g className="font-mono" fill="#6B635A" fontSize="5.2" letterSpacing="1.4">
        <text x="38" y="16">WELLNESS DASHBOARD / CONCEPT</text>
        <text x="602" y="16" textAnchor="end">SAMPLE DATA</text>
        <text x="38" y="450">FIG. 04.3 — DAILY OVERVIEW</text>
        <text x="602" y="450" textAnchor="end">NOT A SCREENSHOT</text>
      </g>
      <g stroke="#B69A68" strokeWidth="0.5">
        <line x1="38" y1="20" x2="602" y2="20" opacity="0.5" />
        <line x1="38" y1="16" x2="38" y2="24" />
        <line x1="602" y1="16" x2="602" y2="24" />
      </g>

      <rect x="38" y="26" width="564" height="408" fill="#F3EFE7" stroke="#242323" strokeOpacity="0.28" />

      {/* sidebar */}
      <rect x="38" y="26" width="116" height="408" fill="#4A101C" />
      <text x="58" y="66" fontFamily="var(--font-serif)" fontSize="15" fill="#F3EFE7" letterSpacing="0.5">
        HT
      </text>
      <text x="58" y="78" className="font-mono" fontSize="4" fill="#B69A68" letterSpacing="1.3">
        HEALTHTRACK
      </text>
      <line x1="58" y1="90" x2="134" y2="90" stroke="#F3EFE7" strokeOpacity="0.16" />

      <rect x="58" y="108" width="76" height="14" fill="#F3EFE7" fillOpacity="0.08" />
      <rect x="58" y="108" width="2" height="14" fill="#B69A68" />
      <text x="66" y="117.5" className="font-mono" fontSize="4" fill="#F3EFE7" opacity="0.9" letterSpacing="1">
        OVERVIEW
      </text>
      <g className="font-mono" fontSize="4" fill="#F3EFE7" opacity="0.4" letterSpacing="1">
        <text x="66" y="141">HYDRATION</text>
        <text x="66" y="163">ACTIVITY</text>
        <text x="66" y="185">SLEEP</text>
        <text x="66" y="207">ROUTINES</text>
      </g>
      <g stroke="#F3EFE7" strokeWidth="0.5" opacity="0.15">
        <rect x="57" y="155" width="4" height="4" />
        <rect x="57" y="177" width="4" height="4" />
        <rect x="57" y="199" width="4" height="4" />
      </g>

      <text x="58" y="384" className="font-mono" fontSize="3.6" fill="#B69A68" opacity="0.7" letterSpacing="1">
        DAILY CHECK-IN
      </text>
      <text x="58" y="400" fontFamily="var(--font-serif)" fontSize="11" fill="#F3EFE7" opacity="0.85">
        03 / 05
      </text>
      <path d="M58 410h76" stroke="#B69A68" strokeWidth="0.6" opacity="0.4" />
      <path d="M58 410h46" stroke="#B69A68" strokeWidth="0.8" />

      {/* main header */}
      <text x="174" y="53" fontFamily="var(--font-serif)" fontSize="13" fill="#242323">
        Today&apos;s overview
      </text>
      <text x="584" y="50" className="font-mono" fontSize="4.2" fill="#6B635A" textAnchor="end" letterSpacing="1">
        DEMO DATA / NOT LIVE
      </text>
      <line x1="154" y1="64" x2="602" y2="64" stroke="#242323" strokeOpacity="0.12" />

      {/* stat cards */}
      {[
        { x: 174, w: 128, label: "HYDRATION", value: "1.8 L", meta: "TARGET 2.5 L" },
        { x: 314, w: 128, label: "ACTIVITY", value: "42 MIN", meta: "TARGET 60 MIN" },
        { x: 454, w: 130, label: "SLEEP", value: "7.2 H", meta: "TARGET 8.0 H" },
      ].map((stat) => (
        <g key={stat.label}>
          <rect x={stat.x} y="78" width={stat.w} height="64" fill="#EFE8DC" stroke="#242323" strokeOpacity="0.12" />
          <text x={stat.x + 12} y="94" className="font-mono" fontSize="3.8" fill="#6B635A" letterSpacing="1.1">
            {stat.label}
          </text>
          <text x={stat.x + 12} y="116" fontFamily="var(--font-serif)" fontSize="15" fill="#4A101C">
            {stat.value}
          </text>
          <text x={stat.x + 12} y="130" className="font-mono" fontSize="3.4" fill="#6B635A" opacity="0.75" letterSpacing="0.8">
            {stat.meta}
          </text>
        </g>
      ))}

      {/* chart */}
      <rect x="174" y="154" width="276" height="158" fill="#F3EFE7" stroke="#242323" strokeOpacity="0.14" />
      <text x="188" y="170" className="font-mono" fontSize="4" fill="#6B635A" letterSpacing="1.1">
        WEEKLY ACTIVITY
      </text>
      <text x="436" y="172" className="font-mono" fontSize="4" fill="#B69A68" textAnchor="end" letterSpacing="1">
        +12% / SAMPLE
      </text>
      <g stroke="#242323" strokeWidth="0.4" opacity="0.1">
        <line x1="188" y1="196" x2="436" y2="196" />
        <line x1="188" y1="226" x2="436" y2="226" />
        <line x1="188" y1="256" x2="436" y2="256" />
        <line x1="188" y1="286" x2="436" y2="286" />
      </g>
      <path
        d="M194 272 L230 252 L266 262 L302 230 L338 242 L374 212 L410 222 L430 198"
        fill="none"
        stroke="#681D2D"
        strokeWidth="1.2"
      />
      <path
        d="M194 272 L230 252 L266 262 L302 230 L338 242 L374 212 L410 222 L430 198 L430 288 L194 288 Z"
        fill="#681D2D"
        opacity="0.05"
      />
      {[
        [194, 272],
        [230, 252],
        [266, 262],
        [302, 230],
        [338, 242],
        [374, 212],
        [410, 222],
        [430, 198],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.8" fill="#B69A68" />
      ))}
      <g className="font-mono" fontSize="3.2" fill="#6B635A" opacity="0.65" textAnchor="middle" letterSpacing="0.5">
        <text x="194" y="302">M</text>
        <text x="230" y="302">T</text>
        <text x="266" y="302">W</text>
        <text x="302" y="302">T</text>
        <text x="338" y="302">F</text>
        <text x="374" y="302">S</text>
        <text x="410" y="302">S</text>
      </g>

      {/* hydration ring */}
      <rect x="462" y="154" width="122" height="158" fill="#EFE8DC" stroke="#242323" strokeOpacity="0.12" />
      <text x="476" y="170" className="font-mono" fontSize="3.8" fill="#6B635A" letterSpacing="1">
        HYDRATION
      </text>
      <circle cx="523" cy="222" r="38" stroke="#E2DACB" strokeWidth="5" fill="none" />
      <circle
        cx="523"
        cy="222"
        r="38"
        stroke="#B69A68"
        strokeWidth="5"
        fill="none"
        strokeDasharray="162 77"
        transform="rotate(-90 523 222)"
      />
      <text x="523" y="222" textAnchor="middle" fontFamily="var(--font-serif)" fontSize="15" fill="#4A101C">
        68%
      </text>
      <text x="523" y="234" textAnchor="middle" className="font-mono" fontSize="3.4" fill="#6B635A" letterSpacing="0.8">
        OF DAILY GOAL
      </text>
      <text x="523" y="296" textAnchor="middle" className="font-mono" fontSize="3.2" fill="#6B635A" opacity="0.65" letterSpacing="0.8">
        SAMPLE VALUE
      </text>

      {/* routine */}
      <rect x="174" y="324" width="410" height="86" fill="#F3EFE7" stroke="#242323" strokeOpacity="0.14" />
      <text x="188" y="340" className="font-mono" fontSize="4" fill="#6B635A" letterSpacing="1.1">
        DAILY ROUTINE
      </text>
      <g className="font-mono" fontSize="3.8" fill="#6B635A" letterSpacing="0.7">
        <text x="188" y="358">WATER INTAKE</text>
        <text x="188" y="374">WALK / ACTIVITY</text>
        <text x="188" y="390">SLEEP WINDOW</text>
      </g>
      {[352, 368, 384].map((y, index) => (
        <g key={y}>
          <rect x="296" y={y} width="7" height="7" stroke="#B69A68" strokeWidth="0.7" fill={index < 2 ? "#B69A68" : "none"} />
          {index < 2 ? (
            <path d={`M298 ${y + 3.5}l2 2 3-4`} stroke="#F3EFE7" strokeWidth="0.7" fill="none" />
          ) : null}
          <line x1="312" y1={y + 4} x2="560" y2={y + 4} stroke="#242323" strokeOpacity="0.1" />
        </g>
      ))}
      <text x="572" y="340" textAnchor="end" className="font-mono" fontSize="3.4" fill="#B69A68" letterSpacing="0.8">
        CHECK-IN 02 / 03
      </text>

      <g stroke="#681D2D" strokeWidth="0.6" opacity="0.3">
        <path d="M154 40V26h14M588 26h14v14M154 420v14h14M588 434h14v-14" />
      </g>
    </svg>
  );
}

export default function ProjectArt({ project }: { project: Project }) {
  const planned = project.statusTone === "planned";

  return (
    <div className="relative">
      <div className="relative border border-charcoal/20 bg-paper p-2.5 sm:p-3.5">
        <CornerTicks className="text-wine/40" />

        <div className="flex items-center justify-between gap-4 pb-2 pt-0.5">
          <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-ash">
            Schematic / {project.number}
          </span>
          <span
            className={cx(
              "border px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.18em]",
              planned
                ? "border-dashed border-wine/45 text-wine"
                : "border-wine/25 text-wine/75",
            )}
          >
            {planned ? "Planned — not built" : "Student build"}
          </span>
        </div>

        <div className="mt-1 overflow-hidden border border-charcoal/10">
          <div className="aspect-[640/460] w-full">
            {project.art === "sinwar" ? <SinwarSchematic /> : null}
            {project.art === "interview" ? <InterviewSchematic /> : null}
            {project.art === "healthtrack" ? <HealthTrackSchematic /> : null}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2.5 font-mono text-[7px] uppercase tracking-[0.2em] text-ash">
          <span>Fig. 04.{project.number} — Concept</span>
          <span>Not a screenshot</span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute -right-4 top-12 hidden h-40 flex-col items-center justify-between sm:flex"
      >
        <span className="h-px w-3 bg-charcoal/25" />
        <span className="h-full w-px bg-charcoal/15" />
        <span className="h-px w-3 bg-charcoal/25" />
      </div>
    </div>
  );
}
