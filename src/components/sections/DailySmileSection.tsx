"use client";

import { useMemo } from "react";
import SectionContainer from "../../components/ui/SectionContainer";
import GlassCard from "../../components/ui/GlassCard";
import MotionReveal from "../../components/ui/MotionReveal";
import { DAILY_SMILES } from "../../data/dailySmile";
import { dailyIndex } from "../../lib/date";

export default function DailySmileSection() {
  const message = useMemo(() => {
    const idx = dailyIndex(DAILY_SMILES.length, new Date());
    return DAILY_SMILES[idx];
  }, []);

  return (
    <section id="daily-smile" className="pt-12">
      <SectionContainer>
        <MotionReveal>
          <GlassCard className="p-6 sm:p-10">
            <div className="flex flex-col gap-4">
              <div>
                <h2 className="font-playfair text-[clamp(22px,2.6vw,34px)] tracking-tight text-sage-800">
                  Daily Smile
                </h2>
                <p className="mt-2 text-sm font-semibold text-muted">
                  Satu pesan penyemangat untuk hari ini.
                </p>
              </div>

              <p className="text-[clamp(16px,1.8vw,20px)] leading-relaxed text-sage-800">
                “{message}”
              </p>
            </div>
          </GlassCard>
        </MotionReveal>
      </SectionContainer>
    </section>
  );
}
