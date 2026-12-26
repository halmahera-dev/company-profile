export interface IntroPart {
  icon?: "person" | "bolt" | "star";
  /** These words stay on one line with the icon. */
  besideIcon?: string;
  text: string;
}

const intro: IntroPart[] = [
  { text: "We craft every detail for " },
  { icon: "person", besideIcon: "the people", text: " who use it" },
  { text: ", make it " },
  { icon: "bolt", besideIcon: "fast", text: "" },
  { text: ", and point it at " },
  { icon: "star", besideIcon: "the one", text: " number" },
  { text: " your business lives by." },
];

export const en = {
  opening: {
    headline: "We make software that feels good to use.",
    intro,
    seeUseCases: "See use cases",
  },
  story: {
    label: "Opening, then the four things we focus on",
    title: "We focus on four things.",
    stopsLabel: "Four things",
    things: {
      design: {
        name: "Design",
        body: "We care about every detail, because people can feel it.",
        note: "",
      },
      software: {
        name: "Software",
        body: "We build with top\u2011notch craft and optimize everything.",
        note: "",
      },
      business: {
        name: "Business",
        body: "We point every screen at your north star metric.",
        note: "These numbers are an example.",
      },
      intelligence: {
        name: "Intelligence",
        body: "We deliver frontier intelligence at a fraction of the cost.",
        note: "",
      },
    },
    engine: {
      label:
        "A software engine that comes apart into five parts: interface, logic, cache, queue and database.",
      floors: [
        { name: "Database", detail: "It keeps every order safe." },
        { name: "Queue", detail: "It carries slow work in the background." },
        { name: "Cache", detail: "It remembers recent answers." },
        { name: "Logic", detail: "It decides what happens next." },
        { name: "Interface", detail: "It answers your tap at once." },
      ],
    },
    windowPicture: {
      light: "/home/freight-window-light.webp",
      dark: "/home/freight-window.webp",
      alt: "A shipment from Jakarta to Rotterdam, shown as one line of stops",
    },
    panelPicture: {
      light: "/home/freight-panel-light.webp",
      dark: "/home/freight-panel.webp",
      alt: "The truck reached the port, with a note that the container is a day early",
    },
    metrics: [
      { value: "9,200", label: "people visit" },
      { value: "1,150", label: "place a first order" },
      { value: "96%", label: "get it on time" },
    ],
    starMetric: { name: "North star metric", value: "1,284", label: "repeat orders a week" },
  },
  useCases: {
    title: "See what we can build for you.",
    readMore: "Read use cases",
    industries: "Industries",
  },
  ending: {
    title: "Tell us who you’re building for.",
    body: "The people you meet are the people who build it. There are five of us, one for each part of the job.",
    crew: {
      product: "Product and business",
      design: "Design engineering",
      research: "Research",
      software: "AI and software",
      data: "Data",
    },
  },
};
