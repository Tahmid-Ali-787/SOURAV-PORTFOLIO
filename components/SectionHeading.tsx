import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type SectionHeadingProps = {
  id?: string;
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
  titleClassName?: string;
};

export default function SectionHeading({
  id,
  index,
  label,
  title,
  intro,
  tone = "light",
  className,
  titleClassName,
}: SectionHeadingProps) {
  const dark = tone === "dark";

  return (
    <div className={cx("relative", className)}>
      <div className="flex items-center gap-4">
        <span
          className={cx("h-px w-10", dark ? "bg-gold/60" : "bg-gold")}
          aria-hidden="true"
        />
        <p
          className={cx(
            "font-mono text-[10px] uppercase tracking-[0.32em]",
            dark ? "text-gold" : "text-ash",
          )}
        >
          <span className={dark ? "text-ivory/80" : "text-wine"}>
            {index}
          </span>{" "}
          — {label}
        </p>
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
        <h2
          id={id}
          className={cx(
            "font-serif text-[clamp(2.5rem,5.4vw,4.9rem)] leading-[0.98] tracking-[-0.025em] text-balance lg:col-span-8",
            dark ? "text-ivory" : "text-charcoal",
            titleClassName,
          )}
        >
          {title}
        </h2>

        {intro ? (
          <div
            className={cx(
              "max-w-md lg:col-span-4 lg:border-l lg:pl-8",
              dark ? "border-ivory/15" : "border-charcoal/15",
            )}
          >
            <p
              className={cx(
                "text-sm leading-relaxed",
                dark ? "text-ivory/60" : "text-ash",
              )}
            >
              {intro}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
