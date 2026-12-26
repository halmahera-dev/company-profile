# DESIGN.md

The Paper file "Halmahera Design System" is the source. Change the design there, then bring the code and this file up to date.

Live showcase: `/design-system` in `apps/web`. Design tokens live in `packages/ui/src/styles/globals.css`. When they change, update this file in the same change.

This file maps the Halmahera design language to CSS tokens. The values match `packages/ui/src/styles/globals.css`. Dark is the source scheme. Light is warm cream paper `#f2f1ed` on every page. The app defaults to dark.

## 1. Character

- **Quiet by default.** Near-black surfaces in dark, warm cream paper in light, and an 8% hairline. Color is data, not decoration.
- **One rose accent.** Rose marks state, focus, and small highlights. The main action is an ink pill.
- **Pills for controls, 12px for panels.** Buttons, badges, and nav links are pills. Cards, dialogs, and panels are 12px.
- **Flat panels.** A panel sits one step above the page and gets a hairline rim inside its edge. No gradient. Only floating layers cast a shadow.
- **Still motion.** Hover changes color only (160ms). Nothing lifts, grows, or bounces. Nothing animates on scroll, except section headings (each blurs in once when it enters view) and selected content blocks (each rises in once, no blur).
- **Plain type.** Inter at 510 for headings and UI. Geist Mono for IDs and dates. Headings are never bold and never uppercase.

## 2. Color

### Source colors

| Token                | Light                       | Dark                        | Use                       |
| -------------------- | --------------------------- | --------------------------- | ------------------------- |
| `--background`       | `#f2f1ed`                   | `#08090a`                   | Page                      |
| `--card`             | `#f7f7f4`                   | `#0f1011`                   | Panel, dialog, muted fill |
| `--surface-raised`   | `#e9e8e3`                   | `#1f2021`                   | Raised panel, dark menus  |
| `--foreground`       | `#26251e`                   | `#f7f8f8`                   | Ink                       |
| `--body`             | `#45443d`                   | `#d3d4d5`                   | Text on status panels     |
| `--muted-foreground` | `#6b675d`                   | `#8a8f98`                   | Meta and help text        |
| `--brand`            | `oklch(61.5% 0.243 17)`     | `oklch(64.5% 0.246 16.439)` | Rose accent               |
| `--brand-far`        | `oklch(52% 0.245 277)`      | `oklch(58.5% 0.233 277)`    | Indigo end of the light   |
| `--brand-foreground` | `#ffffff`                   | same                        | Text on a rose fill       |
| `--brand-text`       | `oklch(51.4% 0.222 16.935)` | `oklch(71.2% 0.194 13.428)` | Small rose text           |
| `--destructive`      | `#c9372c`                   | `#eb5757`                   | Errors and urgency        |
| `--success`          | `oklch(46% 0.125 255.9)`    | `oklch(74.3% 0.134 255.9)`  | Done. Blue, not green     |
| `--warning`          | `#844b00`                   | `#eb9e49`                   | Needs attention soon      |
| `--chart-1`          | `--brand`                   | same                        | Series 1                  |
| `--chart-2`          | `#5e6ad2`                   | same                        | Series 2                  |
| `--chart-3`          | `#d4a72c`                   | `#f2c94c`                   | Series 3                  |
| `--chart-4`          | `#3d9a6c`                   | `#4cb782`                   | Series 4                  |
| `--chart-5`          | `#3fa7a7`                   | `#83dcdc`                   | Series 5                  |
| `--hair-alpha`       | `8%`                        | same                        | Hairline strength         |

### Derived roles

These mix from the source colors. They live on `:root` and `.dark` so a dark band recomputes them.

| Role                          | Value                                                  |
| ----------------------------- | ------------------------------------------------------ |
| `--info`                      | `--muted-foreground`                                   |
| `--faint-foreground`          | `color-mix(muted-foreground 62%, background)`          |
| `--primary`                   | `color-mix(foreground 92%, background)`                |
| `--primary-foreground`        | `--background`                                         |
| `--secondary`                 | `--surface-raised`                                     |
| `--muted`                     | `--card`                                               |
| `--accent` (quiet hover wash) | `color-mix(foreground 6%, transparent)`                |
| `--border`                    | `color-mix(foreground var(--hair-alpha), transparent)` |
| `--input`                     | `color-mix(foreground 12%, transparent)`               |
| `--rule`                      | `color-mix(foreground 11%, background)`                |
| `--ring`, `--sidebar-primary` | `--brand`                                              |
| `--popover`                   | `--card` in light, `--surface-raised` in dark          |
| `--field`                     | `--card` in light, `--background` in dark              |

