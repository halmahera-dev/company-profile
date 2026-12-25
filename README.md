# halmahera

Company site for an AI product team in Indonesia. The live site is [halmahera.site](https://halmahera.site).

The app is Next.js 16 on Bun, with React 19, Tailwind 4, and a shared UI package. It deploys to Cloudflare Workers through OpenNext.

## Pages

| Route             | File in `apps/web/src/app`          |
| ----------------- | ----------------------------------- |
| `/`               | `[lang]/page.tsx`                   |
| `/use-cases`      | `[lang]/use-cases/page.tsx`         |
| `/use-cases/[id]` | `[lang]/use-cases/[id]/page.tsx`    |
| `/mark`           | `[lang]/mark/page.tsx`              |
| `/design-system`  | `(internal)/design-system/page.tsx` |
| `/og-source`      | `(internal)/og-source/page.tsx`     |

The first four pages are in English, and in Indonesian under `/id`. `next.config.ts` leads an address without a prefix to the English page. `/og-source` is the source of the share pictures. Search engines skip `/design-system` and `/og-source`. `/team` redirects to `/#about`.

## Setup

You need [Bun](https://bun.sh) 1.3.10 (`packageManager` in the root `package.json`).

```bash
bun install
bun run dev
```

Open [http://localhost:3001](http://localhost:3001).

## Scripts

| Command                    | What it does                                                          |
| -------------------------- | --------------------------------------------------------------------- |
| `bun run dev`              | Start every package dev task. Today that is the site on port 3001     |
| `bun run dev:web`          | Start the web package on port 3001                                    |
| `bun run build`            | Next.js production build                                              |
| `bun run build:cloudflare` | OpenNext build for the Worker                                         |
| `bun run deploy`           | OpenNext build, then `opennextjs-cloudflare deploy`                   |
| `bun run check-types`      | Typecheck every package                                               |
| `bun run lint`             | Run Oxlint                                                            |
| `bun run format:check`     | Report format issues and leave files unchanged                        |
| `bun run check`            | Run Oxlint, then write formatting with Oxfmt                          |
| `bun run test`             | Compare the numbers and sources of the English and Indonesian stories |
| `bun run verify`           | Build, open every page, and save pictures in `apps/web/.verify`       |

Run `bun run check` before you commit.

Two scripts in `apps/web/scripts` draw pictures that contain words. Run `node scripts/build-pictures.mjs http://localhost:3001` from `apps/web` while the site runs, after a change to the share line or the freight pictures. `build-software-engine.mjs` builds the engine drawing of the home story.

`bun run verify` fails when a page has an error, a wrong heading or language link, sideways scroll, too many scripts, Indonesian text that is still English, or text that differs from `apps/web/text`. Use `bun run verify mark` for one page, `--url http://localhost:3001` for a site that already runs, and `--update` to accept new text.

The pre-commit hook runs `bunx lint-staged`. On staged JavaScript and TypeScript it writes formatting and runs Oxlint. On staged JSON, CSS, HTML, Markdown, and YAML it writes formatting.

## Layout

```
halmahera/
├── apps/
│   └── web/          # Next.js site
├── packages/
│   ├── ui/           # Shared components and styles
│   └── config/       # Shared TypeScript config
└── plans/            # Plans for work in progress
```

| Path                                 | Purpose                                                                        |
| ------------------------------------ | ------------------------------------------------------------------------------ |
| `apps/web/next.config.ts`            | Next config. Imports the env schema. Turns on the React Compiler               |
| `apps/web/src/env.ts`                | Env schema. Validates `NODE_ENV` only                                          |
| `apps/web/wrangler.jsonc`            | Worker config. The Worker name is `halmahera-web`                              |
| `packages/ui/src/styles/globals.css` | Design tokens and global styles                                                |
| `packages/ui/components.json`        | shadcn config for shared components. Style is `base-luma`. Icons are Hugeicons |
| `packages/config/tsconfig.base.json` | Shared TypeScript config                                                       |
| `design.md`                          | Design language. Update it in the same change as the tokens                    |

## UI

Change tokens in `packages/ui/src/styles/globals.css`. Shared primitives live in `packages/ui/src/components/*`. App-only components live in `apps/web`.

Add a shared primitive from the repo root:

```bash
npx shadcn@latest add accordion dialog popover sheet table -c packages/ui
```

```tsx
import { Button } from "@halmahera/ui/components/button";
```

For a block that belongs to the site only, run the shadcn CLI from `apps/web`.

## Environment

`apps/web/src/env.ts` uses [t3-env](https://env.t3.gg). Put local values in `apps/web/.env`. `apps/web/.gitignore` ignores `.env*` and allows `.env.example`. The repo has no example file yet.

Add secrets under `server` and `NEXT_PUBLIC_*` values under `client`. List every client key in `experimental__runtimeEnv`. Import `env` from `@/env`. `next.config.ts` imports the schema, so `next dev` and builds fail when a required variable is missing.

Next inlines client values at build time. Set them on the machine that runs `bun run deploy`.

On the Worker, OpenNext copies string vars onto `process.env`. Bindings such as `IMAGES` are objects. Read them with `getCloudflareContext().env` from `@opennextjs/cloudflare`.

## Deploy

Web deploys to Cloudflare Workers with [OpenNext](https://opennext.js.org/cloudflare).

- Local auth: `bunx wrangler login`
- CI auth: `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`
- Deploy: `bun run deploy`

## Related docs

- [design.md](design.md): design language
- [plans/i18n-and-agent-ready.md](plans/i18n-and-agent-ready.md): plan for the Indonesian site

Last reviewed: 26 December 2026.
