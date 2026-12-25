import { BlurInHeading } from "@/components/blur-in-heading";
import { BookingButton } from "@/components/booking-button";
import { type Locale } from "@/i18n/locales";

export function QuestionEnding({ locale }: { locale: Locale }) {
  return (
    <section id="contact" className="pt-20 text-center lg:pt-30">
      <div className="site-column grid justify-items-center">
        <BlurInHeading className="site-headline">Tell us your question.</BlurInHeading>
        <p className="mt-3.5 mb-7 text-muted-foreground">
          We’ll show you what we would build first.
        </p>
        <BookingButton locale={locale} />
      </div>
      <img
        src="/home/horizon.webp"
        alt=""
        loading="lazy"
        className="mt-10 h-50 w-full object-cover"
      />
    </section>
  );
}
