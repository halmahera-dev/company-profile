import { BlurInHeading } from "@/components/blur-in-heading";
import { BookingButton } from "@/components/booking-button";
import { type Locale } from "@/i18n/locales";

import { homeContent } from "./content";
import "./ending.css";

const crew = [
  { id: "product", picture: "/home/person-product.webp" },
  { id: "design", picture: "/home/person-design.webp" },
  { id: "research", picture: "/home/person-research.webp" },
  { id: "software", picture: "/home/person-software.webp" },
  { id: "data", picture: "/home/person-data.webp" },
] as const;

export function Ending({ locale }: { locale: Locale }) {
  const { title, body, crew: roles } = homeContent[locale].ending;

  return (
    <section id="contact" className="pt-24 lg:pt-40">
      <div className="site-column flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <BlurInHeading className="site-headline max-w-lg">{title}</BlurInHeading>
        <div className="grid justify-items-start gap-6 lg:w-90">
          <p className="text-base/relaxed text-muted-foreground">{body}</p>
          <BookingButton locale={locale} size="lg" />
        </div>
      </div>

      <div id="about" className="crew">
        <img src="/home/horizon.webp" alt="" loading="lazy" className="crew-horizon" />
        {crew.map(function renderMember(member) {
          return (
            <div key={member.id} className="crew-member">
              <img src={member.picture} alt="" width={96} height={200} loading="lazy" />
              <p className="px-1 text-center text-xs text-balance text-muted-foreground sm:text-sm">
                {roles[member.id]}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
