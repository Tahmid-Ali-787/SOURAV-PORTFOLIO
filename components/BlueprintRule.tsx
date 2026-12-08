import { cx } from "@/lib/cx";

type BlueprintRuleProps = {
  label: string;
  tone?: "light" | "dark";
  className?: string;
};

export default function BlueprintRule({
  label,
  tone = "light",
  className,
}: BlueprintRuleProps) {
  const dark = tone === "dark";

  return (
    <div
      aria-hidden="true"
      className={cx(
        "relative",
        dark ? "text-ivory/55" : "text-charcoal/65",
        className,
      )}
    >
      <div className="shell flex items-center gap-4 py-6">
        <span className="h-1.5 w-1.5 shrink-0 border border-current" />
        <span
          className="h-px flex-1"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to right, currentColor 0, currentColor 4px, transparent 4px, transparent 9px)",
          }}
        />
        <span className="font-mono text-[8px] uppercase tracking-[0.32em]">
          {label}
        </span>
        <span
          className="h-px flex-1"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to right, currentColor 0, currentColor 4px, transparent 4px, transparent 9px)",
          }}
        />
        <span className="flex h-3 w-3 shrink-0 items-center justify-center">
          <span className="absolute h-px w-3 bg-current" />
          <span className="absolute h-3 w-px bg-current" />
        </span>
      </div>
    </div>
  );
}
