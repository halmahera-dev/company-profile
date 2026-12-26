"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";

import type { Locale } from "@/i18n/locales";

import type { EngineText } from "./software-engine";

import { playStory } from "./play-story";

export function StoryPlayer({
  locale,
  engineText,
  ...props
}: React.ComponentProps<"section"> & { locale: Locale; engineText: EngineText }) {
  const trackRef = useRef<HTMLElement>(null);

  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";

  useEffect(
    function playWhileMounted() {
      return playStory(trackRef.current!, { isLight, locale, engineText });
    },
    [isLight, locale, engineText],
  );

  return <section ref={trackRef} {...props} />;
}
