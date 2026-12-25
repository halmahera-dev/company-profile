import type { Localized } from "@/i18n/locales";

import type { UseCaseId } from "../use-cases";

import { en } from "./en";
import { enStories, type StoryText } from "./en-stories";
import { id } from "./id";
import { idStories } from "./id-stories";

export type UseCaseContent = typeof en;

export const useCaseContent: Localized<UseCaseContent> = { en, id };

export const storyContent: Localized<Record<UseCaseId, StoryText>> = {
  en: enStories,
  id: idStories,
};
