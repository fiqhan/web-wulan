"use client";

import { motion } from "framer-motion";
import SectionContainer from "../../components/ui/SectionContainer";
import GlassCard from "../../components/ui/GlassCard";
import MotionReveal from "../../components/ui/MotionReveal";
import { GRATITUDES } from "../../data/gratitudes";

export default function GratitudeSection() {
  return (
    <section id="gratitude" className="pt-12">
      <SectionContainer>
        <MotionReveal>
          <GlassCard className="p-6 sm:p-10">
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="font-playfair text-[clamp(22px,2.6vw,34px)] tracking-tight text-sage-800">
                  Rasa syukur yang bisa kamu hormati
                </h2>
                <p className="mt-2 text-sm font-semibold text-muted">
                  Sedikit hal baik, satu per satu.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {GRATITUDES.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="rounded-[20px] border border-white/30 bg-white/25 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.04)]"
                  >
                    <h3 className="font-semibold text-sage-800">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </GlassCard>
        </MotionReveal>
      </SectionContainer>
    </section>
  );
}
