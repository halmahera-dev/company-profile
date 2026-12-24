import { Ending } from "@/features/home/ending";
import { FreightDesign } from "@/features/home/freight-design";
import { HomeFooter } from "@/features/home/home-footer";
import { HomeHeader } from "@/features/home/home-header";
import { ScrollStory } from "@/features/home/story/scroll-story";
import { UseCases } from "@/features/home/use-cases";
import "@/features/home/home.css";

export function HomeContent() {
  return (
    <div
      id="top"
      data-page="home"
      className="dark min-h-svh overflow-x-clip bg-background text-foreground"
    >
      <HomeHeader />
      <main>
        <ScrollStory />
        <FreightDesign />
        <UseCases />
        <Ending />
      </main>
      <HomeFooter />
    </div>
  );
}
