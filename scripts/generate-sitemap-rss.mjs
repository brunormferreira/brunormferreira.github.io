import fs from 'node:fs';
import path from 'node:path';
import { SITE_URL, readRawPosts, sortByDateDesc } from './lib/posts.mjs';

const SITE_TITLE = 'Bruno Ramires — Senior Frontend Engineer';
const SITE_DESCRIPTION =
  'Senior Frontend Engineer portfolio with 7+ years experience. Angular & React specialist with AI-first workflow.';
const RSS_LOCALE = 'en-us';
const RSS_MAX_ITEMS = 20;

const publicDir = path.join(process.cwd(), 'public');

function readPublishedPosts() {
  const posts = readRawPosts()
    .filter(({ data }) => !data.draft)
    .map(({ slug, locale, data }) => ({
      slug,
      locale,
      title: data.title || '',
      description: data.description || '',
      publishedAt: data.date || '',
      category: data.category || '',
    }));

  return sortByDateDesc(posts);
}

function escapeXml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// ── Sitemap ─────────────────────────────────────────────────────────

function generateSitemap(posts) {
  const latestPostDate = posts[0]?.publishedAt;

  // A post translated to several locales shares one URL.
  const uniquePosts = [...new Map(posts.map((p) => [p.slug, p])).values()];

  const pages = [
    { loc: '/', priority: '1.0', changefreq: 'weekly' },
    {
      loc: '/posts',
      priority: '0.9',
      changefreq: 'weekly',
      lastmod: latestPostDate,
    },
    ...uniquePosts.map((post) => ({
      loc: `/posts/${post.slug}`,
      priority: '0.7',
      changefreq: 'monthly',
      lastmod: post.publishedAt,
    })),
  ];

  const urlEntries = pages
    .map((page) =>
      [
        '  <url>',
        `    <loc>${SITE_URL}${page.loc}</loc>`,
        page.lastmod ? `    <lastmod>${page.lastmod}</lastmod>` : null,
        `    <changefreq>${page.changefreq}</changefreq>`,
        `    <priority>${page.priority}</priority>`,
        '  </url>',
      ]
        .filter(Boolean)
        .join('\n'),
    )
    .join('\n');

  return {
    xml: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`,
    count: pages.length,
  };
}

// ── RSS feed ────────────────────────────────────────────────────────

const toRssDate = (isoDate) => new Date(`${isoDate}T12:00:00Z`).toUTCString();

function generateRssFeed(posts) {
  const feedPosts = posts
    .filter((p) => p.locale === RSS_LOCALE)
    .slice(0, RSS_MAX_ITEMS);

  const items = feedPosts
    .map((post) => {
      const link = `${SITE_URL}/posts/${post.slug}`;
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${toRssDate(post.publishedAt)}</pubDate>
      <description>${escapeXml(post.description)}</description>
      <category>${escapeXml(post.category)}</category>
    </item>`;
    })
    .join('\n');

  // Derived from content (not "now") so regenerating without changes is a no-op diff.
  const lastBuildDate = feedPosts[0]
    ? `\n    <lastBuildDate>${toRssDate(feedPosts[0].publishedAt)}</lastBuildDate>`
    : '';

  return {
    xml: `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_TITLE)}</title>
    <link>${SITE_URL}</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>${RSS_LOCALE}</language>${lastBuildDate}
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`,
    count: feedPosts.length,
  };
}

// ── Run ─────────────────────────────────────────────────────────────

const posts = readPublishedPosts();

const sitemap = generateSitemap(posts);
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap.xml, 'utf8');
console.log(`✓ Generated sitemap.xml (${sitemap.count} URLs)`);

const feed = generateRssFeed(posts);
fs.writeFileSync(path.join(publicDir, 'feed.xml'), feed.xml, 'utf8');
console.log(`✓ Generated feed.xml (${feed.count} items)`);
