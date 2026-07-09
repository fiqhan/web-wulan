"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionContainer from "../../components/ui/SectionContainer";
import MotionReveal from "../../components/ui/MotionReveal";
import IconAccent from "../../components/ui/IconAccent";

export default function HeroSection() {
  return (
    <SectionContainer>
      <div className="relative overflow-hidden rounded-[28px] border border-white/25 bg-white/20 p-6 sm:p-10 dark:bg-white/5">
        {/* Floating decorations */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -left-12 top-8 h-32 w-32 rounded-full bg-gold/10 blur-[2px]"
          animate={{
            y: [0, -12, 0],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-sage-800/10 blur-[2px]"
          animate={{
            y: [0, 14, 0],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-6">
            <MotionReveal>
              <div className="flex items-center gap-2">
                <IconAccent />
                <span className="text-sm font-semibold text-muted">
                  hadiah digital kecil yang hangat
                </span>
              </div>
            </MotionReveal>

            <MotionReveal>
              <h1 className="font-playfair text-[clamp(34px,4.2vw,56px)] leading-[1.05] tracking-tight text-sage-800">
                Halo, Kurnia Wulan Ramadhani 🌿
              </h1>
            </MotionReveal>

            <MotionReveal delayMs={120}>
              <p className="max-w-[40ch] text-base leading-relaxed text-muted">
                Terima kasih sudah memberi ruang pada dirimu untuk menerima
                sesuatu yang lembut. Di sini, kamu akan menemukan inspirasi
                kecil—pelan, sederhana, dan penuh penghormatan.
              </p>
            </MotionReveal>

            <MotionReveal delayMs={220}>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#inspiration"
                  className="inline-flex items-center justify-center rounded-full border border-gold/25 bg-gold/10 px-5 py-2.5 text-sm font-semibold text-sage-800 transition hover:bg-gold/15"
                >
                  Baca inspirasi
                </a>
                <a
                  href="#gratitude"
                  className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/30 px-5 py-2.5 text-sm font-semibold text-sage-800 transition hover:bg-white/45 dark:text-sage-50"
                >
                  Lihat hal-hal baik
                </a>
              </div>
            </MotionReveal>
          </div>

          <MotionReveal delayMs={160}>
            <div className="relative mx-auto h-[280px] w-full max-w-[420px]">
              {/* Simple illustration: reuse existing public assets */}
              <Image
                src="/data/images/wulan.jpg"
                alt="ilustrasi hangat"
                width={420}
                height={420}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-80 dark:opacity-60"
                priority
              />
              <motion.div
                aria-hidden="true"
                className="absolute left-10 top-10 h-10 w-10 rounded-full bg-gold/15"
                animate={{
                  y: [0, -8, 0],
                  scale: [1, 1.08, 1],
                }}
                transition={{
                  duration: 4.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                aria-hidden="true"
                className="absolute right-10 bottom-16 h-14 w-14 rounded-full bg-sage-800/10"
                animate={{
                  y: [0, 10, 0],
                  scale: [1, 0.96, 1],
                }}
                transition={{
                  duration: 5.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </MotionReveal>
        </div>
      </div>
    </SectionContainer>
  );
}
