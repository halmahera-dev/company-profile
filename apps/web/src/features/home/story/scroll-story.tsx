import { Button } from "@halmahera/ui/components/button";
import { Fragment } from "react";

import { BookingButton } from "@/components/booking-button";
import { type Locale } from "@/i18n/locales";

import { homeContent } from "../content";
import { StoryPlayer } from "./story-player";
import { screensToStop, trackScreens } from "./timeline";
import "./scroll-story.css";

const thingIds = ["design", "software", "business", "intelligence"] as const;

const pixelIcons = {
  person: [
    "..###..",
    "..###..",
    "..###..",
    ".......",
    "#######",
    "#######",
    "#######",
    "#######",
    ".##.##.",
    ".##.##.",
    ".##.##.",
  ],
  bolt: [
    "...#####.",
    "...####..",
    "..####...",
    "..#######",
    ".#######.",
    ".######..",
    "....###..",
    "...###...",
    "...##....",
    "..##.....",
    "..#......",
  ],
  star: [
    ".....#.....",
    ".....#.....",
    "....###....",
    "....###....",
    "..#######..",
    "###########",
    "..#######..",
    "....###....",
    "....###....",
    ".....#.....",
    ".....#.....",
  ],
};

type PixelIconName = keyof typeof pixelIcons;

/** The opening and the four things, as one scene that the reader scrolls through. */
export function ScrollStory({ locale }: { locale: Locale }) {
  const { story } = homeContent[locale];

  return (
    <StoryPlayer
      locale={locale}
      engineText={story.engine}
      aria-label={story.label}
      className="story-track"
      style={{ "--track-screens": trackScreens } as React.CSSProperties}
    >
      {thingIds.map(function renderAnchor(id, index) {
        return (
          <span
            key={id}
            id={id}
            className="story-anchor"
            style={{ "--screens": screensToStop(index + 1).toFixed(3) } as React.CSSProperties}
          />
        );
      })}

      <div data-story="stage" className="story-stage">
        <canvas data-story="canvas" aria-hidden="true" className="story-canvas" />
        <OpeningCopy locale={locale} />

        <div data-story="window" className="story-layer story-window">
          <img
            data-story="window-image"
            src={story.windowPicture.source}
            fetchPriority="low"
            alt={story.windowPicture.alt}
          />
        </div>
        <div data-story="panel" className="story-layer story-panel">
          <img src={story.panelPicture.source} fetchPriority="low" alt={story.panelPicture.alt} />
        </div>
        <div data-story="engine" className="story-layer story-engine" />

        {story.metrics.map(function renderMetric(metric) {
          return (
            <div key={metric.label} data-story="tag" aria-hidden="true" className="story-tag">
              <b>{metric.value}</b>
              {metric.label}
            </div>
          );
        })}
        <div data-story="star-tag" aria-hidden="true" className="story-tag story-star-tag">
          <span className="text-brand-text">{story.starMetric.name}</span>
          <b>{story.starMetric.value}</b>
          {story.starMetric.label}
        </div>

        <h2 data-story="beat" className="story-beat story-headline site-headline">
          {story.title}
        </h2>
        {thingIds.map(function renderThing(id) {
          const thing = story.things[id];
          return (
            <div key={id} data-story="beat" className="story-beat story-thing">
              <h3 className="site-headline">{thing.name}</h3>
              <p className="story-body">{thing.body}</p>
              {thing.note ? <p className="story-note">{thing.note}</p> : null}
            </div>
          );
        })}

        <nav data-story="stops" aria-label={story.stopsLabel} className="story-stops">
          {thingIds.map(function renderStop(id) {
            return (
              <a
                key={id}
                data-story="stop-link"
                href={`#${id}`}
                aria-label={story.things[id].name}
                className="story-stop"
              />
            );
          })}
        </nav>
      </div>
    </StoryPlayer>
  );
}

function OpeningCopy({ locale }: { locale: Locale }) {
  const { headline, intro, seeUseCases } = homeContent[locale].opening;

  return (
    <div data-story="copy" className="story-copy">
      <h1 className="site-display">
        {headline.split(" ").map(function renderWord(word, index) {
          return (
            <Fragment key={word}>
              {index > 0 && " "}
              <span className="blur-in" style={{ "--word-index": index } as React.CSSProperties}>
                {word}
              </span>
            </Fragment>
          );
        })}
      </h1>
      <p className="story-intro rise-in">
        {intro.map(function renderPart({ icon, besideIcon, text }) {
          if (!icon) return text;
          return (
            <strong key={icon}>
              <span className="whitespace-nowrap">
                <PixelIcon name={icon} /> {besideIcon}
              </span>
              {text}
            </strong>
          );
        })}
      </p>
      <div className="mt-8 flex rise-in flex-wrap items-center gap-2">
        <BookingButton locale={locale} size="lg" />
        <Button size="lg" variant="link" nativeButton={false} render={<a href="#work" />}>
          {seeUseCases}
        </Button>
      </div>
    </div>
  );
}

/** The icons are drawn in the same squares as the people on the horizon. */
function PixelIcon({ name }: { name: PixelIconName }) {
  const rows = pixelIcons[name];
  const columns = rows[0].length;
  const squares = rows.flatMap(function toSquares(row, y) {
    return [...row].flatMap((cell, x) => (cell === "#" ? [`M${x} ${y}h1v1h-1z`] : []));
  });

  return (
    <svg
      width={columns * 2}
      height={rows.length * 2}
      viewBox={`0 0 ${columns} ${rows.length}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      data-icon={name}
      className="story-icon rise-in"
    >
      <path d={squares.join("")} fill="currentColor" />
    </svg>
  );
}
