import { BlurInHeading } from "@/components/blur-in-heading";
import { BookingButton } from "@/components/booking-button";
import { ThemedImage } from "@/components/themed-image";
import { type Locale } from "@/i18n/locales";

import { homeContent } from "./content";
import "./ending.css";

const crew = ["product", "design", "research", "software", "data"] as const;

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
        <ThemedImage
          light="/home/horizon-light.webp"
          dark="/home/horizon.webp"
          alt=""
          className="crew-horizon"
        />
        {crew.map(function renderMember(id) {
          return (
            <div key={id} className="crew-member">
              <ThemedImage
                light={`/home/person-${id}-light.webp`}
                dark={`/home/person-${id}.webp`}
                alt=""
                width={96}
                height={200}
              />
              <p className="px-1 text-center text-xs text-balance text-muted-foreground sm:text-sm">
                {roles[id]}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