Each status (`success`, `warning`, `destructive`, `info`, and `brand`) also has a `-subtle` fill and an `-edge` line. `success`, `warning`, `destructive`, and `brand` have a `-text` color for small text.

Tailwind classes: `bg-brand`, `text-brand-text`, `bg-surface-raised`, `text-faint-foreground`.

**Why rose is `--brand`, not `--accent`:** menus, selects, and comboboxes use `--accent` to highlight the focused item. A rose wash on every menu item is too loud, so `--accent` stays a 6% ink wash and rose has its own token.

### Rules

- Small text needs AA (4.5:1). Use `--brand-text` for small rose text. White on `--brand` is for bold pill labels.
- Rose is for state, focus, links, and small highlights. Do not fill large areas with it.
- The primary action is the ink pill (`--primary`), not rose.
- Red is for urgency and errors only.
- Contrast pairs to check: page, panel, popover, primary pill, brand rose, secondary, muted, raised panel, brand text on page, destructive on page, faint text on page.

## 3. Typography

- **UI and headings:** Inter Variable (`font-sans` and `font-heading`). Fallback: SF Pro Display, system-ui.
- **Data:** Geist Mono (`font-mono`). Fallback: Berkeley Mono, SF Mono, Menlo. Use it for IDs, dates, and figure captions.
- **Weights:** `--font-weight-medium` is 510. `--font-weight-semibold` is 590. Do not use 700.

The type scale is a set of `type-*` utilities in `packages/ui/src/styles/globals.css`. Body copy is the `body` rule. Inter uses `cv05`, `cv10`, `ss07`, and `ss08`. Geist Mono uses `ss01` and `ss08`.

| Token             | Spec                                         | Use                                               |
| ----------------- | -------------------------------------------- | ------------------------------------------------- |
| `type-display-xl` | clamp 48–72px / 1 / 510 / -0.022em, Inter    | Large page hero                                   |
| `type-display`    | clamp 40–64px / 1 / 510 / -0.022em, Inter    | Page hero. Second line in `text-muted-foreground` |
| `type-headline`   | clamp 32–48px / 1 / 510 / -0.022em, Inter    | Section heads                                     |
| `type-title`      | 20px / 1.3 / 590 / -0.014em, Inter           | Card and block titles                             |
| `type-lead`       | clamp 18–24px / 1.33 / 400 / -0.012em, Inter | Intro paragraphs                                  |
| body              | 15px / 1.6 / 400 / -0.011em, Inter           | Body copy                                         |
| `type-body`       | 15px / 24px / -0.011em, Inter                | Text in cards and dialogs                         |
| `type-ui`         | 13px / 20px / -0.01em, Inter                 | Buttons, fields, menu rows, meta, and help text   |
| `type-label-mono` | 11px / 16px / 0.04em, Geist Mono, uppercase  | IDs, dates, figure captions                       |

Buttons use `type-ui` at the default size and `font-medium` (510). `CardTitle` uses `type-title`.

Rules:

- Headings sit at 510 with tight tracking. Titles sit at 590. Body sits at 400.
- Headings are never bold and never uppercase. Uppercase is only for `type-label-mono`.
- A strong run-in phrase uses `font-medium`, not `font-bold`.
- Links in body copy use `text-brand-text` with an underline and `underline-offset-4`.

## 4. Shape

`--radius` is `0.5rem`. Each step is pinned in `@theme inline`. Do not derive the scale from `--radius`.

| Token          | Value | Use                                           |
| -------------- | ----- | --------------------------------------------- |
| `rounded-sm`   | 4px   | Inline code, tags, checkboxes, keys           |
| `rounded-md`   | 8px   | Rows                                          |
| `rounded-lg`   | 8px   | Tooltips                                      |
| `rounded-xl`   | 8px   | Small cards, bubbles                          |
| `rounded-2xl`  | 8px   | Fields, menu rows, alerts                     |
| `rounded-3xl`  | 12px  | Menus, popovers, toasts                       |
| `rounded-4xl`  | 12px  | Cards, dialogs, panels                        |
| `rounded-full` | pill  | Buttons, badges, nav links, switches, avatars |

