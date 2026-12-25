# Indonesian site and agent-ready repo

**Goal.** English stays the default at the URLs it has today. Every public page also exists in Indonesian under `/id`. An agent can change the repo and prove the change without help.

Written on 25 December 2026 at commit `571bc57`. A checked box is done.

## What changes

| Today                                                              | After                                                                     |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| `/id` is one draft page, and its `<html>` tag says `lang="en"`     | `/id`, `/id/use-cases`, `/id/mark`, and the rest, with `lang="id"`        |
| English text sits inside about 20 components                       | Text sits in `content/en.ts` and `content/id.ts` in each feature          |
| A missing translation shows English                                | A missing translation fails the type check                                |
| Two headers, two footers, and features that import from each other | One `site` feature owns the header, footer, and links                     |
| CI checks lint, format, types, and build. Nothing opens a page     | `bun run verify` opens every page in both languages and saves screenshots |
| Rules about comments and names are text, or do not exist           | Lint rules stop the commit                                                |

## Decisions

### Routing: one `[lang]` folder

```
app/
  [lang]/            layout, home, use-cases, use-cases/[id], mark
  (internal)/        design-system, og-source, English only
  global-not-found.tsx
  robots.ts, sitemap.ts
```

`/mark` is rewritten to `/en/mark` on the server, so the visitor still sees `/mark`. `/en/mark` redirects to `/mark`. A route in `[lang]` always exists in both languages, so an agent cannot add a page and forget one.

I built this in a throwaway clone. With `next start`, all pages return 200 with the right `lang`, stay static, and `/en` redirects. The build also showed four things to handle:

- `typedRoutes` no longer accepts `"/"`. All links must go through one helper, `localizePath(path, locale)`, which is the only place that casts to `Route`.
- `app/[lang]/not-found.tsx` gives an empty HTML shell for unknown URLs. Use `global-not-found.tsx` with `experimental.globalNotFound`. It is static and cannot know the language, so it shows both languages.
- `use-cases/[id]` needs `dynamicParams = false`.
- An `opengraph-image` file in `[lang]` gets an address that the rewrite breaks. Keep the share pictures in `public/share`.

**Tested with the OpenNext router:** its own routing code, run on this build, sends each address to the right page. It found one bug: `/` gave a 404 until it got its own rewrite. The full Worker still runs only in CI, and CI must pass before the deploy. If the rewrite fails there, use two root layouts, `(en)` and `(id)/id`, with one thin page file for each language. The content files do not change in that case.

Rejected: `next-intl`, because typed objects cover two languages and four kinds of page with no dependency. Rejected: a redirect based on the browser language, because it makes static pages dynamic and can hide a language from search engines.

### Content: typed plain objects

```ts
export const locales = ["en", "id"] as const;
export type Locale = (typeof locales)[number];
export type Localized<Content> = Record<Locale, Content>;
```

```ts
export const en = { title: "Tell us your question.", stock: "{count} sacks" };
export const id: typeof en = { title: "…", stock: "{count} karung" };
```

- The page reads `params.lang` and passes `locale` down. A server component picks its content. A client component gets only the text it shows, as props, so no visitor downloads both languages.
- Content is data only. React cannot pass functions from server to client components, so use `{count}` and one small `fill` function.
- `use-cases.ts` keeps the facts that do not change with language: id, icon, photo, and source links.
- Numbers use the locale: `1,284` and `1.284`, `4.62° N` and `4,62° LU`.
- Paths stay the same in both languages: `/use-cases/hospitals` and `/id/use-cases/hospitals`.

### Folders: imports go one way

```
app  →  features/{site,home,not-found}  →  features/{use-cases,mark}  →  components, i18n, lib
```

The pages in `app` put `SiteShell` around the content, so no feature imports the header. The menu lists the use cases, so `site` may import `use-cases`. `system-diagrams` moves from `home` to `use-cases`. `no-restricted-imports` checks these directions.

### Agent-ready: strongest guard first

The Grok article ranks guidance in this order: codebase, static analysis, verification, prose, human review. It also says that agents copy the code they see, good or bad. So this plan fixes examples first, then adds checks, and writes prose last.

| Level           | What this plan does                                                                         |
| --------------- | ------------------------------------------------------------------------------------------- |
| Codebase        | Deletes dead code and old docs. One header, one place for text, one way to link             |
| Static analysis | Types find missing translations. Lint blocks comments, capital names, raw text, bad imports |
| Verification    | `bun run verify`, a text snapshot for each page, and a Worker test in CI                    |
| Prose           | A short `AGENTS.md` that has only what a check cannot enforce                               |
| Human review    | You review screenshots and pictures. Helium reviews Indonesian text                         |

