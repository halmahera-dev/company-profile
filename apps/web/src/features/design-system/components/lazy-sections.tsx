"use client";

import dynamic from "next/dynamic";

const ControlsSection = dynamic(
  () => {
    return import("./controls-section").then((module) => {
      return module.ControlsSection;
    });
  },
  {
    ssr: false,
    loading: () => {
      return <section className="mx-auto min-h-96 max-w-6xl px-4" aria-busy />;
    },
  },
);

const ComponentsSection = dynamic(
  () => {
    return import("./components-section").then((module) => {
      return module.ComponentsSection;
    });
  },
  {
    ssr: false,
    loading: () => {
      return <section className="mx-auto min-h-96 max-w-6xl px-4" aria-busy />;
    },
  },
);

const RecipesSection = dynamic(
  () => {
    return import("./recipes-section").then((module) => {
      return module.RecipesSection;
    });
  },
  {
    ssr: false,
    loading: () => {
      return <section className="mx-auto min-h-96 max-w-6xl px-4" aria-busy />;
    },
  },
);

export function LazyDesignSystemSections() {
  return (
    <>
      <ControlsSection />
      <ComponentsSection />
      <RecipesSection />
    </>
  );
}
