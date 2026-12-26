import Link from "next/link";

import { type Locale } from "@/i18n/locales";
import { localizePath } from "@/i18n/paths";

import type { UseCase } from "./use-cases";

import { useCaseContent } from "./content";

/** The question is the link, and it covers the full row. */
export function UseCaseRow({ useCase, locale }: { useCase: UseCase; locale: Locale }) {
  const { id, photo, thumbnailY } = useCase;
  const { names, list } = useCaseContent[locale];
  const { industry, question, summary } = names[id];

  return (
    <article className="use-case-row">
      <div className="use-case-thumbnail">
        <img
          src={photo.source}
          alt=""
          width={photo.width}
          height={photo.height}
          loading="lazy"
          style={{ "--thumbnail-y": thumbnailY } as React.CSSProperties}
        />
      </div>
      <div className="grid min-w-0 flex-1 gap-2">
        <p className="text-sm text-body">{industry}</p>
        <h2 className="use-case-question hanging-quote">
          <Link href={localizePath(`/use-cases/${id}`, locale)}>“{question}”</Link>
        </h2>
        <p className="text-pretty text-muted-foreground">{summary}</p>
      </div>
      <p aria-hidden className="use-case-read">
        {list.read}
      </p>
    </article>
  );
}
