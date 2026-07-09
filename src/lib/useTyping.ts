"use client";

import { useEffect, useMemo, useState } from "react";

export default function useTyping({
  text,
  speedMs = 18,
}: {
  text: string;
  speedMs?: number;
}) {
  const normalizedText = useMemo(() => text ?? "", [text]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // reset typing when text changes (avoid setState directly in effect)
    // We schedule the reset on next animation frame.
    if (!normalizedText) return;

    const reset = window.requestAnimationFrame(() => setIndex(0));

    const timer = window.setInterval(() => {
      setIndex((prev) => {
        const next = Math.min(prev + 1, normalizedText.length);
        return next;
      });
    }, speedMs);

    return () => {
      window.cancelAnimationFrame(reset);
      if (timer) window.clearInterval(timer);
    };
  }, [normalizedText, speedMs]);

  const typed = normalizedText.slice(0, index);
  const done = index >= normalizedText.length;

  return { typed, done };
}