**Media card:** panel with `rounded-3xl p-3 shadow-card`, image inside with `rounded-2xl aspect-4/3`, title below with `type-title pt-4 px-1`. Hover changes the panel color to `bg-surface-raised`. It does not lift.

## 5. Elevation

Depth is a surface step plus a hairline. Flat panels do not cast a drop shadow.

```css
@theme inline {
  --shadow-card: inset 0 0 0 1px var(--border);
  --shadow-inset: inset 0 0 0 1px var(--border), inset 0 1px 2px var(--edge-shade);
}

@theme {
  --shadow-2xs: 0 0 #0000;
  --shadow-xs: 0 0 #0000;
  --shadow-sm: 0 0 #0000;
  --shadow-md: var(--overlay-shadow);
  --shadow-lg: var(--shadow-md);
  --shadow-xl: var(--shadow-md);
}
```

| Token          | Use                                                |
| -------------- | -------------------------------------------------- |
| `bg-card`      | Panel, one step up from the page                   |
| `shadow-card`  | Flat panels. This is a hairline, not a drop shadow |
| `shadow-inset` | Raised inner panel (`bg-surface-raised`)           |
| `glass`        | Sticky header only                                 |
| `shadow-lg`    | Floating windows and menus                         |

- **Glass:** `packages/ui/src/styles/globals.css`. Background at 84% (`--glass`), `blur(16px) saturate(105%)`, and the secondary button shadow. It turns solid for `prefers-reduced-transparency` and `prefers-contrast: more`. High contrast adds a 1px foreground outline. Buttons never get glass.
- **Blur exception:** the home hero headline uses `blur-in` once on load. Section headings use `blur-in-view` once when they enter view. No other blur.
- **Floating layers** (popovers, menus, dialogs): `shadow-lg`, which has a 12% ink rim. They open in 150ms and close in 100ms. Popovers and menus scale from their trigger (`origin-(--transform-origin)`). Modals stay centered.
- **Bands:** a section can sit on `bg-surface-raised/40`. A sunken group uses `rounded-4xl bg-surface-raised shadow-inset`.

## 6. Layout

- Page content: `mx-auto max-w-6xl px-4 sm:px-8`. That is 1088px of content on a desktop. The home page and the use cases page use the same width through `--home-margin`. Text blocks: `max-w-2xl` or `max-w-4xl`.
- Sections: `py-16`, with `scroll-mt-24` under the sticky header.
- Navigation floats: a pill bar, `sticky top-0`, `px-4 pt-4`, `rounded-full glass`.
- The page header is the only glass surface.

## 7. Components

Components are shadcn/ui on Base UI (style `base-luma`, set in `packages/ui/components.json`). Each one is a file in `packages/ui/src/components/<name>.tsx`. Add more with `bunx shadcn add <name>`, or copy from the `paddy` project, then restyle. We are moving the components from Base UI to UI SDK (`@ui-sdk/react`), one at a time. `navigation-menu` is the first. When you move a component, replace its file and keep its styles on our tokens.

The look lives in the component files, not in global tokens. Fills are flat. Solid buttons have a thin lit rim and a small shadow from the `--button-*` tokens.

### Button

Pill buttons have text only. Do not put arrows or icons inside them. Quiet text links (`variant="link"`) use plain words only, for example "Learn more". Do not use `→`, `•`, or `·` in UI copy. Icon-only buttons (`size="icon*"`) and the loading `Spinner` are allowed.

| Variant       | Use                                       | Look                                                                     |
| ------------- | ----------------------------------------- | ------------------------------------------------------------------------ |
| `default`     | Main action ("Save plan", "Choose plan")  | Ink fill, `shadow-button`. One per group. Hover fades to foreground      |
| `brand`       | Confirm a field action ("Start planting") | Rose fill, `shadow-button-brand`. Hover mixes in 10% page color          |
| `secondary`   | Second action ("Save draft")              | White fill in light, faint white wash in dark, `shadow-button-secondary` |
| `outline`     | Quiet action over a surface               | Transparent, hairline, accent wash on hover                              |
| `ghost`       | Nav links, toolbar actions                | Muted text, accent wash on hover                                         |
| `destructive` | Delete                                    | Red text on a 15% red tint. 25% on hover                                 |
| `link`        | Inline links                              | Muted text. Ink with an underline on hover                               |

