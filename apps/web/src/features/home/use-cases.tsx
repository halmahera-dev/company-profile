import { Button } from "@halmahera/ui/components/button";
import Link from "next/link";

import { BlurInHeading } from "@/components/blur-in-heading";
import { LetterPhoto } from "@/features/use-cases/letter-photo";
import { useCases } from "@/features/use-cases/use-cases";

import "./use-cases.css";

export function UseCases() {
  return (
    <section id="work" className="home-column grid gap-6 pt-20 pb-24 sm:gap-8 lg:gap-12 lg:py-32">
      <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-4">
        <BlurInHeading className="home-headline">See what we can build for you.</BlurInHeading>
        <div className="-ml-3.5 sm:ml-0">
          <Button variant="link" nativeButton={false} render={<Link href="/use-cases" />}>
            Read use cases
          </Button>
        </div>
      </div>
      <ul className="use-case-cards">
        {Object.values(useCases).map(function renderCard({ id, industry, question, photo }) {
          return (
            <li key={id} data-card={id}>
              <Link href={`/use-cases#${id}`} className="use-case-card dark pressable">
                <LetterPhoto photo={photo} surface="card" />
                <p className="use-case-card-industry">{industry}</p>
                <h3 className="use-case-card-question hanging-quote">“{question}”</h3>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
