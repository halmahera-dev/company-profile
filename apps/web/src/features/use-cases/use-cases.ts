import type { IconSvgElement } from "@hugeicons/react";

import {
  BankIcon,
  CargoShipIcon,
  CoffeeBeansIcon,
  Hospital01Icon,
  Store01Icon,
} from "@hugeicons/core-free-icons";

/** Points and sizes are shares of the photo. Distances are shares of its height. */
export interface Photo {
  source: string;
  /** White where letters may stand. */
  letterMask: string;
  width: number;
  height: number;
  focus: { x: number; y: number };
  brightness: number;
  lettersStart: { x: number; y: number };
  lettersReach: { atRest: number; full: number };
  /** No letters stand on a face. */
  face?: { x: number; y: number; radius: number };
  /** No letters stand to the right of this. */
  lettersEnd?: number;
}

export type UseCaseId = "government" | "hospitals" | "freight" | "distributors" | "exporters";

export interface UseCase {
  id: UseCaseId;
  industry: string;
  icon: IconSvgElement;
  question: string;
  summary: string;
  /** Where the small photo in the list is cropped, as a share of its height. */
  thumbnailY: number;
  photo: Photo;
}

export const useCases: Record<UseCaseId, UseCase> = {
  government: {
    id: "government",
    industry: "Government",
    icon: BankIcon,
    question: "When will someone fix this road?",
    summary: "Handle a hundred reports about one broken road together.",
    thumbnailY: 0.7,
    photo: {
      source: "/use-cases/government.webp",
      letterMask: "/use-cases/government-letters.webp",
      width: 1600,
      height: 1200,
      focus: { x: 0.53, y: 0.6 },
      brightness: 0.95,
      lettersStart: { x: 0.41, y: 0.69 },
      lettersReach: { atRest: 0.1, full: 0.42 },
      face: { x: 0.512, y: 0.49, radius: 0.05 },
    },
  },
  hospitals: {
    id: "hospitals",
    industry: "Hospitals",
    icon: Hospital01Icon,
    question: "Why did our claim come back?",
    summary: "Stop sending claims with missing records.",
    thumbnailY: 0.54,
    photo: {
      source: "/use-cases/hospitals.webp",
      letterMask: "/use-cases/hospitals-letters.webp",
      width: 1200,
      height: 1805,
      focus: { x: 0.52, y: 0.5 },
      brightness: 1.2,
      lettersStart: { x: 0.42, y: 1.04 },
      lettersReach: { atRest: 0.16, full: 0.74 },
      face: { x: 0.5, y: 0.5, radius: 0.215 },
    },
  },
  freight: {
    id: "freight",
    industry: "Freight",
    icon: CargoShipIcon,
    question: "Where is my\u00a0container?",
    summary: "Let your customers track their container without calling you.",
    thumbnailY: 0.62,
    photo: {
      source: "/use-cases/freight.webp",
      letterMask: "/use-cases/freight-letters.webp",
      width: 1200,
      height: 1800,
      focus: { x: 0.63, y: 0.57 },
      brightness: 1,
      lettersStart: { x: 0.86, y: 0.64 },
      lettersReach: { atRest: 0.12, full: 0.62 },
      lettersEnd: 0.88,
    },
  },
  distributors: {
    id: "distributors",
    industry: "Distributors",
    icon: Store01Icon,
    question: "Does this shop still owe us?",
    summary: "Know who still owes you before you send more stock.",
    thumbnailY: 0.65,
    photo: {
      source: "/use-cases/distributors.webp",
      letterMask: "/use-cases/distributors-letters.webp",
      width: 1600,
      height: 1067,
      focus: { x: 0.62, y: 0.62 },
      brightness: 1.25,
      lettersStart: { x: 0.45, y: 0.8 },
      lettersReach: { atRest: 0.15, full: 0.72 },
    },
  },
  exporters: {
    id: "exporters",
    industry: "Exporters",
    icon: CoffeeBeansIcon,
    question: "Which farms is this batch from?",
    summary: "Show your buyer the farms behind each batch.",
    thumbnailY: 0.62,
    photo: {
      source: "/use-cases/exporters.webp",
      letterMask: "/use-cases/exporters-letters.webp",
      width: 1200,
      height: 1800,
      focus: { x: 0.46, y: 0.62 },
      brightness: 0.74,
      lettersStart: { x: 1, y: 1.02 },
      lettersReach: { atRest: 0.3, full: 0.9 },
      face: { x: 0.3, y: 0.55, radius: 0.2 },
    },
  },
};
