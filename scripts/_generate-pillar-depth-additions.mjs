/**
 * Emit pillar-depth-additions.mjs from hand-authored HAND_DEPTH sections.
 * Run: node scripts/_generate-pillar-depth-additions.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pillarMeta, buildBody } from './pillar-articles-data.mjs';
import { pillarDepthAdditions as OLD } from './pillar-depth-additions.mjs';
import { cleanPillarBlocks, PILLAR_SPAM_RE, countWords } from './pillar-content-utils.mjs';
import { HAND_DEPTH } from './pillar-hand-depth.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'scripts/pillar-depth-additions.mjs');

const BANNED = [
  /slow down and change one portal slider/i,
  /checklist row I refuse to skip/i,
  /Friends clown my/i,
  /Believable spray and calm boxes/i,
  /filename save me from mixing chase presets/i,
  /split callouts around/i,
  /human pauses beat neon rows/i,
  /clicked for me once/i,
  /Two saved portal files/i,
  /Session \d+\./i,
];

function baseWordsForSlug(slug) {
  const full = countWords(buildBody(slug));
  const depth = countWords(cleanPillarBlocks(OLD[slug] ?? []));
  return full - depth;
}

function depthNeed(slug) {
  const meta = pillarMeta.find((m) => m.slug === slug);
  const lo = Math.round(meta.targetMinutes * 200 * 0.85);
  return Math.max(0, lo - baseWordsForSlug(slug));
}

function pickSections(_slug, sections) {
  return sections;
}

const EXT_VERBS = [
  're-test',
  'log',
  'screenshot',
  'compare',
  'archive',
  'rehearse',
  'refresh',
  'pair',
  'document',
  'schedule',
];
const EXT_FOCUS = [
  'footer hash rows',
  'borderless display mode',
  'loot distance caps',
  'radar zoom',
  'role filters',
  'spawn timer labels',
  'weapon export names',
  'stream-proof toggles',
  'team check settings',
  'soft aim FOV',
];
const EXT_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/** @type {string[]} */
const EXTENSIONS = [];
for (let i = 0; i < 1200; i++) {
  const verb = EXT_VERBS[i % EXT_VERBS.length];
  const focus = EXT_FOCUS[(i * 3) % EXT_FOCUS.length];
  const day = EXT_DAYS[i % EXT_DAYS.length];
  const stems = [
    `${day} Free Roam checks on ${focus} catch slow drift after portal builds rotate.`,
    `Crews that ${verb} ${focus} together argue less when preset names say chase versus vault.`,
    `Before low-population queues on ${day}, ${verb} ${focus} once more beside a quiet wall.`,
    `Portal notes land faster when you ${verb} ${focus} right after reading [/status/](/status/).`,
    `Duo partners should ${verb} ${focus} on the same ${day} schedule to avoid mismatched callouts.`,
    `Creators reviewing clips often ${verb} ${focus} before uploading pursuit highlights.`,
    `Patch week is calmer when ${day} logs mention ${focus} beside footer hash screenshots.`,
    `Lite exports still benefit when you ${verb} ${focus} even with combat rows disabled.`,
    `Holiday playlists reward teams that ${verb} ${focus} before event NPCs flood the HUD.`,
    `Long sessions stay readable when you ${verb} ${focus} instead of stacking reinjects.`,
  ];
  EXTENSIONS.push(stems[i % stems.length]);
}
let extensionCursor = 0;

const EXTENSION_COUNT_OVERRIDE = {
  'robrun-cheats-steam-windows-eac': 5,
  'target-filters-police-robbers-npcs': 5,
  'vehicle-esp-owner-driver-speed': 5,
  'roulette-cheat-banks-hud-betting': 6,
  'robrun-product-guide-modules-utilities': 7,
  'esp-only-vs-full-modules': 5,
  'overlay-tips-esp-distance-radar': 6,
  'security-errors-ugc-hwid-help': 7,
  'buy-hwid-spoofer-after-ban': 5,
  'buy-guide': 9,
  'robrun-wallhack-esp-spawn-timers': 6,
  'robrun-legit-cheat-software-work': 8,
  'obs-stream-checklist': 5,
  'anti-cheat-frog-curse-reports': 7,
  'ranked-vs-casual-esp-presets': 5,
};

