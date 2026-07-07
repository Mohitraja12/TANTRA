import { create } from "zustand";
import { chapters, getChapterAtProgress, type Chapter } from "@/data/chapters";

type JourneyState = {
  progress: number; // 0 to 1, driven by GSAP ScrollTrigger
  currentChapter: Chapter;
  setProgress: (progress: number) => void;
};

export const useJourneyStore = create<JourneyState>((set) => ({
  progress: 0,
  currentChapter: chapters[0],
  setProgress: (progress: number) =>
    set(() => ({
      progress,
      currentChapter: getChapterAtProgress(progress),
    })),
}));
