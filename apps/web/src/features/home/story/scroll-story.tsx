import { Button } from "@halmahera/ui/components/button";
import { Fragment } from "react";

import { ThemedImage } from "@/components/themed-image";
import { bookingLink, thingLinks } from "@/features/home/links";

import { StoryPlayer } from "./story-player";
import { screensToStop, TRACK_SCREENS } from "./timeline";
import "./scroll-story.css";

const things = [
  { name: "Design", body: "We care about every detail, because people can feel it." },
  { name: "Software", body: "We build with top\u2011notch craft and optimize everything." },
  {
    name: "Business",
    body: "We point every screen at your north star metric.",
    note: "These numbers are an example.",
  },
  {
    name: "Intelligence",
    body: "We deliver frontier intelligence at a fraction of the cost.",
  },
];

const metrics = [
  { value: "9,200", label: "people visit" },
  { value: "1,150", label: "place a first order" },
  { value: "96%", label: "get it on time" },
];

/* The opening and the four things, as one scene that the reader scrolls through. */
export function ScrollStory() {
  return (
    <StoryPlayer
      aria-label="Opening, then the four things we focus on"
      className="story-track"
      style={{ "--track-screens": TRACK_SCREENS } as React.CSSProperties}
    >
      {thingLinks.map(function renderAnchor(link, index) {
        return (
          <span
            key={link.id}
            id={link.id}
            className="story-anchor"
            style={{ "--screens": screensToStop(index + 1).toFixed(3) } as React.CSSProperties}
          />
        );
      })}

      <div data-story="stage" className="story-stage">
        <canvas data-story="canvas" aria-hidden="true" className="story-canvas" />
        <OpeningCopy />

        <div data-story="window" className="story-layer story-window">
          <ThemedImage
            light="/home/freight-window-light.webp"
            dark="/home/freight-window.webp"
            fetchPriority="low"
            alt="A shipment from Jakarta to Rotterdam, shown as one line of stops"
          />
        </div>
        <div data-story="panel" className="story-layer story-panel">
          <ThemedImage
            light="/home/freight-panel-light.webp"
            dark="/home/freight-panel.webp"
            fetchPriority="low"
            alt="The truck reached the port, with a note that the container is a day early"
          />
        </div>
        <div data-story="engine" className="story-layer story-engine" />

        {metrics.map(function renderMetric(metric) {
          return (
            <div key={metric.label} data-story="tag" aria-hidden="true" className="story-tag">
              <b>{metric.value}</b>
              {metric.label}
            </div>
          );
        })}
        <div data-story="star-tag" aria-hidden="true" className="story-tag story-star-tag">
          <span className="text-brand-text">North star metric</span>
          <b>1,284</b>
          repeat orders a week
        </div>

        <h2 data-story="beat" className="story-beat story-headline home-headline">
          We focus on four things.
        </h2>
        {things.map(function renderThing(thing) {
          return (
            <div key={thing.name} data-story="beat" className="story-beat story-thing">
              <h3 className="home-headline">{thing.name}</h3>
              <p className="story-body">{thing.body}</p>
              {thing.note ? <p className="story-note">{thing.note}</p> : null}
            </div>
          );
        })}

        <nav data-story="stops" aria-label="Four things" className="story-stops">
          {thingLinks.map(function renderStop(link) {
            return (
              <a
                key={link.id}
                data-story="stop-link"
                href={`#${link.id}`}
                aria-label={link.label}
                className="story-stop"
              />
            );
          })}
        </nav>
      </div>
    </StoryPlayer>
  );
}

function OpeningCopy() {
  const headline = "We make software that feels good to use.";

  return (
    <div data-story="copy" className="story-copy">
      <h1 className="home-display">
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
        We craft every detail for{" "}
        <strong>
          <span className="whitespace-nowrap">
            <PersonIcon /> the people
          </span>{" "}
          who use it
        </strong>
        , make it{" "}
        <strong className="whitespace-nowrap">
          <BoltIcon /> fast
        </strong>
        , and point it at{" "}
        <strong>
          <span className="whitespace-nowrap">
            <StarIcon /> the one
          </span>{" "}
          number
        </strong>{" "}
        your business lives by.
      </p>
      <div className="mt-8 flex rise-in flex-wrap items-center gap-2">
        <Button size="lg" nativeButton={false} render={<a href={bookingLink} />}>
          Book a call
        </Button>
        <Button size="lg" variant="link" nativeButton={false} render={<a href="#work" />}>
          See use cases
        </Button>
      </div>
    </div>
  );
}

/* The icons are drawn in the same squares as the people on the horizon. */
function PixelIcon({ name, rows }: { name: string; rows: string[] }) {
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

function PersonIcon() {
  return (
    <PixelIcon
      name="person"
      rows={[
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
      ]}
    />
  );
}

function BoltIcon() {
  return (
    <PixelIcon
      name="bolt"
      rows={[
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
      ]}
    />
  );
}

function StarIcon() {
  return (
    <PixelIcon
      name="star"
      rows={[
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
      ]}
    />
  );
}
