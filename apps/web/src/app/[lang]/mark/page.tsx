import { MarkFigure } from "@/features/mark/art";
import { SiteShell } from "@/features/site/site-shell";
import { toLocale } from "@/i18n/locales";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/mark">) {
  return pageMetadata({
    locale: toLocale((await params).lang),
    path: "/mark",
    title: "Mark",
    description: "The Halmahera mark. A letter H, one ring, and a small planet.",
  });
}

export default async function MarkPage({ params }: PageProps<"/[lang]/mark">) {
  return (
    <SiteShell locale={toLocale((await params).lang)} path="/mark">
      <div className="mx-auto grid max-w-3xl gap-8 px-4 pt-28 sm:px-8 lg:pt-36">
        <div className="grid gap-3">
          <h1 className="type-headline text-balance">The mark</h1>
          <p className="max-w-md type-lead text-muted-foreground">
            The Halmahera mark is a letter H. A thin ring goes around it. A small planet sits on the
            ring.
          </p>
        </div>
        <MarkFigure />
      </div>
    </SiteShell>
  );
}
