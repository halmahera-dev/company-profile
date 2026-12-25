import { HomeFooter } from "@/features/home/home-footer";
import { HomeHeader } from "@/features/home/home-header";

import "./home.css";

/** The header, footer and page width that the home page and the use cases page share. */
export function HomeShell({
  currentPage,
  children,
}: {
  currentPage?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      id="top"
      data-page="home"
      className="min-h-svh overflow-x-clip bg-background text-foreground"
    >
      <HomeHeader currentPage={currentPage} />
      <main>{children}</main>
      <HomeFooter />
    </div>
  );
}
