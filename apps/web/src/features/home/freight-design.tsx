import { BlurInHeading } from "@/components/blur-in-heading";
import { Reveal } from "@/components/reveal";

const details = [
  {
    title: "Progress is easy to see.",
    body: "One line shows the whole journey, from the first pickup to the last port.",
  },
  {
    title: "The past steps back.",
    body: "Finished steps fade, and your eyes rest on what comes next.",
  },
  {
    title: "The screen tells you first.",
    body: "It brings up the one thing you want to know before the ship leaves.",
  },
];

export function FreightDesign() {
  return (
    <section className="home-column grid gap-10 py-20 lg:gap-16 lg:py-30">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <BlurInHeading className="home-headline max-w-2xl">
          We design for humans, down to the smallest detail.
        </BlurInHeading>
        <p className="text-base/relaxed text-balance text-muted-foreground lg:w-90">
          Every part has a reason, so it feels clear and natural from the first tap.
        </p>
      </div>

      <Reveal className="freight-frame relative">
        <img
          src="/home/freight-window.webp"
          alt="A freight app that shows one shipment from Jakarta to Rotterdam. It is on time, and it is at the port today."
          width={2560}
          height={1440}
          loading="lazy"
          className="freight-window block h-auto w-full"
        />
        <img
          src="/home/freight-panel.webp"
          alt=""
          width={968}
          height={552}
          loading="lazy"
          className="freight-panel h-auto sm:hidden"
        />
      </Reveal>

      <div className="grid gap-10">
        <ul className="grid gap-6 sm:grid-cols-3 lg:gap-24">
          {details.map(function renderDetail(detail) {
            return (
              <li key={detail.title} className="grid content-start gap-1">
                <h3 className="font-semibold">{detail.title}</h3>
                <p className="text-muted-foreground">{detail.body}</p>
              </li>
            );
          })}
        </ul>
        <p className="text-sm text-muted-foreground">
          This is a concept for a freight app, with example shipments.
        </p>
      </div>
    </section>
  );
}
