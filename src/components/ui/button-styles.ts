// Shared button styles — used by <CTAButton> (links) and native <button>s
// so every button on the site has the same shape, sizes, colors and states.
export const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 disabled:pointer-events-none disabled:opacity-60";

export const buttonVariants = {
  primary: "bg-accent text-accent-foreground shadow-sm hover:bg-accent-hover",
  secondary: "border border-border bg-surface text-foreground hover:bg-surface-hover",
  ghost: "text-foreground hover:text-accent",
} as const;

// h-11 / h-12 keep every button at or above the 44px tap-target minimum.
export const buttonSizes = {
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
} as const;
