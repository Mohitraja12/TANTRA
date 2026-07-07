"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { chapters } from "@/data/chapters";
import { useJourneyStore } from "@/store/useJourneyStore";

gsap.registerPlugin(ScrollTrigger);

// Each chapter gets this many viewport-heights of scroll distance.
// Tune per-chapter later by giving chapters variable "weight" if some
// need more scroll room than others (e.g. the chakra corridor).
const VH_PER_CHAPTER = 1.4;

export default function JourneyScroll() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      onUpdate: (self) => {
        useJourneyStore.getState().setProgress(self.progress);
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ height: `${chapters.length * VH_PER_CHAPTER * 100}vh` }}
      className="relative"
    >
      {chapters.map((chapter) => (
        <section
          key={chapter.id}
          className="sticky top-0 flex h-screen flex-col items-center justify-center px-6 text-center"
          style={{ opacity: 0 }}
          data-chapter={chapter.id}
        >
          {/* Text content per chapter — visibility is controlled by
              ChapterOverlay based on store progress, not by scroll
              position directly, so it can crossfade smoothly. */}
        </section>
      ))}
    </div>
  );
}
