import type { Localized } from "@/i18n/locales";

import { en } from "./en";
import { id } from "./id";

export const siteContent: Localized<typeof en> = { en, id };
