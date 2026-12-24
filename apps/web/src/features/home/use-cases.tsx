import { BlurInHeading } from "@/components/blur-in-heading";
import { Reveal } from "@/components/reveal";

const useCases = [
  {
    project: "Chronicles",
    award: "1st place, LIDM 2024",
    title: "Make learning feel like a story",
    body: "It turns a lesson into an illustrated, narrated story, so reading class feels less like work.",
    picture: "/home/chronicles.webp",
  },
  {
    project: "Orbitalis",
    award: "Global Nominee, NASA Space Apps 2026",
    title: "Know where to look first",
    body: "It turns satellite radar into a short list of places where the ground is sinking.",
    picture: "/home/orbitalis.webp",
  },
  {
    project: "Disaster detection",
    award: "3rd place, Gemastik 2024",
    title: "Send help where it’s needed",
    body: "It spots a disaster on one map and shows which places need help first.",
    picture: "/home/disaster-detection.webp",
  },
];

export function UseCases() {
  return (
    <section
      id="work"
      className="home-column grid scroll-mt-0 gap-10 pt-20 pb-24 lg:gap-16 lg:pt-30 lg:pb-40"
    >
      <BlurInHeading className="home-headline">This is how it helps in real life.</BlurInHeading>
      <ul className="grid gap-4 lg:grid-cols-3">
        {useCases.map(function renderUseCase(useCase, index) {
          return (
            <Reveal
              as="li"
              key={useCase.project}
              delayMs={index * 60}
              className="flex flex-col justify-between gap-10 rounded-4xl bg-card py-8 lg:min-h-150"
            >
              <img
                src={useCase.picture}
                alt=""
                width={390}
                height={260}
                loading="lazy"
                className="mx-auto block h-auto max-w-full"
              />
              <div className="grid grow content-between gap-6 px-6 sm:px-8 lg:grow-0 lg:px-6">
                <div className="grid content-start gap-3 lg:min-h-31">
                  <h3 className="text-2xl/8 font-medium tracking-tight lg:text-xl/8">
                    {useCase.title}
                  </h3>
                  <p className="text-base/relaxed text-muted-foreground">{useCase.body}</p>
                </div>
                <div>
                  <p className="font-semibold">{useCase.project}</p>
                  <p className="text-muted-foreground">{useCase.award}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
