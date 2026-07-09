import HeroSection from "../src/components/sections/HeroSection";
import InspirationSection from "../src/components/sections/InspirationSection";
import GratitudeSection from "../src/components/sections/GratitudeSection";
import PersonalNoteSection from "../src/components/sections/PersonalNoteSection";
import DailySmileSection from "../src/components/sections/DailySmileSection";
import MemoryGallerySection from "../src/components/sections/MemoryGallerySection";
import LetterSection from "../src/components/sections/LetterSection";
import ClosingSection from "../src/components/sections/ClosingSection";
import DecorativeBackground from "../src/components/DecorativeBackground";
import ConfettiOnOpen from "../src/components/ConfettiOnOpen";

export default function Home() {
  return (
    <div className="relative w-full bg-base">
      {/* Full-page decorative layer + gentle confetti on first open */}
      <DecorativeBackground />
      <ConfettiOnOpen />
      {/* Smooth scroll anchor helper */}
      <a
        href="#inspiration"
        className="sr-only"
        aria-label="Skip to inspiration"
      >
        Skip
      </a>

      <HeroSection />
      <InspirationSection />
      <GratitudeSection />
      <PersonalNoteSection />
      <DailySmileSection />
      <MemoryGallerySection />

      {/* Letter & closing are the emotional core */}
      <LetterSection />
      <ClosingSection />

      {/* Optional sections can be added later:
          - <MusicSection />
      */}

      <footer className="pb-10 text-center">
        <div className="mx-auto max-w-5xl px-4 text-xs text-muted">
          Dibuat dengan hangat untuk Kurnia Wulan Ramadhani 🌿
        </div>
      </footer>
    </div>
  );
}
