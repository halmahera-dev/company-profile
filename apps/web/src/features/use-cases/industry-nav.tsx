"use client";

import { Button } from "@halmahera/ui/components/button";
import { useEffect, useRef, useState } from "react";

import { useCases } from "./use-cases";

const industries = Object.values(useCases);

/* Jumps between the chapters and marks the one in the middle of the screen. */
export function IndustryNav() {
  const listRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState<string>(useCases.government.id);

  useEffect(function watchChapters() {
    const middleOfScreen = new IntersectionObserver(
      function markChapter(entries) {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) setCurrent(target.id);
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    industries.forEach(({ id }) => middleOfScreen.observe(document.getElementById(id)!));
    return function stopWatching() {
      middleOfScreen.disconnect();
    };
  }, []);

  /* On a phone the row is wider than the screen, so the current link moves into view. */
  useEffect(
    function centerCurrentLink() {
      const list = listRef.current!;
      const link = list.querySelector<HTMLElement>('[aria-current="true"]')!;
      list.scrollLeft = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
    },
    [current],
  );

  return (
    <div className="industry-nav home-column">
      <nav ref={listRef} aria-label="Industries">
        {industries.map(function renderLink({ id, industry }) {
          return (
            <Button
              key={id}
              variant="ghost"
              nativeButton={false}
              size="sm"
              render={<a href={`#${id}`} aria-current={id === current || undefined} />}
            >
              {industry}
            </Button>
          );
        })}
      </nav>
    </div>
  );
}
