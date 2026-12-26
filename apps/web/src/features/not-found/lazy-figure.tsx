"use client";

import dynamic from "next/dynamic";

/**
 * Next.js sends the not-found page inside every page. Loading the drawing lazily keeps it out of them.
 * It is drawn only in the browser, because browsers round its shapes differently from the server.
 * The empty box has the size of the drawing in view.ts. Importing that file would load drawing code on every page.
 */
export const LazyOrreryFigure = dynamic(
  function loadFigure() {
    return import("./art").then((module) => module.OrreryFigure);
  },
  {
    ssr: false,
    loading: () => <svg viewBox="0 0 560 500" aria-hidden className="w-full" />,
  },
);
