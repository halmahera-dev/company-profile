import { Button } from "@halmahera/ui/components/button";

import { BlurInHeading } from "@/components/blur-in-heading";
import { HomeShell } from "@/features/home/home-shell";
import { bookingLink } from "@/features/home/links";

import { Chapter } from "./chapter";
import { FarmsExample } from "./farms-example";
import { GovernmentChapter } from "./government-chapter";
import { ClaimsExample, ContainerExample, VisitExample } from "./industry-examples";
import { useCases } from "./use-cases";
import "./use-cases.css";

export function UseCasesContent() {
  return (
    <HomeShell currentPage="/use-cases">
      <div className="home-column grid gap-6 pt-32 pb-10 lg:pt-44">
        <h1 className="home-display max-w-176">Find the question you hear every day.</h1>
        <p className="max-w-150 text-lg/relaxed text-pretty text-muted-foreground">
          Each one comes with an example you can try. We made these examples to show what we can
          build. They are not our clients’ screens.
        </p>
      </div>
      <nav aria-label="Industries" className="home-column">
        <div className="-ml-3.5 flex flex-wrap gap-1">
          {Object.values(useCases).map(function renderLink({ id, industry }) {
            return (
              <Button key={id} variant="ghost" nativeButton={false} render={<a href={`#${id}`} />}>
                {industry}
              </Button>
            );
          })}
        </div>
      </nav>

      <GovernmentChapter />
      <Chapter
        useCase={useCases.hospitals}
        layout="photo-first"
        answer={{
          title: "Stop sending claims with missing records.",
          body: "We connect the system you already use to SATUSEHAT. Your team sees which records are incomplete and who needs to fix them.",
          toStart:
            "To start, we need a test login for your hospital system and a few returned claims with the patients’ names removed.",
        }}
        example={<ClaimsExample />}
      />
      <Chapter
        useCase={useCases.freight}
        layout="photo-last"
        answer={{
          title: "Let your customers track their container without calling you.",
          body: "Your team updates the shipment once. Your customer sees the new arrival time and what happens next.",
          toStart: "To start, we need one route and the messages your customers send you about it.",
        }}
        example={<ContainerExample />}
      />
      <Chapter
        useCase={useCases.distributors}
        layout="photo-first"
        answer={{
          title: "Know who still owes you before you send more stock.",
          body: "Your salesperson checks stock and unpaid invoices at the shop, then takes the order. Your office sees the same numbers.",
          toStart:
            "To start, we need your stock list, your unpaid invoices, and a day on the road with one salesperson.",
        }}
        example={<VisitExample />}
      />
      <Chapter
        useCase={useCases.exporters}
        layout="photo-last"
        answer={{
          title: "Show your buyer the farms behind each batch.",
          body: "Your collectors log each purchase on their phones, with or without a signal. When you ship the coffee, you send the farm locations with it.",
          toStart:
            "To start, we need one collector’s purchase notes and a morning at the place where they buy.",
        }}
        example={<FarmsExample />}
      />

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
    </HomeShell>
  );
}
