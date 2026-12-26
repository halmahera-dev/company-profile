import { type Locale } from "@/i18n/locales";

import { BlurInHeading } from "./blur-in-heading";
import { BookingButton } from "./booking-button";

/** The last section of a page. Set hasContact on SiteShell when a page has it. */
export function ContactEnding({
  title,
  body,
  locale,
}: {
  title: string;
  body: string;
  locale: Locale;
}) {
  return (
    <section id="contact" className="pt-20 text-center lg:pt-30">
      <div className="site-column grid justify-items-center">
        <BlurInHeading className="site-headline">{title}</BlurInHeading>
        <p className="mt-3.5 mb-7 text-muted-foreground">{body}</p>
        <BookingButton locale={locale} />
      </div>
      <img
        src="/home/horizon.webp"
        alt=""
        loading="lazy"
        className="mt-10 h-50 w-full object-cover object-top"
      />
    </section>
  );
}
