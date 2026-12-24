"use client";

import { useEffect, useRef } from "react";

import { playStory } from "./play-story";

export function StoryPlayer(props: React.ComponentProps<"section">) {
  const trackRef = useRef<HTMLElement>(null);

  useEffect(function playWhileMounted() {
    return playStory(trackRef.current!);
  }, []);

  return <section ref={trackRef} {...props} />;
}
