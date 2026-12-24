"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";

import { playStory } from "./play-story";

export function StoryPlayer(props: React.ComponentProps<"section">) {
  const trackRef = useRef<HTMLElement>(null);

  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";

  useEffect(
    function playWhileMounted() {
      return playStory(trackRef.current!, isLight);
    },
    [isLight],
  );

  return <section ref={trackRef} {...props} />;
}
