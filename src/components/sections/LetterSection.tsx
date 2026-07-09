"use client";

import { motion } from "framer-motion";
import SectionContainer from "../../components/ui/SectionContainer";
import GlassCard from "../../components/ui/GlassCard";
import MotionReveal from "../../components/ui/MotionReveal";
import useTyping from "../../lib/useTyping";

const LETTER_TEXT =
  "Kurnia Wulan Ramadhani,\n\nSemoga kamu selalu diberi ketenangan. Semoga harimu dipenuhi hal-hal baik yang hadir tanpa perlu diminta.\n\nTerima kasih telah bertahan dengan cara yang mungkin tidak selalu terlihat dari luar. Aku berharap kamu terus menemukan ruang untuk tumbuh dengan lembut—tanpa tekanan, tanpa rasa harus membuktikan apa pun.\n\nJika suatu hari terasa berat, silakan kembali pada napasmu. Pelan-pelan. Kamu tidak sendirian.\n\nDengan hormat dan harapan baik,\n— untukmu.";

export default function LetterSection() {
  const { typed, done } = useTyping({ text: LETTER_TEXT, speedMs: 14 });

  return (
    <section id="letter" className="pt-12">
      <SectionContainer>
        <MotionReveal>
          <GlassCard className="p-6 sm:p-10">
            <div className="flex flex-col gap-6">
              <div>
                <h2 className="font-playfair text-[clamp(22px,2.6vw,34px)] tracking-tight text-sage-800">
                  Surat digital
                </h2>
                <p className="mt-2 text-sm font-semibold text-muted">
                  Dibaca pelan-pelan, seperti memeluk suasana.
                </p>
              </div>

              <div className="rounded-[20px] border border-white/30 bg-white/20 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.03)]">
                <motion.pre
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="whitespace-pre-wrap break-words font-poppins text-sm leading-relaxed text-sage-800/95"
                >
                  {typed}
                  <motion.span
                    aria-hidden="true"
                    className="inline-block w-[10px]"
                    animate={{ opacity: done ? 0 : [0, 1] }}
                    transition={{
                      duration: 0.7,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    ▍
                  </motion.span>
                </motion.pre>
              </div>

              <div className="text-xs text-muted">
                Catatan ini ditulis dengan penghormatan pada ruang pribadi
                penerima.
              </div>
            </div>
          </GlassCard>
        </MotionReveal>
      </SectionContainer>
    </section>
  );
}
