"use client";

import { motion } from "framer-motion";

/**
 * Full-page decorative layer.
 * Kept pointer-events none and aria-hidden for accessibility.
 */
export default function DecorativeBackground() {
  const bokeh = Array.from({ length: 10 }).map((_, i) => {
    const left = (i * 11) % 100;
    const top = (i * 19) % 85;
    const size = 90 + (i % 4) * 45;
    const opacity = 0.08 + (i % 3) * 0.03;
    const duration = 10 + i * 1.2;

    return (
      <motion.div
        key={`bokeh-${i}`}
        aria-hidden="true"
        className="absolute rounded-full blur-2xl"
        style={{
          left: `${left}%`,
          top: `${top}%`,
          width: size,
          height: size,
          background:
            i % 4 === 0
              ? "radial-gradient(circle at 30% 30%, rgba(247,200,208,0.6), rgba(247,200,208,0))"
              : i % 4 === 1
                ? "radial-gradient(circle at 30% 30%, rgba(255,209,102,0.55), rgba(255,209,102,0))"
                : i % 4 === 2
                  ? "radial-gradient(circle at 30% 30%, rgba(184,228,201,0.55), rgba(184,228,201,0))"
                  : "radial-gradient(circle at 30% 30%, rgba(167,216,240,0.55), rgba(167,216,240,0))",
          opacity,
        }}
        animate={{
          y: [0, -18, 0],
          x: [0, i % 2 ? 10 : -10, 0],
          scale: [1, 1.06, 1],
        }}
        transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
      />
    );
  });

  const petals = Array.from({ length: 14 }).map((_, i) => {
    const left = (i * 7 + 13) % 100;
    const delay = i * 0.35;
    const duration = 10 + (i % 6) * 1.4;

    return (
      <motion.span
        key={`petal-${i}`}
        aria-hidden="true"
        className="absolute text-[16px]"
        style={{ left: `${left}%`, top: "-10px" }}
        initial={{ opacity: 0, y: -20, rotate: -20, scale: 0.85 }}
        animate={{
          opacity: [0, 0.75, 0],
          y: [0, 720],
          rotate: [0, 60, 10],
          scale: [0.85, 1.05, 0.9],
        }}
        transition={{
          duration,
          delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {i % 5 === 0 ? "🌸" : i % 5 === 1 ? "🌼" : i % 5 === 2 ? "🌿" : "💫"}
      </motion.span>
    );
  });

  const sparkles = Array.from({ length: 22 }).map((_, i) => {
    const left = (i * 13) % 100;
    const top = (i * 9) % 70;
    const size = 2 + (i % 3);
    const delay = i * 0.09;

    return (
      <motion.span
        key={`sparkle-${i}`}
        aria-hidden="true"
        className="absolute rounded-full bg-gold/80"
        style={{
          left: `${left}%`,
          top: `${top}%`,
          width: size,
          height: size,
          filter: "blur(0.2px)",
        }}
        animate={{
          opacity: [0.1, 0.9, 0.1],
          scale: [0.8, 1.35, 0.9],
        }}
        transition={{ duration: 2.8 + (i % 5) * 0.35, repeat: Infinity, delay }}
      />
    );
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* softly animated aurora / bokeh */}
      <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_20%_10%,rgba(247,200,208,0.18),transparent_55%),radial-gradient(900px_circle_at_80%_20%,rgba(167,216,240,0.14),transparent_55%),radial-gradient(1000px_circle_at_60%_85%,rgba(184,228,201,0.15),transparent_60%)]" />

      {bokeh}
      {sparkles}
      {/* petals (decorative) */}
      {petals}

      {/* subtle noise-like blur blobs */}
      <motion.div
        className="absolute -top-40 left-1/4 h-[380px] w-[380px] rounded-full bg-gradient-to-br from-fuchsia-200/20 via-amber-100/10 to-emerald-100/20 blur-3xl"
        animate={{ y: [0, 26, 0], x: [0, 10, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute -bottom-52 right-1/4 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-emerald-100/15 via-sky-200/10 to-pink-200/15 blur-3xl"
        animate={{ y: [0, -18, 0], x: [0, -10, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