### Indonesian text: one writer, one reviewer

- **Writer.** The agent that runs the PR writes the text. It follows the [`bahasa-indonesia-plain`](https://gist.github.com/orepras/3e1ca8974fc51d11825f142fa6a66635) guide.
- **Reviewer.** Gemini Helium at `high` (`antigravity/gemini-helium`, `thought_level=high`) reviews each PR that has Indonesian text. It gets the guide, the English text, the Indonesian text, and the screenshots. It scores the four RASA points and lists each line to fix. It changes no file.
- The writer fixes each finding or says why not. A new Helium review must end with no open finding. If Helium cannot run, the PR waits.
- PR 7 saves the guide in `.agents/skills/bahasa-indonesia-plain/SKILL.md`, so each agent uses the same version.

The guide leaves some choices open, and in some places it differs from the site rules. Use these answers:

| Topic              | Rule for this site                                                                       |
| ------------------ | ---------------------------------------------------------------------------------------- |
| "Kamu" or "Anda"   | "Anda". The buyers are companies, hospitals, and government. The `/id` draft uses it too |
| Dash (—)           | Do not use it. Write two sentences. The English text has none                            |
| Headings           | A heading can end with a period or a question mark, as in English                        |
| Quotes and sources | Keep the exact title and name of a source                                                |
| Facts              | Never add a comparison or a number that is not in the English text                       |

### Your two code rules

I ran both rules on the current code in a trial.

| Rule                      | Check                                                 | Violations today |
| ------------------------- | ----------------------------------------------------- | ---------------- |
| No comments, except JSDoc | A 20-line local oxlint plugin, `halmahera/jsdoc-only` | 158 in 37 files  |
| No `SCREAMING_SNAKE_CASE` | `id-match` with `^(.*[a-z].*\|_\|[A-Z])$`             | 204 in 27 files  |

- JSDoc is allowed only directly above a declaration. Without this limit, agents would write `/**` in place of `/*` inside functions.
- `iso-kit.ts`, `lathe.mjs`, and vendored files in `packages/ui` follow the rules too. Oxlint ignores the `iso` folder today, so PR 3 removes that exception for these two rules.
- Names from outside, such as `NODE_ENV`, stay.
- CSS has no JSDoc. About 104 lines in 9 CSS files have comments. PR 4 removes them, and a short script in `bun run lint` checks CSS.
- The one `oxlint-disable` comment, in `og-source`, moves to `.oxlintrc.json`. After that, no file has a suppression.
- `AGENTS.md` now says "Keep comments short". PR 4 replaces that line.

## Landing order

Each PR below is now one step on `main`, as one or more commits. The owner pushes `main` at the end, and CI must pass before it deploys.

| PR  | Change                                   | Waits for | Your review before merge     |
| --- | ---------------------------------------- | --------- | ---------------------------- |
| 1   | Clean the repo                           | navbar    | No                           |
| 2   | Add `bun run verify` and the Worker test | 1         | No                           |
| 3   | Rename constants to `camelCase`          | 2         | No                           |
| 4   | Remove comments, except JSDoc            | 3         | No                           |
| 5   | Add the `[lang]` routes                  | 4         | No                           |
| 6   | One header, one footer, one-way imports  | 5         | **Yes**, mark and 404 change |
| 7   | Home in Indonesian                       | 6         | No. Helium reviews the text  |
| 8   | Use case list, examples, and diagrams    | 6         | No. Helium reviews the text  |
| 9   | Five long use case stories               | 8         | No. Helium reviews the text  |
| 10  | Mark and 404                             | 6         | No. Helium reviews the text  |
| 11  | Pictures that contain English words      | 7         | **Yes**, pictures            |
| 12  | Open `/id` to search engines             | 7 to 11   | **Yes**, launch              |
| 13  | Shorten `AGENTS.md` and test it          | 12        | No                           |

PRs 7, 8, and 10 touch different folders, so they can run at the same time.

Until PR 12, all `/id` pages keep `noindex`. The language link goes to `/id` until then.

## Checks for every PR

- [ ] **Unit.** `bun run lint`, `bun run format:check`, and `bun run check-types` pass.
- [ ] **Live.** `bun run verify` passes. The PR shows the screenshots of each changed page, at 390 px and 1440 px.
- [ ] **English text.** The English text snapshot does not change, unless the PR says so.
- [ ] **Perf.** The compressed JavaScript of each route is at most 2 kB above this baseline.

Baseline from `next build` at `571bc57`, gzip, all script files that the HTML names:

| Route                  | HTML    | JavaScript |
| ---------------------- | ------- | ---------- |
| `/`                    | 15.3 kB | 287.7 kB   |
| `/use-cases`           | 8.7 kB  | 270.8 kB   |
| `/use-cases/hospitals` | 14.3 kB | 277.4 kB   |
| `/mark`                | 26.1 kB | 216.2 kB   |

---

## PR 1. Clean the repo

- [x] Add `.gitattributes` with `* text=auto eol=lf`. Git now lists more than 100 files as modified, and most have no real change.
- [x] Delete `components/header.tsx`, `components/loader.tsx`, and `team-carousel.tsx`. Nothing imports them.
- [x] Delete the `/team` page, `team-content.tsx`, `section-heading.tsx`, and `reveal.tsx`. Remove `/team` from the sitemap.
- [x] Keep the team assets: the five photos in `public/members` and the data in `team.ts`. The home page still uses that data for search engines.
- [x] Redirect `/team` to `/#about` with a 308, because search engines know the old URL.
- [x] Delete `patchedDependencies` and `patches/`. They target OpenNext 1.20.10, and the lockfile has 1.20.13.
- [x] Delete `docs/site-outline.md`, `docs/hero-spec.md`, `linear-design.md`, and `plans/001` to `plans/010` with `plans/README.md`. They describe an old site. The outline still says "English only".
- [x] Correct the README. It lists 3 routes, and the site has 7 page routes after this PR.

**Result:** `git status` shows only real changes, and no document describes an old site.
**Live:** `bun run build` gives the same route list without `/team`. `/team` returns 308. The deployed home page returns 200 without the patch.

## PR 2. Add `bun run verify`

- [x] Add `apps/web/scripts/verify.mjs` with Playwright. It accepts `--url`, and a route such as `mark` to check one page.
- [x] For each route in the sitemap, check the status, `lang`, `<h1>`, canonical link, and console errors.
- [x] Save screenshots to `.verify/`, ignored by Git. Save visible text to `apps/web/text/en/*.txt`, committed.
- [x] Check the JavaScript size against the baseline table.
- [x] In CI, start the Worker with `wrangler dev` after `build:cloudflare`, and run `verify --url` on it.
- [x] Upload `.verify/` as a CI artifact.

**Result:** one command shows whether the site works. A text change is visible in the diff.
**Live:** break one heading on purpose. `verify` must fail and name the route.

## PR 3. Rename constants to `camelCase`

- [x] Write a codemod with the TypeScript rename API, so imports change too. Stop when a new name already exists in the scope. `WIDTH` to `width` can collide.
- [x] Run it, then set `id-match` to `error`.
- [x] Do not commit the codemod. It lives only in the working notes.

**Live:** the home scroll story, the 404 figure, and the mark look the same in screenshots before and after. These files hold most of the names.

## PR 4. Remove comments, except JSDoc

- [x] Move a comment that explains a declaration into JSDoc. Delete a comment that repeats the code. For the rest, use a clearer name or a named function.
- [x] Read each comment in `play-story.ts`, `opening.ts`, `dots.ts`, and `drawer.tsx` by hand. They have 64 of the 158, and some explain browser problems.
- [x] Add the plugin, the CSS check, and the new `AGENTS.md` lines.

**Live:** the compiled JavaScript is the same before and after for files where only comments changed.

## PR 5. Add the `[lang]` routes

- [x] Add `src/i18n/locales.ts`, `src/i18n/paths.ts`, and `src/i18n/metadata.ts`.
- [x] Move the pages as shown in "Routing". Remove the draft at `/id`.
- [x] Add the rewrite, the `/en` redirect, and `global-not-found.tsx`.
- [x] Set `lang`, `og:locale`, canonical, and `noindex` for `/id`.

**Result:** English pages do not change. Each `/id` route exists.
**Live, on the Worker in CI:** `/`, `/mark`, and `/use-cases/hospitals` return 200 with `lang="en"`. The same paths under `/id` return 200 with `lang="id"`. `/en/mark` returns 308 to `/mark`. `/nope` and `/id/nope` return 404 with real HTML. `/mark.svg` and `/sitemap.xml` return 200.

If the rewrite fails, stop and use the two root layouts.

## PR 6. One header, one footer, one-way imports

- [x] Create `features/site` from `home-shell`, `home-header`, `home-footer`, `main-menu`, `links`, and `contactEmail`.
- [x] Use it on mark and 404. Delete `site-header`, `site-footer`, and `mode-toggle` when nothing imports them. The old footer still promises "A clickable demo in 14 days".
- [x] Move `system-diagrams` to `use-cases`, and `team.ts` to `home`. Then `features/profile` is empty, so delete it.
- [x] Add the `no-restricted-imports` rules.
- [x] Make the language link open the same page in the other language.

**Live:** open and close the menu quickly by mouse, keyboard, and at 390 px. Compare mark and 404 with today.

## PR 7. Home in Indonesian

- [x] Save the writing guide as a skill, with the table of answers above.
- [x] Add `content/en.ts` and `content/id.ts` for `site` and `home`. Include `aria-label`, `alt`, the booking email subject, metadata, and the Organization data.
- [x] Store the opening sentence as parts with an icon name, because the word order changes in Indonesian.
- [x] Give `formatNumber` in `play-story.ts` the locale.
- [x] Turn on `react/jsx-no-literals` for these folders.
- [x] Add a check to `verify`: each text on an `/id` page that is the same as English must be on a short list, such as "Halmahera" and "SATUSEHAT". The lint rule cannot see text in props or objects.
- [x] Delete `indonesian-content.tsx` and `language.ts`.

**Live:** scroll the full story in Indonesian at 320, 390, and 1440 px, in light and dark. No label overlaps, and the header stays on one line. Use the `break-ui` failure list. Record a video of the story.

## PR 8. Use case list, examples, and diagrams

- [x] Split `use-cases.ts` into facts and content.
- [x] Pass text into the five examples and five diagrams as props.
- [x] Use `{count}` in dynamic text. Screen reader announcements are text too.

**Live:** in Indonesian, press through all five examples to the last step and back. No button changes the layout, and the diagrams fit at 320 px. Use the `fix-layout-shift` steps.

## PR 9. Five long use case stories

About 2,300 words. This is the largest writing task.

- [x] Write each story for an Indonesian reader. Do not translate word by word.
- [x] Keep each number, each `[1]` mark, and each link. A unit test compares the numbers, marks, and links of both languages. It allows the locale number format.
- [x] Use one word list everywhere: for example "klaim", "rekam medis", "piutang", "pengepul". The list was not reviewed on its own before the stories. Helium reviews the words together with the finished text.

**Live:** read each `/id/use-cases/*` page at 390 px and 1440 px.

## PR 10. Mark and 404

- [x] Add content files for the mark page, theme buttons, and the bilingual 404.
- [x] Turn on `jsx-no-literals` for all public features.

**Live:** `/id/mark` passes the English text check.

## PR 11. Pictures that contain English words

- [x] `freight-window.webp` and `freight-panel.webp` are full of English. Make Indonesian versions at the same size.
- [x] `software-engine.json` has 10 English labels in its SVG. Take the labels out and draw them from content, so both languages share one drawing.
- [x] Make a new share picture for each language. The current one says "Less orbit. More landing.", which is not on the site now.

**Live:** the software and design stops of the story in Indonesian. The page loads only the pictures of its own language.

## PR 12. Open `/id` to search engines

- [x] Remove `noindex` from `/id`.
- [x] Add `hreflang` for `en`, `id`, and `x-default` to each page and the sitemap. `x-default` points to English.

**Live, on production:** each page and its other language link to each other. `verify --url https://halmahera.site` passes.

## PR 13. Shorten `AGENTS.md` and test it

- [x] Write a map of one screen: where text, routes, tokens, and diagrams live, and which command proves a change.
- [x] Remove each rule that lint, types, or `verify` now enforces. Keep the design rules.
- [ ] Give a new agent one task with no other help: "Add a sixth use case in both languages." It passes when `verify` is green, and it returns screenshots.
      Only the first part ran. With a new id in `UseCaseId` and nothing else, `check-types` names every file that needs the sixth use case.
- [ ] If the agent makes a mistake, fix the code or add a check first. Add prose last.

## Not in this plan

A third language, a translation tool, Cache Components, and Partial Prefetching. None of them helps this goal now.
