import { cx } from "@/lib/cx";

type StampProps = {
  children: string;
  className?: string;
};

export default function Stamp({ children, className }: StampProps) {
  return (
    <span
      className={cx(
        "inline-flex -rotate-2 items-center gap-2 border border-current px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.24em]",
        className,
      )}
    >
      <span className="h-1 w-1 shrink-0 bg-current" aria-hidden="true" />
      {children}
    </span>
  );
}
