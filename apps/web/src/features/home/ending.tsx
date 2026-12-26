import { Button } from "@halmahera/ui/components/button";

import { BlurInHeading } from "@/components/blur-in-heading";
import { ThemedImage } from "@/components/themed-image";
import { bookingLink } from "@/features/home/links";

const crew = [
  { role: "Product and business", picture: "product" },
  { role: "Design engineering", picture: "design" },
  { role: "Research", picture: "research" },
  { role: "AI and software", picture: "software" },
  { role: "Data", picture: "data" },
];

export function Ending() {
  return (
    <section id="contact" className="pt-24 lg:pt-40">
      <div className="home-column flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <BlurInHeading className="home-headline max-w-lg">
          Tell us who you’re building for.
        </BlurInHeading>
        <div className="grid justify-items-start gap-6 lg:w-90">
          <p className="text-base/relaxed text-muted-foreground">
            The people you meet are the people who build it. There are five of us, one for each part
            of the job.
          </p>
          <Button size="lg" nativeButton={false} render={<a href={bookingLink} />}>
            Book a call
          </Button>
        </div>
      </div>

      <div className="crew">
        <ThemedImage
          light="/home/horizon-light.webp"
          dark="/home/horizon.webp"
          alt=""
          className="crew-horizon"
        />
        {crew.map(function renderMember(member) {
          return (
            <div key={member.role} className="crew-member">
              <ThemedImage
                light={`/home/person-${member.picture}-light.webp`}
                dark={`/home/person-${member.picture}.webp`}
                alt=""
                width={96}
                height={200}
              />
              <p className="px-1 text-center text-xs text-balance text-muted-foreground sm:text-sm">
                {member.role}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
