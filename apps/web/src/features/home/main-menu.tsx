import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuLinkDescription,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@halmahera/ui/components/navigation-menu";
import Link from "next/link";
import { useState } from "react";

import { type Language } from "@/features/home/language";
import { mainLinks } from "@/features/home/links";

export function MainMenu({ currentPage }: { currentPage?: string }) {
  const [openItem, setOpenItem] = useState<string | null>(null);

  /* UI SDK keeps a panel open while the cursor rests above it, even on another item. */
  const closePanel = () => setOpenItem(null);

  return (
    <NavigationMenu
      aria-label="Main"
      value={openItem}
      onValueChange={setOpenItem}
      className="max-md:hidden"
    >
      <NavigationMenuList>
        {mainLinks.map(function renderItem(item) {
          const isCurrent = item.href === currentPage;

          if (!("panel" in item)) {
            return (
              <NavigationMenuItem key={item.label}>
                <NavigationMenuLink render={<Link href={item.href} />} onPointerEnter={closePanel}>
                  {item.label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            );
          }

          return (
            <NavigationMenuItem key={item.label} value={item.label}>
              <NavigationMenuTrigger aria-current={isCurrent || undefined}>
                {item.label}
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul>
                  {item.panel.map(function renderLink(link) {
                    return (
                      <li key={link.href}>
                        <NavigationMenuLink variant="panel" render={<Link href={link.href} />}>
                          {link.label}
                          <NavigationMenuLinkDescription>
                            {link.description}
                          </NavigationMenuLinkDescription>
                        </NavigationMenuLink>
                      </li>
                    );
                  })}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
      <NavigationMenuViewport />
    </NavigationMenu>
  );
}

export function PhoneMenu({
  currentPage,
  otherLanguage,
}: {
  currentPage?: string;
  otherLanguage: Language;
}) {
  return (
    <NavigationMenu aria-label="Main" openOnHover={false} className="md:hidden">
      <NavigationMenuList>
        <NavigationMenuItem value="menu">
          <NavigationMenuTrigger size="icon" aria-label="Menu">
            <span aria-hidden className="menu-lines" />
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="phone-menu">
              {mainLinks.map(function renderLink(item) {
                return (
                  <li key={item.label}>
                    <NavigationMenuLink
                      variant="panel"
                      current={item.href === currentPage}
                      render={<Link href={item.href} />}
                    >
                      {item.label}
                    </NavigationMenuLink>
                  </li>
                );
              })}
              <li className="mt-1 border-t pt-1 text-muted-foreground">
                <NavigationMenuLink
                  variant="panel"
                  render={<Link href={otherLanguage.href} />}
                  lang={otherLanguage.code}
                  hrefLang={otherLanguage.code}
                >
                  {otherLanguage.name}
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
      <NavigationMenuViewport anchor=".home-header" align="center" sideOffset={8} />
    </NavigationMenu>
  );
}
