import { cn } from "@/lib/utils";

interface PizzaSliceProps {
  size?: number;
  className?: string;
}

/**
 * Minimal geometric pizza slice icon.
 * Uses `currentColor` for the body so it adapts to light/dark contexts.
 * Gold crust and pepperoni accents via CSS variables.
 */
export function PizzaSlice({ size = 24, className }: PizzaSliceProps) {
  return (
    <svg
      width={size}
      height={size * 1.17}
      viewBox="0 0 24 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      {/* Slice body */}
      <path
        d="M12 26L1.5 5C5 1.8 8.3 0 12 0s7 1.8 10.5 5L12 26Z"
        fill="currentColor"
      />
      {/* Crust arc */}
      <path
        d="M1.5 5C5 1.8 8.3 0 12 0s7 1.8 10.5 5"
        stroke="var(--color-gold, #C8A951)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Pepperoni */}
      <circle cx="9" cy="10" r="1.8" fill="var(--color-gold, #C8A951)" opacity="0.5" />
      <circle cx="15" cy="9" r="1.5" fill="var(--color-gold, #C8A951)" opacity="0.5" />
      <circle cx="11" cy="17" r="1.6" fill="var(--color-gold, #C8A951)" opacity="0.5" />
    </svg>
  );
}

/**
 * Full logo lockup: pizza slice icon + "VIVA LA PIZZA" text.
 * Used in Navbar and Footer.
 */
export function PizzaWordmark({
  iconSize = 22,
  className,
  textClassName,
}: {
  iconSize?: number;
  className?: string;
  textClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <PizzaSlice size={iconSize} className="text-red" />
      <span
        className={cn(
          "font-display font-bold text-xl md:text-2xl tracking-tight",
          textClassName
        )}
      >
        VIVA LA PIZZA
      </span>
    </span>
  );
}

/**
 * Decorative pizza divider — replaces diamond separators with a tiny pizza slice.
 */
export function PizzaDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-4", className)}>
      <span className="block w-16 h-px bg-current opacity-15" />
      <PizzaSlice size={12} className="text-red opacity-60" />
      <span className="block w-16 h-px bg-current opacity-15" />
    </div>
  );
}
