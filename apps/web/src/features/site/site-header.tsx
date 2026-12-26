"use client";

import type { Route } from "next";

import { buttonVariants } from "@halmahera/ui/components/button";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Mark } from "@/features/mark/mark";

import type { LanguageLink, MenuItem } from "./menu";

import { MainMenu, PhoneMenu } from "./main-menu";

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

export function SiteHeader({
  homeLink,
  items,
  otherLanguage,
  contact,
  labels,
}: {
  homeLink: Route;
  items: MenuItem[];
  otherLanguage: LanguageLink;
  contact: { href: string; label: string };
  labels: { menu: string; mainMenu: string };
}) {
  const isHidden = useHiddenInStory();

  /** A link to the open page does not scroll by itself. */
  function scrollUpAtHome() {
    if (window.location.pathname === homeLink) window.scrollTo({ top: 0 });
  }

  return (
    <header data-hidden={isHidden} className="site-header">
      <Link
        href={homeLink}
        onNavigate={scrollUpAtHome}
        className="flex items-center gap-2 px-3 text-sm font-semibold"
      >
        <Mark className="size-5" />
        <span className="site-name">Halmahera</span>
      </Link>
      <MainMenu items={items} label={labels.mainMenu} />
      <div className="flex items-center gap-1 border-l pl-1 max-md:hidden">
        <Link
          href={otherLanguage.href}
          lang={otherLanguage.locale}
          hrefLang={otherLanguage.locale}
          aria-label={otherLanguage.switchLabel}
          className={buttonVariants({ variant: "ghost", size: "sm" })}
        >
          {otherLanguage.locale.toUpperCase()}
        </Link>
      </div>
      <a
        href={contact.href}
        className={buttonVariants({
          variant: "secondary",
          size: "sm",
          className: "max-md:ml-auto max-md:h-9.5 max-md:px-3.5",
        })}
      >
        {contact.label}
      </a>
      <PhoneMenu items={items} labels={labels} otherLanguage={otherLanguage} />
    </header>
  );
}
