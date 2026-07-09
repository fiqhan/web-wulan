"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionContainer from "../../components/ui/SectionContainer";
import GlassCard from "../../components/ui/GlassCard";
import MotionReveal from "../../components/ui/MotionReveal";
import { GALLERY_ITEMS } from "../../data/gallery";

export default function MemoryGallerySection() {
  return (
    <section id="memory" className="pt-12">
      <SectionContainer>
        <MotionReveal>
          <GlassCard className="p-6 sm:p-10">
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="font-playfair text-[clamp(22px,2.6vw,34px)] tracking-tight text-sage-800">
                  Memory Gallery
                </h2>
                <p className="mt-2 text-sm font-semibold text-muted">
                  Ganti gambar sesuai memori yang ingin diingat.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {GALLERY_ITEMS.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="group relative overflow-hidden rounded-[20px] border border-white/30 bg-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.03)]"
                  >
                    {/*
                      Placeholder gambar: 
                      - File ada di folder /public dengan nama seperti "/memory-1.jpg".
                      - Jika belum ada, ganti src pada `src/data/gallery.ts`.
                    */}
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={600}
                      height={450}
                      className="h-[180px] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      unoptimized
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/30 via-black/0 to-transparent p-4">
                      <div className="text-sm font-semibold text-white/90">
                        {item.alt}
                      </div>
                    </div>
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
