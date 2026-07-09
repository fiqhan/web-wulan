"use client";

import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";

/**
 * Confetti lightweight on first page load.
 * - Mounted once per page load
 * - No autoplay audio
 */
export default function ConfettiOnOpen() {
  const firedRef = useRef(false);

  useEffect(() => {
    if (firedRef.current) return;
    firedRef.current = true;

    // Fire a short, gentle burst.
    confetti({
      particleCount: 70,
      spread: 60,
      startVelocity: 25,
      scalar: 0.9,
      origin: { y: 0.85 },
      colors: ["#F7C8D0", "#FFD166", "#B8E4C9", "#A7D8F0", "#FFF6E5"],
      ticks: 450,
    });

    // A second tiny sprinkle for a softer feel.
    const t = window.setTimeout(() => {
      confetti({
        particleCount: 26,
        spread: 40,
        startVelocity: 18,
        scalar: 0.75,
        origin: { y: 0.9 },
        colors: ["#FFD166", "#F7C8D0", "#FFF6E5"],
        ticks: 320,
      });
    }, 250);

    return () => window.clearTimeout(t);
  }, []);

  return null;
}
