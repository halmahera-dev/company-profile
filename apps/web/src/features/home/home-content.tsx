import { homeContent } from "@/features/home/content";
import { Ending } from "@/features/home/ending";
import { ScrollStory } from "@/features/home/story/scroll-story";
import { UseCases } from "@/features/home/use-cases";
import { useCaseContent } from "@/features/use-cases/content";
import { type Locale } from "@/i18n/locales";
import { localizePath } from "@/i18n/paths";

export function HomeContent({ locale }: { locale: Locale }) {
  const { names, diagrams } = useCaseContent[locale];

  return (
    <>
      <ScrollStory locale={locale} />
      <UseCases
        useCasesLink={localizePath("/use-cases", locale)}
        text={homeContent[locale].useCases}
        industryNames={{
          government: names.government.industry,
          hospitals: names.hospitals.industry,
          freight: names.freight.industry,
          distributors: names.distributors.industry,
          exporters: names.exporters.industry,
        }}
        diagrams={diagrams}
      />
      <Ending locale={locale} />
    </>
  );
}