The recipe lives in `buttonVariants` (a `cva` call) in `packages/ui/src/components/button.tsx`.

Focus is `ring-3 ring-ring/40`. Press uses the `pressable` utility: scale 0.97 on pointer-down, except when the button opens a popup. Under reduced motion the scale is off and colors still fade. Disabled is `opacity-50`. A disabled button with a `Spinner` is `opacity-70`.

Live showcase: `/buttons` in the app. Every variant, size and state is on that page.

Sizes: `xs` 24px, `sm` 28px, `default` 38px, `lg` 48px, plus matching `icon` sizes. Default and `sm` use 13px type.

### Badge

`h-5 rounded-full text-xs font-medium`, defined in `packages/ui/src/components/badge.tsx` (a `cva` call). Variants: `default`, `brand`, `secondary`, `outline`, `success`, `warning`, `destructive`, `info`, `ghost`, `link`. Status variants use the `-subtle` fill, the `-text` color, and the `-edge` line.

`BadgeMarker` is a 6px square status mark. Always put a word beside it. Square marks are for reading. Round shapes are for pressing.

### Fields

Quiet fields, 36px high, with a 1px line outside the box. Every field uses the `field-control` utility, which draws the hover, focus, and invalid lines. Focus is a rose line and a 4px rose ring at 40%. Invalid is a red line and a 4px red ring at 20%, also while focused. Text is 16px on phones, so iOS does not zoom, and 13px from 768px up.

A field is a label, the control, and either help text (`FieldDescription`) or an error (`FieldError`). Disabled fields use `data-disabled`.

| Control                 | Notes                                                                                                                                       |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Input                   | Placeholder "Field name". States: default, hover, focus, disabled, invalid                                                                  |
| Textarea                | Grows with content. `rounded-2xl`                                                                                                           |
| Select                  | Custom list and `NativeSelect`                                                                                                              |
| Input group             | Icon on the start, meta text on the end                                                                                                     |
| Slider                  | 6px raised track, rose fill, 16px ink thumb. Values are arrays, for example `value={[offset]}`. See `packages/ui/src/components/slider.tsx` |
| Checkbox, radio, switch | Horizontal field: control, label, optional description. A switch that is on is rose                                                         |

### Card

`Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` from `packages/ui/src/components/card.tsx`. The card is `bg-card rounded-4xl shadow-card`. `shadow-card` is the hairline rim only. Spacing follows `--card-spacing`. `size="sm"` is the compact card. No drop shadow.

### Data

- **Table:** wrap in `rounded-4xl bg-card p-2 shadow-card`. Headers are 36px in `type-label-mono`. Rows are 40px. IDs use `font-mono text-xs`. Status uses a badge.
- **Tabs:** pill list. The active trigger is an ink pill.
- **Accordion:** `rounded-4xl bg-card px-6 shadow-card`.
- **Progress, skeleton, avatar group, item:** sit inside a card. Skeletons keep the layout still.
- **Empty:** icon, title, one sentence, one primary button.

### Feedback

Short, friendly messages. Red only when something is wrong. Alerts have `default`, `success`, `warning`, and `destructive` variants. Toasts use `toast.success` and `toast.error`. A pending task shows `Spinner`, a 3 by 3 square loader, next to muted text. Sizes that are a multiple of 11px stay sharp.

### Sidebar

shadcn `Sidebar` in `packages/ui/src/components/sidebar.tsx`. Wrap the app in `SidebarProvider` (`h-svh min-h-0 overflow-hidden`), then `<Sidebar variant="inset" collapsible="icon">` and a `SidebarInset` that scrolls (`overflow-y-auto overscroll-contain`). Pages inside the inset need `w-full` next to `mx-auto max-w-2xl`, because the inset is a flex column.

