import type { Locale } from "@/i18n/locales";

import { formatNumber } from "@/i18n/numbers";

import {
  type Cloud,
  type Color,
  type Dot,
  type LayerName,
  type Placement,
  type View,
  choosePalette,
  dotCount,
  glowColors,
  horizonY,
  makeGalaxyCloud,
  makeGroundDot,
  makePersonCloud,
  makePictureCloud,
  mixColor,
  palette,
  rgb,
  sceneCenter,
  sceneHeight,
  sceneWidth,
} from "./dots";
import { drawLightGlow, drawLightGround } from "./light-art";
import { clamp, mix, random, restartRandom, smooth } from "./math";
import { createOpening } from "./opening";
import {
  climberSpot,
  drawClimber,
  groupSpots,
  makeSlopeCloud,
  paintSlope,
  personBlockPx,
  slopeHeight,
  starBlockPx,
  starHeight,
} from "./slope";
import {
  createEnginePoser,
  type EngineData,
  type EngineText,
  writeEngineText,
} from "./software-engine";
import { positionAt, restEdge } from "./timeline";

interface Layer {
  matrix: DOMMatrix;
  width: number;
  height: number;
}

/** What the dots gather into at each stop, and what they leave from. Only the engine differs: it opens in between. Until the pictures are read, their dots wait on the slope. */
interface Stop {
  arriving: Cloud;
  leaving: Cloud;
}

interface Machine {
  pose: (opened: number, time: number) => void;
  aspect: number;
}

/** Everything one frame derives from the story position. */
interface Moment {
  stopTime: number;
  fromStop: number;
  /** 0 at fromStop, 1 at the next stop. */
  change: number;
  /** The stop that shows now, with the change between stops eased. */
  current: number;
  drift: number;
  /** With reduced motion, a change is a fade through black. */
  dim: number;
}

const designStop = 1;
const softwareStop = 2;
const businessStop = 3;
const intelligenceStop = 4;

const panelAspect = 552 / 968;
const windowAspect = 9 / 16;

function loadImage(source: string) {
  const image = new Image();
  image.src = source;
  return image.decode().then(() => image);
}

/** How solid the real thing of a stop is. It appears just before its stop and is gone just after. */
function solidity(stop: number, current: number) {
  const distance = current - stop;
  return distance < 0 ? smooth((distance + 0.24) / 0.24) : 1 - smooth(distance / 0.2);
}

/** The empty edge beside the content on a desktop stage. Keep it the same as --site-margin in site.css. */
function desktopMargin(widthPx: number) {
  return Math.max(80, widthPx / 2 - 544);
}

/** Where a picture can sit: to the right of the text, up to the edge of the content. */
function pictureSpace(widthPx: number) {
  if (widthPx <= 1000) return { left: widthPx * 0.385, right: widthPx * 0.955 };
  const margin = desktopMargin(widthPx);
  const textWidth = 270;
  const gap = 40;
  return { left: margin + textWidth + gap, right: widthPx - margin };
}

