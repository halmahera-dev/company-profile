import { Button } from "@halmahera/ui/components/button";

import { BlurInHeading } from "@/components/blur-in-heading";
import { bookingLink } from "@/features/home/links";

export function QuestionEnding() {
  return (
    <section id="contact" className="pt-20 text-center lg:pt-30">
      <div className="home-column grid justify-items-center">
        <BlurInHeading className="home-headline">Tell us your question.</BlurInHeading>
        <p className="mt-3.5 mb-7 text-muted-foreground">
          We’ll show you what we would build first.
        </p>
        <Button nativeButton={false} render={<a href={bookingLink} />}>
          Book a call
        </Button>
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
