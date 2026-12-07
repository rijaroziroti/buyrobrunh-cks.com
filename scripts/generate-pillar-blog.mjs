/**
 * Generate blog posts, page SEO, and forum guide threads from pillar-articles-data.mjs.
 * Run: node scripts/generate-pillar-blog.mjs
 */
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import {
  pillarMeta,
  buildBody,
  forumThreadForPillar,
} from './pillar-articles-data.mjs';

const CHECKOUT_ROBRUN = 'https://zadeyo.com/go/RIJA?to=%2Fproducts%2Frobrun&sf=zadeyo';
const CHECKOUT_HWID = 'https://zadeyo.com/go/RIJA?to=%2Fproducts%2Fhwid-spoofer&sf=zadeyo';
const CHECKOUT_UGC = 'https://zadeyo.com/go/RIJA?to=%2Fproducts%2Fugc&sf=zadeyo';

function escapeStr(s) {
  return s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function wordsInBlocks(blocks) {
  let n = 0;
  for (const b of blocks) {
    if (b.text) n += b.text.split(/\s+/).filter(Boolean).length;
    if (b.items) {
      for (const item of b.items) n += item.split(/\s+/).filter(Boolean).length;
    }
    if (b.title && b.type === 'cta') n += `${b.title} ${b.text}`.split(/\s+/).filter(Boolean).length;
  }
  return n;
}

/** Technical guides: ~200 words/minute; round to nearest minute, minimum 4. */
function readTimeLabel(blocks) {
  const words = wordsInBlocks(blocks);
  const minutes = Math.max(4, Math.round(words / 200));
  return `${minutes} min read`;
}

function blockToTs(block) {
  if (block.type === 'ul') {
    return `{ type: 'ul', items: [${block.items.map((i) => `'${escapeStr(i)}'`).join(', ')}] }`;
  }
  if (block.type === 'cta') {
    return `{ type: 'cta', title: '${escapeStr(block.title)}', text: '${escapeStr(block.text)}', href: '${escapeStr(block.href)}' }`;
  }
  return `{ type: '${block.type}', text: '${escapeStr(block.text)}' }`;
}

const postsTs = `import type { BlogPostFull } from './types';

/** Keep in sync with src/config/checkout-redirects.mjs (Zadeyo RIJA links). */
const CHECKOUT_ROBRUN = '${CHECKOUT_ROBRUN}';
const CHECKOUT_HWID = '${CHECKOUT_HWID}';
const CHECKOUT_UGC = '${CHECKOUT_UGC}';

/** Rob Run pillar catalog — generated via scripts/generate-pillar-blog.mjs */
export const blogPosts: BlogPostFull[] = [
${pillarMeta
  .map((p) => {
    const body = buildBody(p.slug);
    const readTime = readTimeLabel(body);
    const featured = p.featured ? '\n    featured: true,' : '';
    return `  {
    tag: '${escapeStr(p.tag)}',
    title: '${escapeStr(p.title)}',
    slug: '${p.slug}',
    desc: '${escapeStr(p.desc)}',
    date: '${p.date}',
    readTime: '${readTime}',${featured}
    body: [
      ${body.map(blockToTs).join(',\n      ')}
    ],
  }`;
  })
  .join(',\n')}
];
`;

const SEO_TITLE_SUFFIX = ' | Rob Run';
const SEO_TITLE_MAX = 60;
const SEO_TITLE_OVERRIDES = {
  'inject-rob-run-cheat-lobby-game': 'Inject Rob Run Cheat: Lobby vs In-World',
  'robrun-product-guide-modules-utilities': 'Rob Run Cheats: Modules & Utilities Guide',
  'overlay-tips-esp-distance-radar': 'Rob Run Overlay Tips: ESP Distance & Radar',
};

function pillarSeoTitle(p) {
  const maxBase = SEO_TITLE_MAX - SEO_TITLE_SUFFIX.length;
  let base = SEO_TITLE_OVERRIDES[p.slug] ?? p.title;
  if (base.length > maxBase) base = `${base.slice(0, maxBase - 1)}…`;
  return base;
}

const seoEntries = pillarMeta.map((p) => {
  const title = pillarSeoTitle(p);
  const desc = p.desc.length > 150 ? `${p.desc.slice(0, 147)}…` : p.desc;
  return `  '/blog/${p.slug}/': {
    title: '${escapeStr(title)}${SEO_TITLE_SUFFIX}',
    description: '${escapeStr(desc)}',
    h1: '${escapeStr(p.title)}',
  }`;
});

const seoTs = `import type { PageSeoEntry } from './pageSeoTypes';

/** Per-article SEO for Rob Run pillar blogs. */
export const BLOG_PAGE_SEO: Record<string, PageSeoEntry> = {
${seoEntries.join(',\n')}
};
`;

const forumGuidesTs = `/** Guide Q&A threads aligned to pillar blogs — generated via scripts/generate-pillar-blog.mjs */

interface ForumGuidePost {
  slug: string;
  category: string;
  categoryTone: 'purple' | 'blue' | 'green' | 'orange';
  title: string;
  excerpt: string;
  author: string;
  age: string;
  commentsCount: number;
  upvotes: number;
  flair?: string;
  body: string[];
  comments: { author: string; age: string; score: number; body: string }[];
  sourceTitle?: string;
  sourcePath?: string;
}

function guideDiscussion(input: {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categoryTone: ForumGuidePost['categoryTone'];
  sourceTitle: string;
  sourcePath: string;
  answer: string;
  detail: string;
  tip: string;
  upvotes?: number;
  author?: string;
}): ForumGuidePost {
  const { answer, detail, tip, upvotes = 40, author = 'queue_regular', ...post } = input;
  return {
    ...post,
    excerpt: answer,
    author,
    age: '2 days ago',
    commentsCount: 1,
    flair: 'Guide Q&A',
    upvotes,
    body: [answer, detail],
    comments: [{ author: 'late_night_queue', age: '1 day ago', score: 5, body: tip }],
  };
}

export const forumBlogGuidePosts: ForumGuidePost[] = [
${pillarMeta
  .map((p, i) => {
    const body = buildBody(p.slug);
    const firstP = body.find((b) => b.type === 'p')?.text ?? p.desc;
    const t = forumThreadForPillar(p, firstP);
    return `  guideDiscussion({
    slug: '${escapeStr(t.slug)}',
    title: '${escapeStr(t.title)}',
    excerpt: '${escapeStr(t.excerpt.slice(0, 160))}',
    category: '${escapeStr(t.category)}',
    categoryTone: '${t.categoryTone}',
    sourceTitle: '${escapeStr(p.title)}',
    sourcePath: '/blog/${p.slug}/',
    answer: '${escapeStr(t.answer)}',
    detail: '${escapeStr(t.detail)}',
    tip: '${escapeStr(t.tip)}',
    upvotes: ${Math.max(28, 70 - i)},
  })`;
  })
  .join(',\n')}
];
`;

const root = process.cwd();
writeFileSync(path.join(root, 'src/data/blog/posts.ts'), postsTs);
writeFileSync(path.join(root, 'src/config/pageSeoBlog.ts'), seoTs);
writeFileSync(path.join(root, 'src/data/forumBlogGuides.ts'), forumGuidesTs);

const sample = buildBody('robrun-features-esp-loot-aimbot');
console.log(
  'Generated blog + forum guides. Flagship word count:',
  wordsInBlocks(sample),
  '→',
  readTimeLabel(sample),
);