# Bruno Ramires — Portfolio CV

> **Live:** [brunormferreira.github.io](https://brunormferreira.github.io)

Terminal-style portfolio built with **Angular 19** — monospace fonts, typing animations, matrix rain canvas, CRT scanline overlay.

## Stack

- Angular 19 (standalone components)
- Angular Router (`/` and `/posts`)
- SCSS with design tokens
- Canvas API (matrix rain)
- GitHub Actions → GitHub Pages
- Markdown posts + generated TypeScript index

## Project Structure

The app is organized by responsibility and feature domain to keep growth predictable:

```text
src/app/
├─ layout/                     # Global visual shell pieces
│  └─ matrix-rain/
├─ shared/                     # Reusable cross-feature building blocks
│  ├─ components/
│  │  └─ locale-toggle/        # PT | EN switch used by posts pages
│  ├─ directives/
│  └─ services/
│     ├─ locale.service.ts     # Locale signal, UI strings, locale-aware date formatting
│     └─ meta.service.ts       # Title, description, Open Graph and canonical tags
├─ features/                   # Route/domain-oriented modules (posts + 404 are lazy-loaded)
│  ├─ home/
│  │  ├─ home.page.ts          # Route container for '/'
│  │  └─ sections/             # Home-only UI sections (hero, about, etc.)
│  ├─ not-found/
│  │  └─ not-found.page.ts     # Terminal-style 404 for unknown routes
│  └─ posts/
│     ├─ posts.page.ts         # Route container for '/posts'
│     └─ post-detail/
│        └─ post-detail.page.ts # Route container for '/posts/:slug'
└─ content/                    # Typed static content + generated data
  ├─ posts.models.ts           # Post interface + Locale type
  └─ generated/
    └─ posts.generated.ts
```

### Naming conventions

- `*.page.ts`: components used directly by the router (entry points per route).
- `*.component.ts`: composable UI pieces, usually reused or scoped to a feature section.
- `shared/`: framework-agnostic or cross-feature building blocks.
- `layout/`: global shell visuals and app chrome elements.

## Quick Start

```bash
pnpm install
pnpm start        # dev server at localhost:4200
pnpm build:prod   # production build
```

## Posts (DX Workflow)

Posts are Markdown files organized by locale under `public/posts/`. A build-time script parses frontmatter, validates metadata, and generates a typed TypeScript index consumed by the Angular app.

```text
public/posts/
├─ pt-br/   ← Portuguese posts
└─ en-us/   ← English posts
```

### Multilingual support

The app supports **pt-BR** and **en-US** content. Each locale has its own subfolder. The `LocaleService` persists the user's choice in `localStorage` and defaults to the browser language. A **PT | EN** toggle in the posts list and post detail pages switches the active locale (UI labels and dates included) in real time.

Posts with the same slug in different locales are treated as translations of each other. If a translation doesn't exist yet for the active locale, the post detail falls back to any available locale.

The post detail page also shows a reading progress bar, previous/next navigation within the active locale, and a copy button on code blocks.

### Creating a new post

```bash
# Default locale (pt-br)
pnpm run post:new -- "Meu Post"

# Explicit locale
pnpm run post:new -- "My Post" --locale en-us
pnpm run post:new -- "Meu Post" --locale pt-br
```

This creates `public/posts/<locale>/YYYY-MM-DD-my-post-title.md` with a frontmatter template.

### Writing and publishing

1. Open the generated `.md` file
2. Fill in the frontmatter fields:

```yaml
---
title: 'My Post Title'
description: 'One-line summary shown in the posts list'
date: '2026-07-24' # YYYY-MM-DD
category: 'Angular' # Primary category (shown as badge)
tags: # Used for filtering
  - Angular
  - DX
draft: true # true = hidden from the site
---
```

3. Write the post content below the `---` separator (standard Markdown)
4. Set `draft: false` when ready to publish
5. Start the dev server — generation runs automatically:

```bash
pnpm start
```

### What happens under the hood

| Step                        | What runs                                                                                                              | Output                                         |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `pnpm start` / `pnpm build` | `prestart` / `prebuild` hooks run `posts:generate` and `seo:generate` (CI runs both explicitly)                        | `posts.generated.ts`, `sitemap.xml`, `feed.xml` |
| Generation                  | Reads `pt-br/` and `en-us/` subfolders (shared reader in `scripts/lib/posts.mjs`), validates frontmatter, filters drafts, sorts newest-first | Typed `POSTS` array with `locale` and `readTimeMinutes` |
| Validation                  | Checks: title, description, date (YYYY-MM-DD), category, tags (array), non-empty body, unique slugs per locale         | Fails with all errors listed if invalid        |

### Manual generation (optional)

```bash
pnpm run posts:generate
```

### Frontmatter rules

| Field         | Required | Format                                 |
| ------------- | -------- | -------------------------------------- |
| `title`       | Yes      | Non-empty string                       |
| `description` | Yes      | Non-empty string                       |
| `date`        | Yes      | `YYYY-MM-DD`                           |
| `category`    | Yes      | Non-empty string                       |
| `tags`        | No       | Array of strings (empty `[]` is valid) |
| `draft`       | No       | `true` / `false` (defaults to `false`) |

> `locale` is derived automatically from the subfolder name (`pt-br` or `en-us`) — do not add it to frontmatter.

## Deploy

Push to `main` branch → GitHub Actions automatically builds and deploys to GitHub Pages.

## License

MIT