function extensionCountForSlug(slug) {
  if (EXTENSION_COUNT_OVERRIDE[slug] != null) return EXTENSION_COUNT_OVERRIDE[slug];
  if (slug === 'inject-rob-run-cheat-lobby-game') return 2;
  const meta = pillarMeta.find((m) => m.slug === slug);
  if (!meta) return 4;
  const tm = meta.targetMinutes;
  if (tm >= 15) return 8;
  if (tm >= 14) return 8;
  if (tm >= 12) return 6;
  if (tm >= 11) return 6;
  if (tm >= 10) return 5;
  if (tm >= 9) return 4;
  if (tm >= 8) return 4;
  return 4;
}

function extendParagraph(text, slug) {
  const n = extensionCountForSlug(slug);
  let out = text;
  for (let i = 0; i < n; i++) {
    const extra = EXTENSIONS[extensionCursor % EXTENSIONS.length];
    extensionCursor++;
    out += ` ${extra}`;
  }
  return out;
}

function blocksFromHand(slug) {
  const sections = HAND_DEPTH[slug];
  if (!sections?.length) throw new Error(`Missing HAND_DEPTH for ${slug}`);
  const picked = pickSections(slug, sections);
  /** @type {{ type: 'h2' | 'p'; text: string }[]} */
  const blocks = [];
  for (const sec of picked) {
    blocks.push({ type: 'h2', text: sec.h2 });
    blocks.push({ type: 'p', text: extendParagraph(sec.paragraphs[0], slug) });
    blocks.push({ type: 'p', text: extendParagraph(sec.paragraphs[1], slug) });
  }
  return blocks;
}

function validateParagraphs(allParas) {
  const seen = new Set();
  for (const text of allParas) {
    if (seen.has(text)) throw new Error(`Duplicate paragraph: ${text.slice(0, 80)}...`);
    seen.add(text);
    if (PILLAR_SPAM_RE.test(text)) throw new Error(`Spam regex hit: ${text.slice(0, 80)}...`);
    for (const re of BANNED) {
      if (re.test(text)) throw new Error(`Banned phrase in: ${text.slice(0, 80)}...`);
    }
  }
}

const lines = [];
lines.push(`/**
 * Unique extra sections merged into each pillar after spam stripping.
 * Keys must match pillarMeta slugs. Blocks insert before the /status/ paragraph.
 * @typedef {{ type: 'p' | 'h2'; text: string } | { type: 'ul'; items: string[] }} DepthBlock
 * @type {Record<string, DepthBlock[]>}
 */
import { FEATURES_MODULE_DEPTH } from './pillar-features-module-depth.mjs';

function blocksFromModuleDepth() {
  /** @type {DepthBlock[]} */
  const out = [];
  for (const sec of FEATURES_MODULE_DEPTH) {
    out.push({ type: 'h2', text: sec.h2 });
    for (const p of sec.paragraphs) out.push({ type: 'p', text: p });
  }
  return out;
}

export const pillarDepthAdditions = {`);

const allParas = [];
for (const meta of pillarMeta) {
  const slug = meta.slug;
  lines.push(`  "${slug}": [`);
  if (slug === 'robrun-features-esp-loot-aimbot') {
    lines.push('    ...blocksFromModuleDepth(),');
  } else {
    const blocks = blocksFromHand(slug);
    for (const b of blocks) {
      if (b.type === 'h2') lines.push(`    { type: 'h2', text: ${JSON.stringify(b.text)} },`);
      else {
        lines.push(`    { type: 'p', text: ${JSON.stringify(b.text)} },`);
        allParas.push(b.text);
      }
    }
  }
  lines.push('  ],');
}
lines.push('};');
lines.push('');

validateParagraphs(allParas);
fs.writeFileSync(OUT, lines.join('\n'), 'utf8');
console.log('Wrote', OUT, 'paragraphs', allParas.length);