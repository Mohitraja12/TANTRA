"use client";

import { useEffect, useState } from "react";
import { useJourneyStore } from "@/store/useJourneyStore";

export default function ChapterOverlay() {
  const currentChapter = useJourneyStore((s) => s.currentChapter);
  const [displayed, setDisplayed] = useState(currentChapter);
  const [fade, setFade] = useState(1);

  useEffect(() => {
    if (currentChapter.id === displayed.id) return;
    // Simple crossfade: fade out, swap content, fade in.
    setFade(0);
    const timeout = setTimeout(() => {
      setDisplayed(currentChapter);
      setFade(1);
    }, 250);
    return () => clearTimeout(timeout);
  }, [currentChapter, displayed.id]);

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col items-center justify-end px-6 pb-20 text-center">
      <div
        style={{
          opacity: fade,
          transition: "opacity 0.25s ease",
          color: displayed.accentColor,
        }}
        className="max-w-2xl"
      >
        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-white/50">
          {displayed.principle}
        </p>
        <h2 className="mb-3 text-2xl font-light md:text-3xl">
          {displayed.line}
        </h2>
        <p className="text-sm text-white/70 md:text-base">
          {displayed.teaching}
        </p>
      </div>
    </div>
  );
}
