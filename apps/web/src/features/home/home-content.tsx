import { Ending } from "@/features/home/ending";
import { ScrollStory } from "@/features/home/story/scroll-story";
import { UseCases } from "@/features/home/use-cases";
import { type Locale } from "@/i18n/locales";
import { localizePath } from "@/i18n/paths";

export function HomeContent({ locale }: { locale: Locale }) {
  return (
    <>
      <ScrollStory locale={locale} />
      <UseCases useCasesLink={localizePath("/use-cases", locale)} />
      <Ending locale={locale} />
    </>
  );
}
