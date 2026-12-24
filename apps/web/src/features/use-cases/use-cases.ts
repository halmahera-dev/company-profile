/* Points and sizes are shares of the photo. Distances are shares of its height. */
export interface Photo {
  source: string;
  /* White where letters may stand. */
  letterMask: string;
  width: number;
  height: number;
  focus: { x: number; y: number };
  brightness: number;
  lettersStart: { x: number; y: number };
  lettersReach: { cardAtRest: number; chapterAtRest: number; full: number };
  /* No letters stand on a face. */
  face?: { x: number; y: number; radius: number };
  /* No letters stand to the right of this. */
  lettersEnd?: number;
}

export interface UseCase {
  id: string;
  industry: string;
  question: string;
  photo: Photo;
}

export const useCases = {
  government: {
    id: "government",
    industry: "Government",
    question: "When will someone fix this road?",
    photo: {
      source: "/use-cases/government.webp",
      letterMask: "/use-cases/government-letters.webp",
      width: 1600,
      height: 1200,
      focus: { x: 0.53, y: 0.6 },
      brightness: 0.95,
      lettersStart: { x: 0.41, y: 0.69 },
      lettersReach: { cardAtRest: 0.2, chapterAtRest: 0.1, full: 0.42 },
      face: { x: 0.512, y: 0.49, radius: 0.05 },
    },
  },
  hospitals: {
    id: "hospitals",
    industry: "Hospitals",
    question: "Why did our claim come back?",
    photo: {
      source: "/use-cases/hospitals.webp",
      letterMask: "/use-cases/hospitals-letters.webp",
      width: 1200,
      height: 1805,
      focus: { x: 0.52, y: 0.5 },
      brightness: 1.2,
      lettersStart: { x: 0.42, y: 1.04 },
      lettersReach: { cardAtRest: 0.38, chapterAtRest: 0.16, full: 0.62 },
      face: { x: 0.5, y: 0.5, radius: 0.215 },
      lettersEnd: 0.84,
    },
  },
  freight: {
    id: "freight",
    industry: "Freight",
    question: "Where is my\u00a0container?",
    photo: {
      source: "/use-cases/freight.webp",
      letterMask: "/use-cases/freight-letters.webp",
      width: 1200,
      height: 1800,
      focus: { x: 0.63, y: 0.57 },
      brightness: 1,
      lettersStart: { x: 0.86, y: 0.64 },
      lettersReach: { cardAtRest: 0.3, chapterAtRest: 0.12, full: 0.62 },
      lettersEnd: 0.88,
    },
  },
  distributors: {
    id: "distributors",
    industry: "Distributors",
    question: "Does this shop still owe us?",
    photo: {
      source: "/use-cases/distributors.webp",
      letterMask: "/use-cases/distributors-letters.webp",
      width: 1200,
      height: 1800,
      focus: { x: 0.45, y: 0.62 },
      brightness: 1.05,
      lettersStart: { x: 0.2, y: 0.95 },
      lettersReach: { cardAtRest: 0.36, chapterAtRest: 0.14, full: 0.62 },
      face: { x: 0.6, y: 0.56, radius: 0.19 },
    },
  },
  exporters: {
    id: "exporters",
    industry: "Exporters",
    question: "Which farms is this batch from?",
    photo: {
      source: "/use-cases/exporters.webp",
      letterMask: "/use-cases/exporters-letters.webp",
      width: 1200,
      height: 1800,
      focus: { x: 0.46, y: 0.62 },
      brightness: 0.74,
      lettersStart: { x: 1, y: 1.02 },
      lettersReach: { cardAtRest: 0.5, chapterAtRest: 0.3, full: 0.9 },
      face: { x: 0.3, y: 0.55, radius: 0.2 },
    },
  },
} satisfies Record<string, UseCase>;
