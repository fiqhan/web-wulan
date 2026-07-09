"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";

import SectionContainer from "../ui/SectionContainer";
import GlassCard from "../ui/GlassCard";
import MotionReveal from "../ui/MotionReveal";
import ButtonRipple from "../ui/ButtonRipple";
import { POSITIVE_QUOTES } from "../../data/quotes";
import { pickRandom } from "../../lib/random";

export default function InspirationSection() {
  const options = useMemo(() => POSITIVE_QUOTES, []);

  // Prevent hydration mismatch by avoiding random selection during initial render.
  // We'll set the quote after mount (client-side only).
  const [quote, setQuote] = useState<string>(options[0] ?? "");

  const pickNext = () => {
    setQuote(pickRandom(options));
  };

  return (
    <section id="inspiration" className="pt-12">
      <SectionContainer>
        <MotionReveal>
          <GlassCard className="p-6 sm:p-10">
            <div className="flex flex-col gap-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-playfair text-[clamp(22px,2.6vw,34px)] tracking-tight text-sage-800">
                    Inspirasi
                  </h2>
                  <p className="mt-2 text-sm font-semibold text-muted">
                    Satu kalimat lembut untuk hari ini.
                  </p>
                </div>

                <div className="hidden sm:block">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 bg-gold/10 text-gold">
                    ✨
                  </span>
                </div>
              </div>

              <div className="relative min-h-[84px]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={quote}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="text-[clamp(16px,1.8vw,20px)] leading-relaxed text-sage-800"
                  >
                    “{quote}”
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:justify-between">
                <div className="text-xs text-muted">
                  Kamu bisa memilih ulang kapan pun kamu merasa perlu.
                </div>

                <ButtonRipple onClick={pickNext}>Inspirasi Baru</ButtonRipple>
              </div>
            </div>
          </GlassCard>
        </MotionReveal>
      </SectionContainer>
    </section>
  );
}
