import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const minutesBySlug = {
  'cheat-codes': 19,
  'console-tips': 11,
  'use-codes': 8,
  'console-cmds': 14,
  'lite-vs-pro': 7,
  script: 16,
  esp: 12,
  fov: 6,
  skins: 9,
  'security-patch': 18,
  hwid: 13,
  'buy-guide': 10,
  bones: 15,
  'security-error': 8,
  external: 17,
  'stream-proof': 7,
  'robrun-esp-explained': 14,
  'robrun-wallhack-guide': 11,
  'robrun-modes-guide': 6,
  'hero-scripts-combos': 19,
  'compare-robrun-hacks': 12,
  'script-limits': 16,
  'robrun-hacks-features': 18,
  'portal-troubleshooting': 13,
  'lite-first-week': 9,
  'ranked-casual-presets': 15,
  'obs-stream-checklist': 11,
  'loader-update-habits': 17,
  'compare-before-checkout': 8,
};

const postsPath = path.join(ROOT, 'src/data/blog/posts.ts');
let text = fs.readFileSync(postsPath, 'utf8');
for (const [slug, min] of Object.entries(minutesBySlug)) {
  const re = new RegExp(
    `(slug:\\s*["']${slug.replace(/-/g, '\\-')}["'][\\s\\S]*?readTime:\\s*["'])[^"']+(["'])`,
    'g',
  );
  text = text.replace(re, `$1${min} min read$2`);
}
fs.writeFileSync(postsPath, text, 'utf8');
console.log('Updated read times for', Object.keys(minutesBySlug).length, 'posts (max 19 min).');