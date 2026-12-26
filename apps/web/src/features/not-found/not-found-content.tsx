import { buttonVariants } from "@halmahera/ui/components/button";
import Link from "next/link";

import { localizePath } from "@/i18n/paths";

import { LazyOrreryFigure } from "./lazy-figure";

/** One static page answers every unknown address, so it speaks both languages. */
export function NotFoundContent() {
  return (
    <div className="site-column grid items-center gap-10 pt-28 lg:min-h-svh lg:grid-cols-2 lg:pt-24">
      <div className="grid rise-in justify-items-start gap-5">
        <h1 className="site-headline">We cannot find this page.</h1>
        <p className="max-w-md type-lead text-muted-foreground">
          It is like the planet missing from this desk model. The link may be old, or the address
          may have a typo.
        </p>
        <p lang="id" className="max-w-md text-muted-foreground">
          Halaman ini tidak ditemukan. Tautannya mungkin sudah usang atau ada salah ketik di
          alamatnya.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Link href={localizePath("/", "en")} className={buttonVariants()}>
            Back to home
          </Link>
          <Link
            href={localizePath("/", "id")}
            lang="id"
            className={buttonVariants({ variant: "link" })}
          >
            Ke beranda
          </Link>
        </div>
      </div>
      <div className="rise-in">
        <LazyOrreryFigure />
      </div>
    </div>
  );
}
