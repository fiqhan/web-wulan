import type { ReactNode } from "react";

export default function GlassCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={[
        "rounded-[22px] border border-white/30 bg-white/30 dark:bg-white/5",
        "shadow-[0_10px_30px_rgba(0,0,0,0.06)] backdrop-blur supports-[backdrop-filter]:bg-white/25",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}

