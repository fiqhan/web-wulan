import { Sparkles } from "lucide-react";

export default function IconAccent({ className = "" }: { className?: string }) {
  return (
    <span
      className={[
        "inline-flex items-center justify-center rounded-full border border-gold/25 bg-gold/10 p-2 shadow-sm",
        className,
      ].join(" ")}
      aria-hidden="true"
    >
      <Sparkles className="h-4 w-4 text-gold" />
    </span>
  );
}
