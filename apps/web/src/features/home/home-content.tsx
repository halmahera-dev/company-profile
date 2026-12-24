import { Ending } from "@/features/home/ending";
import { HomeShell } from "@/features/home/home-shell";
import { ScrollStory } from "@/features/home/story/scroll-story";
import { UseCases } from "@/features/home/use-cases";

export function HomeContent() {
  return (
    <HomeShell>
      <ScrollStory />
      <UseCases />
      <Ending />
    </HomeShell>
  );
}
