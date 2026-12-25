"use client";

import type { Route } from "next";

import { Button } from "@halmahera/ui/components/button";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";

import type { UseCaseContent } from "@/features/use-cases/content";

import { BlurInHeading } from "@/components/blur-in-heading";
import { LetterPhoto } from "@/features/use-cases/letter-photo";
import { SystemDiagram, SystemTitle } from "@/features/use-cases/system-diagrams";
import { type Photo, type UseCaseId, useCases } from "@/features/use-cases/use-cases";

import "./use-cases.css";

const industries = Object.values(useCases);

/** The photos are large, so a photo starts to load before the click ends. */
function preloadPhoto(photo: Photo) {
  new Image().src = photo.source;
}

/** Slides the pill from where it is on screen now, also when it is still moving. */
function slidePill(pill: HTMLElement, moveToNewTab: () => void) {
  const from = pill.getBoundingClientRect();
  for (const animation of pill.getAnimations()) animation.cancel();
  moveToNewTab();
  const to = pill.getBoundingClientRect();
  pill.animate(
    [
      { translate: `${from.left - to.left}px 0`, width: `${from.width}px` },
      { translate: "0 0", width: `${to.width}px` },
    ],
    { duration: 240, easing: getComputedStyle(pill).getPropertyValue("--ease-in-out") },
  );
}

function IndustryTabs({
  label,
  names,
  selected,
  onSelect,
}: {
  label: string;
  names: Record<UseCaseId, string>;
  selected: number;
  onSelect: (index: number, isAnimated: boolean) => void;
}) {
  const pillRef = useRef<HTMLSpanElement>(null);

  function selectTab(event: React.MouseEvent<HTMLElement>, index: number) {
    if (index === selected) return;
    const tab = event.currentTarget;
    const isKeyboard = event.detail === 0;
    const isStill = isKeyboard || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isStill) {
      onSelect(index, !isKeyboard);
    } else {
      slidePill(pillRef.current!, () => flushSync(() => onSelect(index, true)));
    }
    tab.scrollIntoView({
      block: "nearest",
      inline: "center",
      behavior: isStill ? "instant" : "smooth",
    });
  }

  return (
    <div role="group" aria-label={label} className="industry-tabs">
      <span
        ref={pillRef}
        aria-hidden
        className="industry-pill"
        style={{ "--column": selected + 1 } as React.CSSProperties}
      />
      {industries.map(function renderTab(useCase, index) {
        return (
          <Button
            key={useCase.id}
            variant="ghost"
            aria-pressed={index === selected}
            style={{ "--column": index + 1 } as React.CSSProperties}
            onPointerEnter={() => preloadPhoto(useCase.photo)}
            onClick={(event) => selectTab(event, index)}
          >
            <HugeiconsIcon icon={useCase.icon} data-icon="inline-start" aria-hidden />
            {names[useCase.id]}
          </Button>
        );
      })}
    </div>
  );
}

/** The old photo stays below the new one until the new one is fully visible. */
export function UseCases({
  useCasesLink,
  text,
  industryNames,
  diagrams,
}: {
  useCasesLink: Route;
  text: { title: string; readMore: string; industries: string };
  industryNames: Record<UseCaseId, string>;
  diagrams: UseCaseContent["diagrams"];
}) {
  const [view, setView] = useState<{ selected: number; previous?: number; isAnimated: boolean }>({
    selected: 0,
    isAnimated: false,
  });
  const selectedId = industries[view.selected].id;
  const { title } = diagrams[selectedId];
  const photos = [view.previous, view.selected].filter((index) => index !== undefined);

  function showSystem(index: number, isAnimated: boolean) {
    setView({ selected: index, previous: isAnimated ? view.selected : undefined, isAnimated });
  }

  function removeOldPhoto() {
    setView((current) => ({ ...current, previous: undefined }));
  }

  return (
    <section id="work" className="site-column grid gap-6 pt-20 pb-24 sm:gap-8 lg:py-32">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
        <BlurInHeading className="site-headline">{text.title}</BlurInHeading>
        <div className="-ml-3.5 sm:ml-0">
          <Button variant="link" nativeButton={false} render={<Link href={useCasesLink} />}>
            {text.readMore}
          </Button>
        </div>
      </div>
      <IndustryTabs
        label={text.industries}
        names={industryNames}
        selected={view.selected}
        onSelect={showSystem}
      />
      <div className="system dark" data-animated={view.isAnimated || undefined}>
        {photos.map(function renderPhoto(index) {
          const useCase = industries[index];
          return (
            <div
              key={useCase.id}
              className="system-photo"
              data-industry={useCase.id}
              data-entering={index === view.selected || undefined}
              onAnimationEnd={removeOldPhoto}
            >
              <LetterPhoto photo={useCase.photo} />
            </div>
          );
        })}
        <div className="system-shade" />
        <SystemTitle key={title} inControl={diagrams.inControl}>
          {title}
        </SystemTitle>
        <SystemDiagram id={selectedId} texts={diagrams} />
      </div>
    </section>
  );
}
