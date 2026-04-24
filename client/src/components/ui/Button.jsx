import { memo } from "react";
import { cn } from "../../utils/cn";

const variants = {
  primary:
    "bg-primary-800 text-white hover:bg-primary-700 shadow-lg shadow-primary-900/25 hover:shadow-primary-900/40",
  secondary:
    "bg-stone-50 text-primary-900 border border-stone-300 hover:bg-stone-100 dark:bg-stone-900 dark:text-stone-100 dark:border-stone-700 dark:hover:bg-stone-800",
  accent:
    "bg-accent-500 text-white hover:bg-accent-600 shadow-lg shadow-accent-500/25",
  ghost:
    "text-primary-800 hover:bg-primary-50 dark:text-primary-300 dark:hover:bg-primary-900/20",
  outline:
    "border border-white/30 text-white hover:bg-white/10 backdrop-blur-sm",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export const Button = memo(function Button({ variant = "primary", size = "md", className, children, ...props }) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-medium",
        "transition-all duration-200 cursor-pointer",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
});
