import { MarkFigure } from "@/features/mark/art";
import { markContent } from "@/features/mark/content";
import { SiteShell } from "@/features/site/site-shell";
import { toLocale } from "@/i18n/locales";
import { pageMetadata } from "@/i18n/metadata";

type Props = PageProps<"/[lang]/mark">;

export async function generateMetadata({ params }: Props) {
  const locale = toLocale((await params).lang);
  const { title, description } = markContent[locale];

  return pageMetadata({ locale, path: "/mark", title, description });
}

export default async function MarkPage({ params }: Props) {
  const locale = toLocale((await params).lang);
  const { heading, body, picture } = markContent[locale];

  return (
    <SiteShell locale={locale} path="/mark">
      <div className="mx-auto grid max-w-3xl gap-8 px-4 pt-28 sm:px-8 lg:pt-36">
        <div className="grid gap-3">
          <h1 className="type-headline text-balance">{heading}</h1>
          <p className="max-w-md type-lead text-muted-foreground">{body}</p>
        </div>
        <MarkFigure label={picture} />
      </div>
    </SiteShell>
  );
}
