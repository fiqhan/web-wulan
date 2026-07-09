"use client";

import { motion } from "framer-motion";
import SectionContainer from "../../components/ui/SectionContainer";
import MotionReveal from "../../components/ui/MotionReveal";
import { Sparkles } from "lucide-react";

export default function ClosingSection() {
  return (
    <section id="closing" className="pt-12 pb-16">
      <SectionContainer>
        <div className="relative overflow-hidden rounded-[28px] border border-white/25 bg-white/10 p-6 sm:p-12 dark:bg-white/5">
          {/* Night sky */}
          <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_20%_10%,rgba(217,183,124,0.18),transparent_55%),radial-gradient(900px_circle_at_80%_30%,rgba(47,74,60,0.22),transparent_60%),linear-gradient(180deg,rgba(2,12,8,0.06),rgba(0,0,0,0))]" />

          {/* Stars */}
          {Array.from({ length: 18 }).map((_, i) => {
            const left = (i * 7) % 100;
            const top = (i * 13) % 70;
            const size = 2 + (i % 3);
            const delay = i * 0.15;
            return (
              <motion.span
                key={i}
                aria-hidden="true"
                className="absolute rounded-full bg-gold/70"
                style={{ left: `${left}%`, top: `${top}%`, width: size, height: size }}
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 2.6, repeat: Infinity, delay }}
              />
            );
          })}

          <div className="relative">
            <MotionReveal>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 bg-gold/10">
                  <Sparkles className="h-5 w-5 text-gold" />
                </span>
                <h2 className="font-playfair text-[clamp(22px,2.6vw,34px)] tracking-tight text-sage-800">
                  Penutup
                </h2>
              </div>
            </MotionReveal>

            <MotionReveal delayMs={120}>
              <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-muted">
                Semoga hari-harimu dipenuhi ketenangan, kebahagiaan, dan langkah-langkah yang membawamu ke tempat terbaik.
                Terima kasih telah menjadi bagian dari cerita yang pernah ada.
              </p>
            </MotionReveal>

            <MotionReveal delayMs={220}>
              <div className="mt-6 text-xs text-muted">
                Dengan hangat dan penuh penghormatan—hingga bertemu di kesempatan berikutnya.
              </div>
            </MotionReveal>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

