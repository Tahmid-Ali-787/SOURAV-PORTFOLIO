import { marqueeItems } from "@/data/content";

function Group() {
  return (
    <div className="flex shrink-0 items-center">
      {marqueeItems.map((item) => (
        <span key={item} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-mono text-[9px] uppercase tracking-[0.3em] text-ivory/70 sm:px-8 sm:text-[10px]">
            {item}
          </span>
          <span
            className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold/70"
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-gold/20 bg-burgundy py-4"
    >
      <div className="marquee-track">
        <Group />
        <Group />
      </div>
    </div>
  );
}
