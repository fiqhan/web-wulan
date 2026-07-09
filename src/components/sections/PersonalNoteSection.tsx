"use client";

import { useEffect, useMemo, useState } from "react";
import { Check } from "lucide-react";
import SectionContainer from "../ui/SectionContainer";
import GlassCard from "../ui/GlassCard";
import MotionReveal from "../ui/MotionReveal";
import useDebouncedValue from "../../lib/useDebouncedValue";
import { safeLocalStorageGet, safeLocalStorageSet } from "../../lib/storage";

const STORAGE_KEY = "kurnia_wulan_personal_note_v1";

export default function PersonalNoteSection() {
  const [note, setNote] = useState<string>("");
  const [savedAt, setSavedAt] = useState<number | null>(null);

  const debounced = useDebouncedValue(note, 450);

  useEffect(() => {
    const existing = safeLocalStorageGet(STORAGE_KEY);
    if (existing) {
      // Avoid setState synchronously inside effect
      window.requestAnimationFrame(() => setNote(existing));
    }
  }, []);

  useEffect(() => {
    // Auto-save (only runs in browser).
    if (debounced === undefined) return;
    safeLocalStorageSet(STORAGE_KEY, debounced);
    window.requestAnimationFrame(() => setSavedAt(Date.now()));
  }, [debounced]);

  const charCount = useMemo(() => note.length, [note]);
  const savedLabel = savedAt ? "tersimpan" : "";

  return (
    <section id="personal-note" className="pt-12">
      <SectionContainer>
        <MotionReveal>
          <GlassCard className="p-6 sm:p-10">
            <div className="flex flex-col gap-6">
              <div>
                <h2 className="font-playfair text-[clamp(22px,2.6vw,34px)] tracking-tight text-sage-800">
                  Catatan untuk dirimu
                </h2>
                <p className="mt-2 text-sm font-semibold text-muted">
                  Tulis pelan-pelan. Kami simpan otomatis.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-muted">
                  {savedAt ? (
                    <>
                      <Check className="h-4 w-4 text-gold" />
                      <span>{savedLabel}</span>
                    </>
                  ) : (
                    <span>menyiapkan ruang yang aman…</span>
                  )}
                </div>

                <div className="text-xs text-muted">{charCount} karakter</div>
              </div>

              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Tulis hal yang ingin kamu dengar dari dirimu sendiri…"
                className="min-h-[160px] w-full resize-none rounded-[20px] border border-white/35 bg-white/20 p-4 text-sm leading-relaxed text-sage-800 shadow-[0_10px_30px_rgba(0,0,0,0.03)] placeholder:text-sage-800/50 focus:outline-none focus:ring-2 focus:ring-gold/30"
              />

              <div className="text-xs text-muted">
                Catatanmu tersimpan di perangkatmu sendiri. Tidak ada yang
                melihat.
              </div>
            </div>
          </GlassCard>
        </MotionReveal>
      </SectionContainer>
    </section>
  );
}
