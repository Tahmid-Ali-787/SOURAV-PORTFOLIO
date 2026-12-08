import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "light";
  className?: string;
  download?: boolean;
};

const variants = {
  solid:
    "border-burgundy bg-burgundy text-ivory hover:bg-transparent hover:text-burgundy",
  outline:
    "border-charcoal/25 bg-transparent text-charcoal hover:border-burgundy hover:text-wine",
  light:
    "border-ivory/30 bg-transparent text-ivory hover:border-ivory hover:bg-ivory hover:text-burgundy",
};

export default function ArrowLink({
  href,
  children,
  variant = "solid",
  className,
  download,
}: ArrowLinkProps) {
  return (
    <a
      href={href}
      download={download}
      className={cx(
        "group inline-flex items-center justify-center gap-4 border px-6 py-4 font-mono text-[10px] uppercase tracking-[0.22em] transition-colors duration-500",
        variants[variant],
        className,
      )}
    >
      <span>{children}</span>
      <ArrowUpRight
        aria-hidden="true"
        strokeWidth={1.5}
        className="h-3.5 w-3.5 transition-transform duration-500 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  );
}
