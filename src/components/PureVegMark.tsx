interface PureVegMarkProps {
  label?: string;
  size?: "sm" | "md";
}

export function PureVegMark({ label = "Pure Veg", size = "sm" }: PureVegMarkProps) {
  const boxSize = size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";
  const dotSize = size === "md" ? "h-2 w-2" : "h-1.5 w-1.5";

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#15803D]">
      <span
        aria-hidden="true"
        className={`inline-flex ${boxSize} items-center justify-center rounded-[3px] border-[1.5px] border-[#15803D] bg-white`}
      >
        <span className={`${dotSize} rounded-full bg-[#15803D]`} />
      </span>
      {label ? <span>{label}</span> : <span className="sr-only">Vegetarian</span>}
    </span>
  );
}
