---
title: 'How I Built the Posts Feature in This Portfolio'
description: 'Markdown at build time, a typed index, and URL-driven filters: behind a static Angular blog with no CMS.'
date: '2026-07-24'
category: 'Angular'
tags:
  - Angular
  - Markdown
  - SEO
  - DX
  - Frontend
draft: false
---

## The requirement: write in Markdown without paying for a CMS

This portfolio needed a posts area with no database, no admin panel, and no external service dependency. The rule was simple: write an `.md` file, push it, and the post shows up with SEO, RSS, and a sitemap.

The solution was to treat content as part of the build. Angular consumes a typed index generated from the Markdown files, and publishing happens together with the deploy.

## Content structure

Each locale has its own folder:

```text
public/posts/
├─ pt-br/
│  └─ 2026-12-05-github-pages-angular.md
└─ en-us/
   └─ 2026-12-05-github-pages-angular.md
```

Posts with the same slug in different locales are translations of each other. If there is no translation for the active locale, the post detail falls back to any available version.

Frontmatter is validated at build time:

```yaml
---
title: 'Deploying Angular to GitHub Pages'
description: 'A practical build and deploy guide.'
date: '2026-12-05'
category: 'DevOps'
tags:
  - GitHub Pages
  - Angular
  - CI/CD
draft: false
---
```

## Pipeline: read, validate, generate

The `scripts/generate-posts-index.mjs` script runs on `prestart` and `prebuild`. It uses a shared reader (`scripts/lib/posts.mjs`) that:

1. walks `public/posts/<locale>/`;
2. normalizes CRLF to LF;
3. extracts frontmatter with `gray-matter`;
4. derives the slug from the file name;
5. returns the cleaned body.

Then the generator validates every post:

- non-empty `title`, `description`, and `category`;
- `date` in `YYYY-MM-DD` format;
- `tags` as an array;
- non-empty Markdown body;
- unique slugs per locale.

If anything fails, the build stops with every error listed. That prevents publishing a broken post or one without SEO metadata.

## A typed index, with no Markdown runtime on the client

The result is a generated TypeScript file:

```ts
export const POSTS: ReadonlyArray<Post> = [
  {
    slug: '2026-12-05-github-pages-angular',
    locale: 'en-us',
    title: 'Deploying Angular to GitHub Pages',
    description: 'A practical build and deploy guide.',
    publishedAt: '2026-12-05',
    category: 'DevOps',
    tags: ['GitHub Pages', 'Angular', 'CI/CD'],
    content: '## ...',
    readTimeMinutes: 6,
  },
];
```

The client imports `POSTS` directly. There is no Markdown `fetch`, no runtime parser, and no loading state for content. The bundle only pays for the rendered HTML.

## Filters in the URL, not in global state

The posts list filters by category or tag through the `?tag=` query param. With `withComponentInputBinding`, Angular binds the param directly to an `input()`:

```ts
readonly tag = input<string>();

readonly activeFilter = computed(() => {
  const raw = this.tag()?.trim().toLowerCase();
  if (!raw) return 'all';
  return this.filterOptions().find((o) => o.toLowerCase() === raw) ?? 'all';
});
```

Benefits: deep links, working browser back button, and zero duplicated state. The URL is the source of truth.

## i18n without a library

Locale is a `signal` persisted in `localStorage`, falling back to the browser language. UI strings live in a typed catalog:

```ts
const UI_STRINGS = {
  'pt-br': { all: 'todos', minRead: 'min de leitura', copy: 'copiar' },
  'en-us': { all: 'all', minRead: 'min read', copy: 'copy' },
} as const;
```

Dates are formatted with `Intl.DateTimeFormat` and `timeZone: 'UTC'` to avoid the classic off-by-one-day bug.

## SEO generated from the same source

Sitemap and RSS are not maintained by hand. The `scripts/generate-sitemap-rss.mjs` script reads the same published posts and generates:

- `public/sitemap.xml` with one URL per slug (translations share the same URL);
- `public/feed.xml` with the English posts, ordered by date.

Because the RSS `lastBuildDate` is derived from the most recent post date, regenerating without changes produces a zero diff.

On top of that, every detail page updates `title`, `description`, Open Graph, and canonical tags through `MetaService`.

## Trade-offs

- **Pros:** versioned content, PR review, reproducible builds, zero CMS, static SEO.
- **Cons:** publishing requires a rebuild; there is no native scheduling (you can use a future `date` and filter); editing is not for non-technical people.

For a portfolio and a technical blog, the trade-off is worth it. For a newsroom with dozens of editors, probably not.

## How to publish a post

```bash
pnpm run post:new -- "Deploying Angular to GitHub Pages" --locale en-us
pnpm run posts:generate
pnpm run seo:generate
pnpm start
```

The first command creates the file with frontmatter, today's date, and `draft: true`. Fill in `description`, `category`, and `tags`, write the content, and change it to `draft: false`. The next two commands refresh the index, sitemap, and RSS. During deploy, the workflow repeats generation before the build so nothing is stale.
