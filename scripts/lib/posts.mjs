import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export const SUPPORTED_LOCALES = ['pt-br', 'en-us'];
export const SITE_URL = 'https://brunormferreira.github.io';
export const POSTS_DIR = path.join(process.cwd(), 'public', 'posts');

export function toSlug(fileName) {
  return fileName
    .replace(/\.md$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Reads every markdown file under public/posts/<locale>/ and returns
 * the raw frontmatter + normalized (LF, trimmed) body for each one.
 */
export function readRawPosts() {
  if (!fs.existsSync(POSTS_DIR)) return [];

  return SUPPORTED_LOCALES.flatMap((locale) => {
    const localeDir = path.join(POSTS_DIR, locale);
    if (!fs.existsSync(localeDir)) return [];

    return fs
      .readdirSync(localeDir)
      .filter((name) => name.toLowerCase().endsWith('.md'))
      .map((fileName) => {
        const raw = fs.readFileSync(path.join(localeDir, fileName), 'utf8');
        const { data, content } = matter(raw.replace(/\r\n?/g, '\n'));

        return {
          fileLabel: `${locale}/${fileName}`,
          slug: toSlug(fileName),
          locale,
          data,
          content: content.trim(),
        };
      });
  });
}

export function sortByDateDesc(posts) {
  return [...posts].sort((a, b) =>
    (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''),
  );
}
