import fs from 'node:fs';
import path from 'node:path';
import {
  SUPPORTED_LOCALES,
  readRawPosts,
  sortByDateDesc,
} from './lib/posts.mjs';

const outputFile = path.join(
  process.cwd(),
  'src',
  'app',
  'content',
  'generated',
  'posts.generated.ts',
);

// ── Validation helpers ──────────────────────────────────────────────

function assertDate(value, report) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    report('Missing or invalid "date". Expected YYYY-MM-DD.');
    return null;
  }

  if (Number.isNaN(new Date(`${value}T00:00:00Z`).getTime())) {
    report(`Invalid date value: ${value}`);
    return null;
  }

  return value;
}

function assertString(fieldName, value, report) {
  if (typeof value !== 'string' || !value.trim()) {
    report(`Missing or empty "${fieldName}".`);
    return '';
  }

  return value.trim();
}

function normalizeTags(value, report) {
  if (!value) return [];

  if (!Array.isArray(value)) {
    report('"tags" must be an array.');
    return [];
  }

  return [...new Set(value.map((tag) => String(tag).trim()).filter(Boolean))];
}

function estimateReadTimeMinutes(text) {
  const wordsPerMinute = 200;
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}

// ── Core pipeline ───────────────────────────────────────────────────

function buildPost(raw, errors) {
  const report = (message) => errors.push(`[${raw.fileLabel}] ${message}`);
  const { data, content } = raw;

  if (!content) report('Markdown body is empty.');

  return {
    slug: raw.slug,
    locale: raw.locale,
    title: assertString('title', data.title, report),
    description: assertString('description', data.description, report),
    publishedAt: assertDate(data.date, report),
    category: assertString('category', data.category, report),
    tags: normalizeTags(data.tags, report),
    content,
    readTimeMinutes: estimateReadTimeMinutes(content),
    draft: Boolean(data.draft),
  };
}

function findDuplicateSlugs(posts, errors) {
  for (const locale of SUPPORTED_LOCALES) {
    const seen = new Set();
    for (const post of posts.filter((p) => p.locale === locale)) {
      if (seen.has(post.slug)) {
        errors.push(`[${locale}/${post.slug}] Duplicate slug detected.`);
      }
      seen.add(post.slug);
    }
  }
}

function writeOutput(posts) {
  const cleanPosts = posts.map(({ draft, ...rest }) => rest);

  const fileContent = [
    '// Auto-generated — do not edit manually.',
    '// Run: pnpm run posts:generate',
    '',
    "import { Post } from '../posts.models';",
    '',
    `export const POSTS: ReadonlyArray<Post> = ${JSON.stringify(cleanPosts, null, 2)};`,
    '',
  ].join('\n');

  fs.mkdirSync(path.dirname(outputFile), { recursive: true });
  fs.writeFileSync(outputFile, fileContent, 'utf8');
}

// ── Run ─────────────────────────────────────────────────────────────

const errors = [];
const allPosts = readRawPosts().map((raw) => buildPost(raw, errors));
const published = sortByDateDesc(allPosts.filter((post) => !post.draft));
findDuplicateSlugs(published, errors);

if (errors.length > 0) {
  console.error('\n⚠ Posts validation errors:\n');
  for (const error of errors) console.error(`  ✗ ${error}`);
  console.error('');
  process.exit(1);
}

writeOutput(published);

const draftCount = allPosts.length - published.length;
console.log(
  `✓ Generated ${published.length} post(s)` +
    (draftCount > 0 ? ` (${draftCount} draft(s) skipped)` : '') +
    ' → src/app/content/generated/posts.generated.ts',
);
