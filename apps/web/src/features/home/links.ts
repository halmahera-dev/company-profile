import { contactEmail } from "@/features/profile/components/site-header";
import { useCases } from "@/features/use-cases/use-cases";

export const bookingLink = `mailto:${contactEmail}?subject=Book%20a%20call`;

/* Each id is a stop in the scroll story. */
export const thingLinks = [
  { id: "design", label: "Design", description: "Details that people can feel." },
  { id: "software", label: "Software", description: "Fast, and built with care." },
  { id: "business", label: "Business", description: "Every screen points at one number." },
  {
    id: "intelligence",
    label: "Intelligence",
    description: "Frontier AI at a fraction of the cost.",
  },
] as const;

const serviceLinks = thingLinks.map(function toLink({ id, label, description }) {
  return { href: `/#${id}` as const, label, description };
});

const useCaseLinks = [
  ...Object.values(useCases).map(function toLink({ id, industry, summary }) {
    return { href: `/use-cases/${id}` as const, label: industry, description: summary };
  }),
  {
    href: "/use-cases",
    label: "All use cases",
    description: "Five questions, and how we would solve each one.",
  } as const,
];

/* The navbar. An item with a panel opens it on wide screens and is a plain link on phones. */
export const mainLinks = [
  { href: "/#design", label: "Services", panel: serviceLinks },
  { href: "/use-cases", label: "Use cases", panel: useCaseLinks },
  { href: "/#about", label: "About" },
] as const;

export const pageLinks = [...serviceLinks, { href: "/use-cases", label: "Use cases" } as const];
