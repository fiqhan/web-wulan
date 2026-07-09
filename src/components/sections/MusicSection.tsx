"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function MusicSection() {
  const [enabled, setEnabled] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Music should NOT auto-play.
    const el = audioRef.current;
    if (!el) return;
    el.pause();
  }, []);

  const toggle = async () => {
    const el = audioRef.current;
    if (!el) return;

    try {
      if (enabled) {
        el.pause();
        setEnabled(false);
      } else {
        // Provide your own audio in /public, e.g. /music.mp3
        await el.play();
        setEnabled(true);
      }
    } catch {
      // ignore play restrictions
    }
  };

  return (
    <div className="flex items-center justify-center">
      <audio ref={audioRef} src="/music.mp3" loop />
      <button
        type="button"
        onClick={toggle}
        className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/30 px-5 py-2.5 text-sm font-semibold text-sage-800 shadow-[0_10px_30px_rgba(0,0,0,0.03)] transition hover:bg-white/45 dark:text-sage-50"
      >
        {enabled ? (
          <VolumeX className="h-4 w-4" />
        ) : (
          <Volume2 className="h-4 w-4" />
        )}
        Musik {enabled ? "Pause" : "Play"}
      </button>
    </div>
  );
}