- **`inset`** (default): the page takes `--sidebar`, the sidebar has no border, and the main area is a `rounded-4xl shadow-card` panel floating inside it.
- **`sidebar`**: a flat sidebar with a hairline divider and an unframed main area.
- Desktop collapses to a 3rem icon rail with Cmd/Ctrl+B or the trigger. It is not resizable. Collapsed items show a tooltip.
- Below 768px the sidebar becomes a left sheet.
- Active item: quiet `--sidebar-accent` fill. Inactive items: flat, with an accent wash on hover. Rows scale to 0.97 on press.
- The page header is `PageHeader` (`min-h-14 shrink-0`, sticky, glass). Keep `shrink-0`, or the flex column squashes it.

### Overlays

Floating layers. Each one opens from a secondary button.

| Overlay      | Content                                                |
| ------------ | ------------------------------------------------------ |
| Dialog       | Title, description, ghost cancel, primary save         |
| Alert dialog | Destructive confirm. The cancel action is the safe one |
| Sheet        | Side panel for detail                                  |
| Popover      | A short fact, with a title                             |
| Menu         | Grouped items. Delete is `variant="destructive"`       |
| Tooltip      | A few words                                            |
| Hover card   | A person or org, with one line of meta                 |

## 8. Motion

Motion values live in `packages/ui/src/styles/globals.css`. Do not write new cubic-bezier values in components.

| Token          | Value                           | Use                                                                     |
| -------------- | ------------------------------- | ----------------------------------------------------------------------- |
| duration       | 160ms                           | Every color fade (the default)                                          |
| `ease-out`     | `cubic-bezier(.23, 1, .32, 1)`  | Color fades and enter/exit                                              |
| `ease-in-out`  | `cubic-bezier(.77, 0, .175, 1)` | Elements that move or resize on screen                                  |
| `pressable`    | scale 0.97, 160ms               | Press feedback on pointer-down                                          |
| `rise-in`      | 630ms, 8px                      | Hero only, once, 60ms stagger                                           |
| `blur-in`      | 630ms, 8px blur                 | Hero headline only, once, 60ms per word                                 |
| `blur-in-view` | 630ms, 8px blur                 | Section headings, once, when they enter view                            |
| `rise-in-view` | 630ms, 8px rise, no blur        | Content blocks, once, when they enter view; the 8px rise uses `rise-in` |

Rules:

- Hover changes color only. Things do not lift, grow, or bounce on hover.
- Nothing animates on scroll, except section headings (`blur-in-view`, once) and selected content blocks (`rise-in-view`, once).
- When a gesture needs JS physics, use a motion spring: `{ type: "spring", bounce: 0, duration: 0.4 }`. Use `bounce: 0.2` only after a flick or throw. Start from the current on-screen value and pass the release velocity.
- Exception: the home hero moon turns toward the cursor, at most ±20°, with the default spring.
- `prefers-reduced-motion`: replace movement with a short fade (`fade-in`, 300ms). Keep color changes.

## 9. Recipes

Build these from tokens and components only.

- **Floating navbar.** `rounded-full glass`. Ghost links. One ink CTA on the end. An item with a panel opens on hover, and the open panel moves to the next item when the cursor does. The home page navbar is in `apps/web/src/features/site/site-header.tsx`.
- **Pricing card.** `Card`, a `type-headline` price, a destructive badge for a short offer, a feature list with rose check icons, a full-width primary button, and a full-width secondary button.
- **Testimonials.** A two-tone `type-headline` (ink line, then `text-muted-foreground`). One `bg-card` card and one `bg-primary` card. Five rose stars, the quote, then an avatar and a name.
- **Sunken panel with media cards.** `rounded-4xl bg-surface-raised shadow-inset`, then the media card pattern from section 4. Horizontal scroll on small screens.
- **Dark band.** A `dark` footer uses the same components on dark tokens. Separate inline links with `size-1.5 rounded-full bg-brand` dots.

## 10. Do and don't

**Do**

- Use the ink pill for the main action. Rose marks state.
- Quiet text links use plain words only. No `→` or `•` in UI copy.
- Separate panels with a hairline, not a shadow.
- Keep one primary button per group.
- Use `type-*` utilities for headings and lead text.

**Don't**

- Don't fill large areas or every button with rose.
- Don't put arrows or icons inside pill buttons.
- Don't use heavy borders or drop shadows on flat panels.
- Don't use bold or uppercase headings.
- Don't animate on hover or on scroll (section headings blur in once, see Motion).
