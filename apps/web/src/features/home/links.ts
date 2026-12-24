import { contactEmail } from "@/features/profile/components/site-header";

export const bookingLink = `mailto:${contactEmail}?subject=Book%20a%20call`;

/* Each id is a stop in the scroll story. */
export const thingLinks = [
  { id: "design", label: "Design" },
  { id: "software", label: "Software" },
  { id: "business", label: "Business" },
  { id: "intelligence", label: "Intelligence" },
] as const;

export const pageLinks = [
  ...thingLinks.map(function toLink({ id, label }) {
    return { href: `/#${id}` as const, label };
  }),
  { href: "/use-cases", label: "Use cases" } as const,
];
