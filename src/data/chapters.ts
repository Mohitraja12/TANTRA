// Sacred Tantra Yoga — Chapter data
// Each chapter = one stop in the cosmos-to-body scroll journey.
// `cameraPosition` / `cameraTarget` are placeholders — tune once real
// geometry/models are in the scene. `scrollStart` / `scrollEnd` are the
// normalized (0–1) scroll-progress range this chapter owns.

export type Chapter = {
  id: string;
  index: number;
  title: string;
  principle: string; // short name of the tantric concept
  line: string; // the poetic on-screen line
  teaching: string; // accessible paragraph
  scrollStart: number;
  scrollEnd: number;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  accentColor: string; // hex, used for lighting/particles/UI accent
};

export const chapters: Chapter[] = [
  {
    id: "void",
    index: 0,
    title: "The Void",
    principle: "Bindu &amp; Shunya",
    line: "Before the universe, there was one point. You are standing inside it.",
    teaching:
      "Before creation, there is Shunya — the pregnant void, not empty but undifferentiated potential. The bindu is the seed-point where formless consciousness first contracts into form.",
    scrollStart: 0.0,
    scrollEnd: 0.08,
    cameraPosition: [0, 0, 10],
    cameraTarget: [0, 0, 0],
    accentColor: "#f5d98a",
  },
  {
    id: "cosmos",
    index: 1,
    title: "The Cosmos Unfurls",
    principle: "Spanda — the primal vibration",
    line: "Creation is not a moment. It is a pulse.",
    teaching:
      "Tantra holds that the universe is not a static thing but a continuous throb — Shakti dancing outward from Shiva's stillness.",
    scrollStart: 0.08,
    scrollEnd: 0.2,
    cameraPosition: [0, 0, 6],
    cameraTarget: [0, 0, 0],
    accentColor: "#8a6ef5",
  },
  {
    id: "cosmic-eye",
    index: 2,
    title: "The Cosmic Eye",
    principle: "Shiva Netra — the witnessing eye",
    line: "Consciousness did not begin inside you. You began inside consciousness.",
    teaching:
      "The cosmos itself is aware. Matter does not produce consciousness — it arises within it. The eye opening is the universe becoming visible to itself.",
    scrollStart: 0.2,
    scrollEnd: 0.3,
    cameraPosition: [0, 0, 3],
    cameraTarget: [0, 0, 0],
    accentColor: "#6ea8f5",
  },
  {
    id: "threshold",
    index: 3,
    title: "Threshold — The Eye Becomes a Body",
    principle: "Ardhanarishvara — union of polarities",
    line: "Two halves. One being. Neither complete alone.",
    teaching:
      "The masculine principle without the feminine is inert; the feminine without the masculine is directionless. Balance is not sameness — it is two forces held in equipoise.",
    scrollStart: 0.3,
    scrollEnd: 0.38,
    cameraPosition: [0, 0.5, 4],
    cameraTarget: [0, 0.5, 0],
    accentColor: "#d4af37",
  },
  {
    id: "third-eye",
    index: 4,
    title: "Entering Through the Third Eye",
    principle: "Ajna Chakra",
    line: "Here, the two rivers become one point of seeing.",
    teaching:
      "Ajna is the seat of intuition, where the dual channels of ida and pingala dissolve into single-pointed awareness — the inner guru.",
    scrollStart: 0.38,
    scrollEnd: 0.46,
    cameraPosition: [0, 0.6, 1.2],
    cameraTarget: [0, 0.6, 0],
    accentColor: "#7b5ec9",
  },
  {
    id: "crown",
    index: 5,
    title: "The Crown — Sahasrara",
    principle: "Sahasrara Chakra",
    line: "The universe you left behind was inside you the whole time.",
    teaching:
      "The thousand-petaled lotus is where Shakti, having risen through every center, reunites with Shiva. This is the destination shown before the path is walked.",
    scrollStart: 0.46,
    scrollEnd: 0.53,
    cameraPosition: [0, 1.6, 0.8],
    cameraTarget: [0, 1.6, 0],
    accentColor: "#f0e6ff",
  },
  {
    id: "throat",
    index: 6,
    title: "Vishuddha — The Throat",
    principle: "Akasha (Ether)",
    line: "The first sound is still moving through you.",
    teaching:
      "Vishuddha governs truth and the authentic voice — the sound-current, Nada, that first vibrated creation into being.",
    scrollStart: 0.53,
    scrollEnd: 0.6,
    cameraPosition: [0, 1.0, 0.8],
    cameraTarget: [0, 1.0, 0],
    accentColor: "#8fd3f4",
  },
  {
    id: "heart",
    index: 7,
    title: "Anahata — The Heart",
    principle: "Vayu (Air) — the meeting point",
    line: "This is where above meets below.",
    teaching:
      "The heart is the midpoint between the three lower, matter-bound centers and the three upper, spirit-bound centers — the first place duality is reconciled.",
    scrollStart: 0.6,
    scrollEnd: 0.68,
    cameraPosition: [0, 0.4, 0.8],
    cameraTarget: [0, 0.4, 0],
    accentColor: "#5ec98a",
  },
  {
    id: "navel",
    index: 8,
    title: "Manipura — The Navel",
    principle: "Agni (Fire)",
    line: "You carry a sun inside you.",
    teaching:
      "Manipura is the inner sun — personal will and the transformation (digestion) of experience, not just food.",
    scrollStart: 0.68,
    scrollEnd: 0.75,
    cameraPosition: [0, -0.1, 0.8],
    cameraTarget: [0, -0.1, 0],
    accentColor: "#f5a15e",
  },
  {
    id: "sacral",
    index: 9,
    title: "Svadhishthana — The Sacral",
    principle: "Apas (Water)",
    line: "Creation flows before it is named.",
    teaching:
      "The generative center — creative and life-giving energy, held here with reverence rather than reduced to appetite.",
    scrollStart: 0.75,
    scrollEnd: 0.82,
    cameraPosition: [0, -0.5, 0.8],
    cameraTarget: [0, -0.5, 0],
    accentColor: "#4fa3d1",
  },
  {
    id: "root",
    index: 10,
    title: "Muladhara — The Root",
    principle: "Prithvi (Earth)",
    line: "Something ancient is coiled here, waiting.",
    teaching:
      "The root grounds the whole structure and holds Kundalini-Shakti coiled at rest — the origin point of every upward movement to come.",
    scrollStart: 0.82,
    scrollEnd: 0.9,
    cameraPosition: [0, -1.0, 0.8],
    cameraTarget: [0, -1.0, 0],
    accentColor: "#8a5a3c",
  },
  {
    id: "return",
    index: 11,
    title: "Balance Restored",
    principle: "Samarasya — equipoise",
    line: "Not escape from the world. Balance within it.",
    teaching:
      "The goal of tantra is not transcendence away from matter, but transcendence through it — both halves, fully present, in equilibrium.",
    scrollStart: 0.9,
    scrollEnd: 1.0,
    cameraPosition: [0, 0, 6],
    cameraTarget: [0, 0, 0],
    accentColor: "#f5d98a",
  },
];

export const getChapterAtProgress = (progress: number): Chapter => {
  return (
    chapters.find((c) => progress >= c.scrollStart && progress < c.scrollEnd) ??
    chapters[chapters.length - 1]
  );
};
