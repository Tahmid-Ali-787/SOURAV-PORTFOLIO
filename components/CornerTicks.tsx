type CornerTicksProps = {
  className?: string;
  size?: string;
};

export default function CornerTicks({
  className = "",
  size = "h-3 w-3",
}: CornerTicksProps) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    >
      <span
        className={`absolute left-0 top-0 ${size} border-l border-t border-current`}
      />
      <span
        className={`absolute right-0 top-0 ${size} border-r border-t border-current`}
      />
      <span
        className={`absolute bottom-0 left-0 ${size} border-b border-l border-current`}
      />
      <span
        className={`absolute bottom-0 right-0 ${size} border-b border-r border-current`}
      />
    </span>
  );
}
