import type { ReactNode } from "react";

export function Heading({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={[
        "font-playfair text-[clamp(22px,2.6vw,34px)] tracking-tight",
        className,
      ].join(" ")}
    >
      {children}
    </h2>
  );
}

export function Subheading({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={[
        "font-poppins text-base leading-relaxed text-sage-800 dark:text-sage-100",
        className,
      ].join(" ")}
    >
      {children}
    </p>
  );
}
