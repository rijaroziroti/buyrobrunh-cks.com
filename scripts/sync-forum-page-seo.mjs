/**
 * Keep pageSeoForum.ts aligned with live forum.ts slugs (prune orphans, add missing).
 * Run: node scripts/sync-forum-page-seo.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseSeoFromTs } from './parse-page-seo.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const forumTs = fs.readFileSync(path.join(ROOT, 'src/data/forum.ts'), 'utf8');
const guideTs = fs.readFileSync(path.join(ROOT, 'src/data/forumBlogGuides.ts'), 'utf8');
const slugFrom = (text) =>
  [...new Set([...text.matchAll(/slug:\s*['"]([\w-]+)['"]/g)].map((m) => m[1]).filter((s) => s !== 'string'))];
const liveSlugs = [...new Set([...slugFrom(forumTs), ...slugFrom(guideTs)])].sort();

const existing = parseSeoFromTs('src/config/pageSeoForum.ts');
const byRoute = new Map(existing.map((e) => [e.route, e]));

const NEW_ENTRIES = {
  '/forum/free-roam-smoke-test-online/': {
    title: 'Free Roam smoke test after Online? | Forum',
    description:
      'Thread on smoke-testing ESP in Free Roam after servers return. See inject and status guides before ranked queues.',
    h1: 'After Online returns, do you smoke-test Free Roam first?',
  },
  '/forum/aimbot-crew-friendly-fire/': {
    title: 'Aimbot locking onto crew members? | Forum',
    description:
      'Team filters and FOV on Pro aim rows. Weapon tab guide covers target priority before ranked queues.',
    h1: 'Will the aimbot lock onto my own crew members?',
  },
  '/forum/esp-unloads-mid-match/': {
    title: 'ESP vanished mid-match — what now? | Forum',
    description:
      'When overlays drop mid-round: finish safe, restart loader, check status banner before the next queue.',
    h1: 'What should I do when the ESP unloads in the middle of a match?',
  },
  '/forum/streamproof-obs-discord/': {
    title: 'StreamProof vs OBS and Discord share | Forum',
    description:
      'Stream-proof hides many capture paths, not every Discord share mode. OBS checklist blog for record-to-file tests.',
    h1: 'Does StreamProof hide the menu from OBS and Discord?',
  },
  '/forum/robrun-patch-new-loader/': {
    title: 'Rob Run patch — new loader every time? | Forum',
    description:
      'When ROB RUN changelog touches anti-cheat, wait for green status and matching portal zip before you inject.',
    h1: 'Rob Run updated again today. Do I need a new loader every time?',
  },
  '/forum/esp-flicker-stutter-debug/': {
    title: 'ESP flicker or game stutter — debug | Forum',
    description:
      'Turn off one module per night, check GPU overlay clashes, and retest borderless display on Windows.',
    h1: 'ESP flickers or the game stutters with overlays. Where to start?',
  },
};

for (const [route, entry] of Object.entries(NEW_ENTRIES)) {
  byRoute.set(route, entry);
}

/** Shorten legacy titles that blow SERP limits or overlap blog pillars. */
const TITLE_PATCHES = {
  '/forum/vac-verify-win/': {
    title: 'Verify files fixed anti-cheat init | Forum',
    description:
      'Steam verify files cleared proprietary anti-cheat init for this buyer. Security errors pillar for driver and overlay checks.',
    h1: 'Verify files fixed anti-cheat init — no extra purchase',
  },
  '/forum/vac-errors-vs-ugc-hwid-help/': {
    title: 'UGC appeal screenshots that helped | Forum',
    description:
      'Forum thread on UGC appeal screenshots buyers attached. Links to security-errors pillar and UGC product page.',
    h1: 'UGC appeal — what screenshots actually helped?',
  },
};

for (const [route, patch] of Object.entries(TITLE_PATCHES)) {
  if (byRoute.has(route)) byRoute.set(route, { ...byRoute.get(route), ...patch });
}

/** Guide Q&A threads from forumBlogGuides.ts */
const guideBlocks = [...guideTs.matchAll(
  /slug:\s*'([^']+)'[\s\S]*?title:\s*'((?:\\'|[^'])*)'[\s\S]*?excerpt:\s*'((?:\\'|[^'])*)'/g,
)];
for (const [, slug, rawTitle, rawExcerpt] of guideBlocks) {
  const route = `/forum/${slug}/`;
  if (byRoute.has(route)) continue;
  const titleText = rawTitle.replace(/\\'/g, "'");
  const excerpt = rawExcerpt.replace(/\\'/g, "'");
  let title = titleText.length > 44 ? `${titleText.slice(0, 41)}…` : titleText;
  title = `${title} | Forum`;
  if (title.length > 60) title = `${title.slice(0, 57)}…`;
  const description = excerpt.length > 150 ? `${excerpt.slice(0, 147)}…` : excerpt;
  byRoute.set(route, {
    title,
    description,
    h1: titleText,
  });
}

function esc(s) {
  return s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

const lines = [
  "import type { PageSeoEntry } from './pageSeoTypes';",
  '',
  '/** Hand-written forum thread SEO. Titles ≤60 chars; descriptions ≤150 chars. */',
  'export const FORUM_THREAD_SEO: Record<string, PageSeoEntry> = {',
];

for (const slug of liveSlugs) {
  const route = `/forum/${slug}/`;
  const entry = byRoute.get(route);
  if (!entry) {
    console.warn('WARN: no SEO entry for live thread', route, '— add manually');
    continue;
  }
  lines.push(`  '${route}': {`);
  lines.push(`    title: '${esc(entry.title)}',`);
  lines.push(`    description:`);
  lines.push(`      '${esc(entry.description)}',`);
  lines.push(`    h1: '${esc(entry.h1)}',`);
  lines.push(`  },`);
}

lines.push('};', '');
const outPath = path.join(ROOT, 'src/config/pageSeoForum.ts');
fs.writeFileSync(outPath, lines.join('\n'), 'utf8');
console.log('Wrote', outPath, 'with', liveSlugs.length, 'live forum routes');