/** Plays the scroll story inside a track. Returns a function that stops it. */
export function playStory(
  track: HTMLElement,
  { isLight, locale, engineText }: { isLight: boolean; locale: Locale; engineText: EngineText },
) {
  choosePalette(isLight);
  restartRandom();

  function find<Type extends Element = HTMLElement>(name: string) {
    return track.querySelector<Type>(`[data-story="${name}"]`)!;
  }
  function findAll(name: string) {
    return [...track.querySelectorAll<HTMLElement>(`[data-story="${name}"]`)];
  }

  const stage = find("stage");
  const canvas = find<HTMLCanvasElement>("canvas");
  const context = canvas.getContext("2d")!;
  const copy = find("copy");
  const beats = findAll("beat");
  const stopNav = find("stops");
  const stopLinks = findAll("stop-link");
  const tags = findAll("tag");
  const starTag = find("star-tag");
  const layerElements: Record<LayerName, HTMLElement> = {
    window: find("window"),
    panel: find("panel"),
    engine: find("engine"),
  };

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const cleanup = new AbortController();
  const opening = createOpening();
  const layers: Partial<Record<LayerName, Layer>> = {};
  const farStars = Array.from({ length: palette.isLight ? 0 : 360 }, function makeFarStar() {
    return {
      across: random() * 2 - 1,
      down: random(),
      depth: 0.12 + 0.88 * random() ** 2,
      alpha: 0.12 + 0.45 * random() ** 2,
    };
  });
  const hillside = Array.from({ length: 700 }, makeGroundDot);
  const flights = Array.from({ length: dotCount }, function makeFlight() {
    return { delay: random(), bendX: random() * 2 - 1, bendY: random() };
  });

  const person = makePersonCloud();
  const slope = makeSlopeCloud();
  const galaxy = makeGalaxyCloud();
  const stops: Stop[] = [person, slope, slope, slope, galaxy].map(function toStop(cloud) {
    return { arriving: cloud, leaving: cloud };
  });

  let machine: Machine | null = null;
  let slopePicture: HTMLCanvasElement | null = null;
  let pairedDots = new Map<string, Dot[]>();
  let pointer: { x: number; y: number } | null = null;
  let position = -1;
  let clock = 0;
  let frameId = 0;
  let lastFrame = 0;
  let isInView = false;

  function readPosition() {
    const trackBox = track.getBoundingClientRect();
    const stageBox = stage.getBoundingClientRect();
    const distance = Math.max(1, trackBox.height - stageBox.height);
    return positionAt(clamp((stageBox.top - trackBox.top) / distance, 0, 1));
  }

  function readMoment(isStill: boolean): Moment {
    const stopTime = clamp(position, 0, intelligenceStop);
    const fromStop = Math.min(businessStop, Math.floor(stopTime));
    const eased = smooth((stopTime - fromStop - restEdge) / (1 - 2 * restEdge));
    const change = isStill ? Number(eased >= 0.5) : eased;
    const current = fromStop + change;
    return {
      stopTime,
      fromStop,
      change,
      current,
      drift: isStill ? 0 : stopTime - current,
      dim: isStill ? Math.abs(2 * eased - 1) : 1,
    };
  }

  function readView(moment: Moment): View {
    const widthPx = canvas.clientWidth;
    const heightPx = canvas.clientHeight;
    const isWide = widthPx >= 640;
    const fit = isWide
      ? Math.min(heightPx / 620, (widthPx * 0.62) / 620)
      : Math.min(heightPx / 680, widthPx / 540);
    const isPersonOrGalaxy =
      (moment.fromStop === 0 && moment.change < 0.5) || moment.current > intelligenceStop - 0.5;
    const zoom = fit * (1 + (isPersonOrGalaxy ? moment.drift * 0.12 : 0));
    const halfWidth = widthPx / zoom / 2;
    const galaxyAsidePx =
      widthPx > 1000 ? (widthPx - 2 * desktopMargin(widthPx)) * 0.215 : widthPx * 0.19;
    const aside = isWide ? (galaxyAsidePx * smooth(moment.current - businessStop)) / zoom : 0;
    return {
      widthPx,
      heightPx,
      pixelRatio: canvas.width / widthPx,
      isWide,
      zoom,
      halfWidth,
      height: heightPx / zoom,
      offsetX: halfWidth - sceneCenter + aside,
    };
  }

  /** How far down each stop's scene sits, because the stage is taller than the scene. */
  function sceneDrop(stop: number, view: View, drift: number) {
    const spare = view.height - sceneHeight;
    const rise = drift * 46;
    if (stop === 0) return (view.isWide ? spare : spare * 0.3) - rise;
    if (stop === intelligenceStop) return (view.isWide ? spare / 2 : spare * 0.22) - rise;
    return 0;
  }

  function placeLayer(name: LayerName, layer: Omit<Layer, "matrix">, css: string, alpha: number) {
    layers[name] = { ...layer, matrix: new DOMMatrix(css) };
    const { style } = layerElements[name];
    style.width = `${layer.width}px`;
    style.height = `${layer.height}px`;
    style.transform = css;
    style.opacity = String(alpha);
    style.visibility = alpha > 0.002 ? "visible" : "hidden";
  }

  /** Design: two pictures at two depths. The nearer one moves more. It starts on its place in the window, then lifts off. */
  function layDesign(view: View, moment: Moment, isStill: boolean) {
    const { widthPx, heightPx, isWide } = view;
    const alpha = solidity(designStop, moment.current) * moment.dim;
    const drift = isStill ? 0 : clamp(moment.stopTime - designStop, -0.6, 0.6);
    const space = pictureSpace(widthPx);
    const width = isWide
      ? Math.min(space.right - space.left, widthPx * 0.58, heightPx * 1.12)
      : widthPx * 0.88;
    const height = width * windowAspect;
    const left = isWide ? space.right - width : widthPx * 0.05;
    const top = (isWide ? (heightPx - height) / 2 : heightPx * 0.17) - drift * 30;
    const tiltX = (5 - drift * 8).toFixed(2);
    const tiltY = (-11 + drift * 14).toFixed(2);

    function tilt(shiftX: number, shiftY: number, depth: number) {
      return [
        `translate(${(left + width / 2).toFixed(1)}px,${(top + height / 2).toFixed(1)}px)`,
        `perspective(${(width * 2.2).toFixed(0)}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
        `translate3d(${((shiftX - 0.5) * width).toFixed(1)}px,${((shiftY - 0.5) * height).toFixed(1)}px,${depth.toFixed(1)}px)`,
      ].join(" ");
    }

    placeLayer("window", { width, height }, tilt(0, 0, 0), alpha);
    const lifted = isStill ? 1 : smooth((moment.stopTime - 0.74) / 0.3);
    const panelWidth = width * 0.43;
    placeLayer(
      "panel",
      { width: panelWidth, height: panelWidth * panelAspect },
      tilt(
        mix(0.575, 0.56, lifted),
        mix(0.57, 0.55, lifted) - drift * 0.1,
        width * (0.02 + 0.12 * lifted),
      ),
      alpha,
    );
  }

  /** Software: the engine opens while the reader scrolls through its stop. */
  function layEngine(view: View, moment: Moment, isStill: boolean) {
    if (!machine) return;
    const { widthPx, heightPx, isWide } = view;
    const { aspect } = machine;
    const isDesktop = widthPx > 1000;
    const space = pictureSpace(widthPx);
    let height = Math.min(heightPx * 0.66, widthPx * aspect);
    if (isWide) height = Math.min(heightPx * 0.94, widthPx * 0.62 * aspect);
    if (isDesktop) height = Math.min(heightPx * 0.88, (space.right - space.left) * aspect);
    const width = height / aspect;
    let left = widthPx * 0.5 - width * 0.4;
    if (isWide) left = Math.min(widthPx * 0.63 - width * 0.38, widthPx - width - 4);
    if (isDesktop) left = space.right - width;
    const top = isWide ? (heightPx - height) / 2 : heightPx * 0.06;
    const alpha = solidity(softwareStop, moment.current) * moment.dim;
    const css = `translate(${left.toFixed(1)}px,${top.toFixed(1)}px)`;
    placeLayer("engine", { width, height }, css, alpha);
    if (alpha <= 0.002) return;
    const opened = isStill ? 1 : smooth((moment.stopTime - 1.84) / 0.26);
    machine.pose(opened, isStill ? 1 : clock);
  }

  /** Business: the slope, one climber, and the numbers that push the star. */
  function drawBusiness(view: View, moment: Moment, isStill: boolean) {
    const { widthPx, heightPx, isWide } = view;
    const alpha = solidity(businessStop, moment.current) * moment.dim;
    const drift = isStill ? 0.2 : clamp(moment.stopTime - businessStop, -0.24, 0.24);
    const climb = isStill ? 1 : smooth((drift + 0.2) / 0.36);
    if (alpha > 0.002 && slopePicture) {
      context.globalAlpha = alpha;
      context.drawImage(slopePicture, 0, 0);
      drawClimber(context, view, climb, alpha);
    }

    const spots = groupSpots(isWide);
    const metrics = [
      { spot: spots[0], text: formatNumber(mix(6100, 9200, climb), locale) },
      { spot: spots[1], text: formatNumber(mix(420, 1150, climb), locale) },
      { spot: climberSpot(climb, isWide), text: `${formatNumber(mix(81, 96, climb), locale)}%` },
    ];
    tags.forEach(function placeTag(tag, index) {
      const { spot, text } = metrics[index];
      const isShown = isWide || index === 0;
      const appear = isStill ? 1 : smooth((climb - 0.05 - index * 0.12) / 0.25);
      const x = (spot * widthPx).toFixed(1);
      const y = (slopeHeight(spot, isWide) * heightPx - 13 * personBlockPx(isWide) - 8).toFixed(1);
      tag.style.opacity = String(isShown ? alpha * appear : 0);
      tag.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`;
      tag.querySelector("b")!.textContent = text;
    });

    const starX = (spots[2] * widthPx - (isWide ? 98 : 58)).toFixed(1);
    const starY = (starHeight(isWide) * heightPx).toFixed(1);
    starTag.style.opacity = String(alpha * smooth((drift + 0.24) / 0.12));
    starTag.style.transform = `translate(${starX}px,${starY}px) translate(-100%,-50%)`;
    starTag.querySelector("b")!.textContent = formatNumber(mix(320, 1284, climb), locale);
  }

  /** Light adds up in the dark. On a light page it would turn white. */
  function drawGlow(view: View, x: number, y: number, radius: number, alpha: number) {
    if (alpha < 0.01) return;
    if (palette.isLight) return drawLightGlow(context, view, x, y, radius, alpha);
    context.globalCompositeOperation = "lighter";
    context.globalAlpha = alpha * 0.4;
    for (const { color, shift } of glowColors()) {
      const centerX = (x + shift * radius * 0.45) * view.pixelRatio;
      const centerY = (y + shift * radius * 0.6) * view.pixelRatio;
      const reach = radius * view.pixelRatio;
      const light = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, reach);
      light.addColorStop(0, `rgba(${color},1)`);
      light.addColorStop(0.3, `rgba(${color},0.55)`);
      light.addColorStop(0.65, `rgba(${color},0.15)`);
      light.addColorStop(1, `rgba(${color},0)`);
      context.fillStyle = light;
      context.fillRect(centerX - reach, centerY - reach, 2 * reach, 2 * reach);
    }
    context.globalCompositeOperation = "source-over";
  }

  function placeDot(
    dot: Dot,
    out: Placement,
    time: number,
    view: View,
    drop: number,
    cell: number,
  ) {
    out.alpha = dot.alpha;
    out.size = dot.size;
    const layer = dot.layer && layers[dot.layer];
    if (layer) {
      const point = layer.matrix.transformPoint(
        new DOMPoint(dot.x * layer.width, dot.y * layer.height),
      );
      out.size = (layer.width * cell * 0.8) / view.zoom;
      out.x = point.x / point.w / view.zoom - view.offsetX - out.size / 2;
      out.y = point.y / point.w / view.zoom - out.size / 2;
      return;
    }
    out.x = dot.x;
    out.y = dot.y;
    dot.place?.(out, time, view);
    out.y += drop;
  }

  /** Dots are paired left to right, so nothing has to cross the whole screen. */
  function pairDots(key: string, cloud: Cloud, time: number, view: View, drop: number) {
    const known = pairedDots.get(key);
    if (known) return known;
    const sorted = cloud.dots
      .map(function withOrder(dot) {
        const spot = { x: 0, y: 0, size: 0, alpha: 0 };
        placeDot(dot, spot, time, view, drop, cloud.cell);
        return { dot, order: spot.x + spot.y * 0.02 };
      })
      .sort((a, b) => a.order - b.order)
      .map((entry) => entry.dot);
    pairedDots.set(key, sorted);
    return sorted;
  }

  function render() {
    const isStill = reducedMotion.matches;
    const moment = readMoment(isStill);
    const { stopTime, fromStop, change, current, drift, dim } = moment;
    if (!canvas.clientWidth) return;
    const view = readView(moment);
    const { widthPx, heightPx, zoom, pixelRatio, offsetX } = view;
    const scale = zoom * pixelRatio;
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, canvas.width, canvas.height);

    function drawDot(x: number, y: number, size: number, alpha: number) {
      if (alpha < 0.02) return;
      const side = Math.max(1, Math.round(size * scale));
      context.globalAlpha = Math.min(1, alpha);
      context.fillRect(Math.round((x + offsetX) * scale), Math.round(y * scale), side, side);
    }

    const approach = clamp(position + 1, 0, 1);
    const closeness = isStill ? Number(approach >= 0.5) : smooth(approach);
    const isOpening = closeness < 1;
    let openingAlpha = 1;
    let arrival = smooth((closeness - 0.16) / 0.4);
    if (isStill) {
      openingAlpha = isOpening ? 1 - smooth(approach / 0.5) : 0;
      arrival = isOpening ? 0 : smooth((approach - 0.5) / 0.5);
    }
    const groundDrop = sceneDrop(0, view, drift);
    const groundLevel = sceneDrop(0, view, 0);
    const chosen = opening.chosenSpot(view);
    const spread = isOpening ? 1.5 - 0.5 * closeness : 1;
    const shiftX = isOpening ? (chosen.x / zoom - sceneCenter - offsetX) * (1 - closeness) : 0;
    const shiftY = isOpening ? (chosen.y / zoom - 490 - groundLevel) * (1 - closeness) : 0;

    const climbed = isStill ? current * 0.2 : current * 0.42 + drift * 0.2 + (closeness - 1) * 0.16;
    const busiest = Math.max(
      solidity(designStop, current),
      solidity(softwareStop, current),
      solidity(businessStop, current) * 0.8,
    );
    context.fillStyle = rgb(palette.ink);
    const textRight = copy.offsetLeft + copy.offsetWidth;
    const textBottom = copy.offsetTop + copy.offsetHeight;
    /** The opening keeps the sky dark at the top and behind its text. */
    function openingLight(x: number, y: number) {
      const besideText = Math.max(x - textRight, y - textBottom);
      return smooth((y / heightPx - 0.36) / 0.3) * smooth(besideText / 60);
    }
    for (const star of farStars) {
      const x = star.across * view.halfWidth * 1.1 + view.halfWidth - offsetX;
      const y = ((star.down + (1 + climbed) * star.depth) % 1) * view.height;
      const light = arrival < 1 ? mix(openingLight((x + offsetX) * zoom, y * zoom), 1, arrival) : 1;
      drawDot(x, y, 1 + star.depth * 1.8, star.alpha * light * (1 - 0.75 * busiest));
    }

    const hillFall = current * view.height * 0.75;
    const from: Placement = { x: 0, y: 0, size: 0, alpha: 0 };
    const to: Placement = { x: 0, y: 0, size: 0, alpha: 0 };
    const isHillVisible = hillFall < view.height * 0.5 && arrival > 0;
    if (isHillVisible && palette.isLight && !isOpening) {
      const focusX = (sceneCenter + offsetX) * zoom;
      const reach = view.halfWidth * 1.28 * zoom;
      const top = (horizonY + groundDrop + hillFall) * zoom;
      drawLightGround(context, view, {
        pitch: 10 * zoom,
        focusX,
        alpha: arrival,
        edgeAt: (x) => top + 58 * zoom * ((x - focusX) / reach) ** 2,
      });
    }
    if (isHillVisible && !palette.isLight) {
      for (const dot of hillside) {
        context.fillStyle = rgb(dot.color);
        dot.place!(from, 0, view);
        const x = sceneCenter + (from.x - sceneCenter) * spread + shiftX;
        drawDot(x, from.y + groundDrop + hillFall + shiftY, 2, dot.alpha * arrival);
      }
    }

    layDesign(view, moment, isStill);
    layEngine(view, moment, isStill);
    drawBusiness(view, moment, isStill);
    drawGlow(
      view,
      groupSpots(view.isWide)[2] * widthPx,
      starHeight(view.isWide) * view.heightPx,
      starBlockPx(view.isWide) * 20,
      solidity(businessStop, current) * dim * (palette.isLight ? 1 : 0.75),
    );
    drawGlow(
      view,
      (sceneWidth / 2 + offsetX) * zoom,
      (sceneHeight / 2 + sceneDrop(intelligenceStop, view, drift)) * zoom,
      92 * zoom,
      solidity(intelligenceStop, current) * dim,
    );
    if (isOpening) {
      opening.draw(context, {
        view,
        time: clock,
        isStill,
        closeness,
        alpha: openingAlpha,
        arrival,
        landing: { x: (sceneCenter + offsetX) * zoom, y: (490 + groundLevel) * zoom },
        pointer,
      });
    }

    if (arrival > 0) {
      const nextStop = fromStop + 1;
      const { leaving } = stops[fromStop];
      const { arriving } = stops[nextStop];
      const leavingTime = fromStop === 0 ? clamp(stopTime + 0.2, 0, 1.4) * 1.9 : clock;
      const leavingDrop = sceneDrop(fromStop, view, drift);
      const arrivingDrop = sceneDrop(nextStop, view, drift);
      const leavingDots = pairDots(`leave-${fromStop}`, leaving, 1, view, leavingDrop);
      const arrivingDots = pairDots(`arrive-${nextStop}`, arriving, 1, view, arrivingDrop);
      const isLeavingSolid = isReplaced(fromStop, current);
      const isArrivingSolid = isReplaced(nextStop, current);

      for (let index = 0; index < dotCount; index++) {
        const leavingDot = leavingDots[index];
        const arrivingDot = arrivingDots[index];
        const flight = flights[index];
        const flown =
          change <= 0 || change >= 1 ? change : smooth(change * 1.5 - flight.delay * 0.5);

        if ((flown <= 0 && isLeavingSolid) || (flown >= 1 && isArrivingSolid)) continue;

        if (flown < 1) {
          placeDot(leavingDot, from, leavingTime, view, leavingDrop, leaving.cell);
          from.alpha *= isLeavingSolid ? 0 : dim * arrival;
          if (isOpening) {
            if (leavingDot.isPerson) continue;
            from.x = sceneCenter + (from.x - sceneCenter) * spread + shiftX;
            from.y += shiftY;
          }
        }
        if (flown > 0) {
          placeDot(arrivingDot, to, clock, view, arrivingDrop, arriving.cell);
          to.alpha *= isArrivingSolid ? 0 : dim;
        }

        if (flown <= 0) {
          drawColoredDot(leavingDot.color, from.x, from.y, from.size, from.alpha);
        } else if (flown >= 1) {
          drawColoredDot(arrivingDot.color, to.x, to.y, to.size, to.alpha);
        } else {
          const arc = Math.sin(Math.PI * flown);
          drawColoredDot(
            mixColor(leavingDot.color, arrivingDot.color, flown),
            mix(from.x, to.x, flown) + arc * flight.bendX * 60,
            mix(from.y, to.y, flown) - arc * flight.bendY * 90,
            mix(from.size, to.size, flown),
            mix(from.alpha, to.alpha, flown),
          );
        }
      }
    }

    function drawColoredDot(color: Color, x: number, y: number, size: number, alpha: number) {
      if (alpha <= 0.02) return;
      context.fillStyle = rgb(color);
      drawDot(x, y, size, alpha);
    }

    showText(isStill, stopTime, approach, openingAlpha, arrival);
  }

  /** The real thing takes over from its dots once it is fully solid. */
  function isReplaced(stop: number, current: number) {
    return (stop === designStop || stop === softwareStop) && solidity(stop, current) > 0.98;
  }

  function showText(
    isStill: boolean,
    stopTime: number,
    approach: number,
    openingAlpha: number,
    arrival: number,
  ) {
    const copyAlpha = isStill ? openingAlpha : 1 - smooth(approach / 0.3);
    copy.style.opacity = String(copyAlpha);
    copy.style.visibility = copyAlpha > 0.01 ? "visible" : "hidden";
    copy.style.transform = isStill ? "none" : `translateY(${(-approach * 160).toFixed(1)}px)`;
    stopNav.style.opacity = String(arrival);
    stopNav.style.visibility = arrival > 0.01 ? "visible" : "hidden";

    beats.forEach(function showBeat(beat, stop) {
      let distance = stopTime - stop;
      if (stop === intelligenceStop) distance = Math.min(0, distance);
      let alpha = 1 - smooth((Math.abs(distance) - 0.22) / 0.18);
      if (stop === 0) alpha *= isStill ? arrival : smooth((approach - 0.74) / 0.24);
      beat.style.opacity = String(alpha);
      beat.style.transform = isStill ? "none" : `translateY(${(-distance * 120).toFixed(2)}px)`;
    });

    const activeStop = position > 0.3 ? Math.round(stopTime) : 0;
    stopLinks.forEach(function markLink(link, index) {
      if (index + 1 === activeStop) link.setAttribute("aria-current", "step");
      else link.removeAttribute("aria-current");
    });
  }

  /** The story follows the scroll closely, but smooths the steps of a mouse wheel. */
  function tick(now: number) {
    const elapsed = clamp((now - lastFrame) / 1000, 0, 0.05);
    lastFrame = now;
    if (!reducedMotion.matches) clock += elapsed;
    const followSpeed = reducedMotion.matches ? 60 : 13;
    position += (readPosition() - position) * (1 - Math.exp(-elapsed * followSpeed));
    render();
    frameId = requestAnimationFrame(tick);
  }

  function playWhenVisible() {
    const shouldPlay = isInView && !document.hidden;
    if (shouldPlay && !frameId) {
      lastFrame = performance.now();
      position = readPosition();
      frameId = requestAnimationFrame(tick);
    }
    if (!shouldPlay && frameId) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    }
  }

  function resize() {
    if (!canvas.clientWidth) return;
    const pixelRatio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(canvas.clientWidth * pixelRatio);
    canvas.height = Math.round(canvas.clientHeight * pixelRatio);
    const view = readView(readMoment(reducedMotion.matches));
    slopePicture = paintSlope(view);
    opening.resize(view, copy.offsetTop + copy.offsetHeight);
    pairedDots = new Map();
    render();
  }

  async function loadWindow() {
    const theme = isLight ? "light" : "dark";
    const windowImage = layerElements.window.querySelector<HTMLImageElement>(
      `[data-theme="${theme}"]`,
    )!;
    const picture = await loadImage(windowImage.src);
    if (cleanup.signal.aborted) return;
    const cloud = makePictureCloud(picture, "window", 66, 37);
    stops[designStop] = { arriving: cloud, leaving: cloud };
    pairedDots = new Map();
  }

  async function loadEngine() {
    const response = await fetch("/home/software-engine.json", { signal: cleanup.signal });
    const { svg: markup, data }: { svg: string; data: EngineData } = await response.json();
    if (cleanup.signal.aborted) return;
    layerElements.engine.innerHTML = markup;
    const svg = layerElements.engine.querySelector("svg")!;
    svg.dataset.theme = isLight ? "light" : "dark";
    writeEngineText(svg, engineText);
    const pose = createEnginePoser(svg, data);
    const aspect = data.vh / data.vw;
    machine = { pose, aspect };

    async function readPose(opened: number) {
      pose(opened, 1);
      const copyOfPose = svg.cloneNode(true) as SVGSVGElement;
      copyOfPose.setAttribute("width", String(data.vw));
      copyOfPose.setAttribute("height", String(data.vh));
      copyOfPose
        .querySelectorAll('[data-e="labels"], .engine-halo')
        .forEach((part) => part.remove());
      const source = new XMLSerializer().serializeToString(copyOfPose);
      const picture = await loadImage(
        `data:image/svg+xml;charset=utf-8,${encodeURIComponent(source)}`,
      );
      const columns = 74;
      return makePictureCloud(picture, "engine", columns, Math.round(columns * aspect));
    }

    const closed = await readPose(0);
    const opened = await readPose(1);
    if (cleanup.signal.aborted) return;
    stops[softwareStop] = { arriving: closed, leaving: opened };
    pairedDots = new Map();
  }

  const { signal } = cleanup;
  stage.addEventListener(
    "pointermove",
    function followPointer(event) {
      const box = stage.getBoundingClientRect();
      pointer = { x: event.clientX - box.left, y: event.clientY - box.top };
    },
    { signal },
  );
  stage.addEventListener("pointerleave", () => (pointer = null), { signal });
  document.addEventListener("visibilitychange", playWhenVisible, { signal });

  const visibility = new IntersectionObserver(function onVisibility([entry]) {
    isInView = entry.isIntersecting;
    playWhenVisible();
  });
  visibility.observe(track);
  const sizes = new ResizeObserver(resize);
  sizes.observe(stage);
  sizes.observe(copy);

  Promise.all([loadWindow(), loadEngine()]).catch(function reportMissingPicture(error) {
    if (!signal.aborted) console.error("A picture of the scroll story did not load", error);
  });

  return function stopStory() {
    cleanup.abort();
    visibility.disconnect();
    sizes.disconnect();
    cancelAnimationFrame(frameId);
  };
}
