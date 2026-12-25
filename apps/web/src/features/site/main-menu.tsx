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

import type { LanguageLink, MenuItem } from "./menu";

export function MainMenu({ items, label }: { items: MenuItem[]; label: string }) {
  const [openItem, setOpenItem] = useState<string | null>(null);

  /** UI SDK keeps a panel open while the cursor rests above it, even on another item. */
  function closePanel() {
    setOpenItem(null);
  }

  return (
    <NavigationMenu
      aria-label={label}
      value={openItem}
      onValueChange={setOpenItem}
      className="max-md:hidden"
    >
      <NavigationMenuList>
        {items.map(function renderItem(item) {
          if (!item.panel) {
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
              <NavigationMenuTrigger aria-current={item.isCurrent || undefined}>
                {item.label}
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                {item.panel.heading && (
                  <p className="px-2.5 pt-2 pb-1 text-xs text-muted-foreground">
                    {item.panel.heading}
                  </p>
                )}
                <ul>
                  {item.panel.links.map(function renderLink(link) {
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
                {item.panel.allLabel && (
                  <div className="mt-1 border-t pt-1">
                    <NavigationMenuLink variant="panel" render={<Link href={item.href} />}>
                      {item.panel.allLabel}
                    </NavigationMenuLink>
                  </div>
                )}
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
  items,
  labels,
  otherLanguage,
}: {
  items: MenuItem[];
  labels: { menu: string; mainMenu: string };
  otherLanguage: LanguageLink;
}) {
  return (
    <NavigationMenu aria-label={labels.mainMenu} openOnHover={false} className="md:hidden">
      <NavigationMenuList>
        <NavigationMenuItem value="menu">
          <NavigationMenuTrigger size="icon" aria-label={labels.menu}>
            <span aria-hidden className="menu-lines" />
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="phone-menu">
              {items.map(function renderLink(item) {
                return (
                  <li key={item.label}>
                    <NavigationMenuLink
                      variant="panel"
                      current={item.isCurrent}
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
                  lang={otherLanguage.locale}
                  hrefLang={otherLanguage.locale}
                >
                  {otherLanguage.name}
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
      <NavigationMenuViewport anchor=".site-header" align="center" sideOffset={8} />
    </NavigationMenu>
  );
}
