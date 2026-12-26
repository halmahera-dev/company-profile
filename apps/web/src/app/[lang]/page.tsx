import { HomeContent } from "@/features/home/home-content";
import { awards, members } from "@/features/home/team";
import { siteContent } from "@/features/site/content";
import { SiteShell } from "@/features/site/site-shell";
import { toLocale } from "@/i18n/locales";
import { pageMetadata } from "@/i18n/metadata";
import { contactEmail } from "@/lib/contact";
import { siteUrl } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  return pageMetadata({ locale: toLocale((await params).lang), path: "/" });
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const locale = toLocale((await params).lang);
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Halmahera",
    url: siteUrl.href,
    email: contactEmail,
    description: siteContent[locale].description,
    areaServed: "Indonesia",
    award: Object.values(awards).map(function toAwardName(award) {
      return `${award.place[locale]}, ${award.event}`;
    }),
    member: members.map(function toPerson(member) {
      return { "@type": "Person", name: member.name, jobTitle: member.title[locale] };
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
        }}
      />
      <SiteShell locale={locale} path="/" hasContact>
        <HomeContent locale={locale} />
      </SiteShell>
    </>
  );
}
