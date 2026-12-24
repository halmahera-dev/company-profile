"use client";

import { Button } from "@halmahera/ui/components/button";
import Link from "next/link";
import { useEffect, useState } from "react";

import { pageLinks } from "@/features/home/links";
import { Mark } from "@/features/mark/mark";

/* The header leaves only while the reader scrolls down through the story, so it does not cover it. */
function useHiddenInStory() {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(function watchScrollDirection() {
    const story = document.querySelector(".story-track");
    if (!story) return;
    const headerBottom = 64;
    let lastY = window.scrollY;

    function updateHeader() {
      const distance = window.scrollY - lastY;
      const isInStory = story!.getBoundingClientRect().bottom > headerBottom;
      if (window.scrollY < 80 || !isInStory) setIsHidden(false);
      else if (Math.abs(distance) > 4) setIsHidden(distance > 0);
      else return;
      lastY = window.scrollY;
    }

    window.addEventListener("scroll", updateHeader, { passive: true });
    return function stopWatching() {
      window.removeEventListener("scroll", updateHeader);
    };
  }, []);

  return isHidden;
}

export function HomeHeader({ currentPage }: { currentPage?: string }) {
  const isHidden = useHiddenInStory();

  return (
    <header data-hidden={isHidden} className="home-header">
      <Link href="/#top" className="flex items-center gap-2 px-3 text-sm font-semibold">
        <Mark className="size-5" />
        Halmahera
      </Link>
      <nav aria-label="Main" className="hidden lg:flex">
        {pageLinks.map(function renderLink(link) {
          return (
            <Button
              key={link.href}
              variant="ghost"
              size="sm"
              nativeButton={false}
              render={
                <Link
                  href={link.href}
                  aria-current={link.href === currentPage ? "page" : undefined}
                />
              }
            >
              {link.label}
            </Button>
          );
        })}
      </nav>
      <Button variant="secondary" size="sm" nativeButton={false} render={<a href="#contact" />}>
        Book a call
      </Button>
    </header>
  );
}
