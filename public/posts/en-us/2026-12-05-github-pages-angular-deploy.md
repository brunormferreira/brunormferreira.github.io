---
title: "Deploying Angular to GitHub Pages: A Practical Guide"
description: 'From base href to SPA fallback and GitHub Actions: a step-by-step guide to publishing an Angular app on GitHub Pages.'
date: '2026-12-05'
category: 'DevOps'
tags:
  - GitHub Pages
  - Angular
  - GitHub Actions
  - CI/CD
  - Deploy
draft: false
---

## What GitHub Pages does (and does not do)

GitHub Pages serves static files. It does not run Node, host a server, or rewrite routes. That is enough for an Angular SPA as long as you handle two things: `base href` and the route fallback.

## Project site vs. user site

- **User/organization site** (`user.github.io`): published at the root, `base href="/"`.
- **Project site** (`user.github.io/repo`): published in a subfolder, `base href="/repo/"`.

Getting this wrong is the number one cause of a blank page with 404s on JS and CSS assets.

## 1. Build with the correct base href

For a project site:

```bash
pnpm exec ng build --configuration production --base-href /my-repo/
```

If you prefer to pin it in `angular.json`:

```json
{
  "configurations": {
    "production": {
      "baseHref": "/my-repo/"
    }
  }
}
```

With Angular 19 and the `application` builder, the output goes to `dist/<project>/browser`. In the examples below, `cv` is this portfolio's project name; replace it with yours.

## 2. SPA fallback

GitHub Pages looks for a real file for every URL. When you refresh `/posts/my-post`, it finds nothing and returns 404. The fix is to copy `index.html` to `404.html`:

```bash
cp dist/cv/browser/index.html dist/cv/browser/404.html
```

The Angular Router takes over after `index.html` loads. For genuinely unknown routes, your `**` route renders the internal 404 page.

## 3. Disable Jekyll

Pages tries to process the site with Jekyll and ignores files starting with `_` or specific folders. An empty `.nojekyll` file at the artifact root disables it:

```bash
touch dist/cv/browser/.nojekyll
```

## 4. Automate with GitHub Actions

The most reliable approach is to publish through Actions without committing the `dist` folder. The workflow below is the same one used in this portfolio:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: '22'

      - uses: pnpm/action-setup@v4
        with:
          version: 9

      - run: pnpm install --frozen-lockfile
      - run: pnpm run posts:generate
      - run: pnpm run seo:generate

      - name: Build
        shell: bash
        run: |
          OWNER="${{ github.repository_owner }}"
          REPO="${{ github.event.repository.name }}"

          if [ "$REPO" = "$OWNER.github.io" ]; then
            BASE_HREF="/"
          else
            BASE_HREF="/$REPO/"
          fi

          pnpm exec ng build --configuration production --base-href "$BASE_HREF"

      - run: cp dist/cv/browser/index.html dist/cv/browser/404.html
      - run: touch dist/cv/browser/.nojekyll

      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist/cv/browser

  deploy:
    environment:
      name: github-pages
      url: ${{ github.event.repository.homepage }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - uses: actions/deploy-pages@v4
```

The parts that usually break:

- `permissions` needs `pages: write` and `id-token: write`.
- The deploy job needs `environment: github-pages`.
- The artifact `path` must be the folder containing `index.html` (with Angular 19, `dist/<project>/browser`).
- Use `--frozen-lockfile` for reproducible builds.

## 5. Enable Pages in the repository

Go to **Settings → Pages** and select **Source: GitHub Actions**. After the first push to `main`, follow the run under **Actions**. The URL appears in the `github-pages` environment.

## Custom domain

With your own domain:

1. Create a `CNAME` file in the artifact with the domain (e.g. `www.yourdomain.com`).
2. Configure DNS: `CNAME` to `user.github.io` or `A` records to the Pages IPs.
3. In **Settings → Pages**, enter the domain and enable **Enforce HTTPS**.

## Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Blank page and 404s on `.js` | wrong `base href` | use `--base-href /repo/` |
| 404 when refreshing a route | missing `404.html` | copy `index.html` |
| Missing CSS/images | absolute paths without base | use relative paths or the correct `base href` |
| Deploy fails with 403 | workflow permissions | add `pages: write` and `id-token: write` |
| Old site still live | cache/CDN | check the run and hard refresh |
| Jekyll ignoring files | missing `.nojekyll` | create it in the artifact |

## Checklist

- [ ] Correct `base href` for the site type
- [ ] `404.html` generated from `index.html`
- [ ] `.nojekyll` present
- [ ] Workflow with Pages permissions
- [ ] Source set to GitHub Actions
- [ ] HTTPS enabled (and CNAME if using a custom domain)

With these steps, deploy becomes a consequence of `git push`: build, artifact, and publish without a `gh-pages` branch or a committed `dist`.
