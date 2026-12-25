"use client";

import { buttonVariants } from "@halmahera/ui/components/button";
import Link from "next/link";
import { useEffect, useState } from "react";

import { languages } from "@/features/home/language";
import { MainMenu, PhoneMenu } from "@/features/home/main-menu";
import { Mark } from "@/features/mark/mark";

/** The header leaves only while the reader scrolls down through the story, so it does not cover it. */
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
  const otherLanguage = currentPage === languages.id.href ? languages.en : languages.id;

  return (
    <header data-hidden={isHidden} className="home-header">
      <Link href="/#top" className="flex items-center gap-2 px-3 text-sm font-semibold">
        <Mark className="size-5" />
        Halmahera
      </Link>
      <MainMenu currentPage={currentPage} />
      <div className="flex items-center gap-1 border-l pl-1 max-md:hidden">
        <Link
          href={otherLanguage.href}
          lang={otherLanguage.code}
          hrefLang={otherLanguage.code}
          aria-label={otherLanguage.switchLabel}
          className={buttonVariants({ variant: "ghost", size: "sm" })}
        >
          {otherLanguage.code.toUpperCase()}
        </Link>
      </div>
      <a
        href="#contact"
        className={buttonVariants({
          variant: "secondary",
          size: "sm",
          className: "max-md:ml-auto max-md:h-9.5 max-md:px-3.5",
        })}
      >
        Book a call
      </a>
      <PhoneMenu currentPage={currentPage} otherLanguage={otherLanguage} />
    </header>
  );
}
