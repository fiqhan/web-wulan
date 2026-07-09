"use client";

import { forwardRef } from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
};

const ButtonRipple = forwardRef<HTMLButtonElement, Props>(function ButtonRipple(
  { className = "", variant = "primary", children, ...props },
  ref,
) {
  const base =
    "relative overflow-hidden rounded-full px-5 py-2.5 text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/50";
  const v =
    variant === "primary"
      ? "bg-gold/20 text-sage-900 hover:bg-gold/30 dark:text-sage-50 border border-gold/25"
      : "bg-white/40 text-sage-900 hover:bg-white/60 dark:bg-white/10 dark:text-sage-50 border border-white/40";

  return (
    <button ref={ref} className={[base, v, className].join(" ")} {...props}>
      <span className="pointer-events-none absolute inset-0" aria-hidden="true">
        <span className="absolute -left-10 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-white/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </span>
      <span className="relative">{children}</span>
    </button>
  );
});

export default ButtonRipple;
