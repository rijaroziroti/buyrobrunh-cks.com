/**
 * Replace user-visible "Roblox" wording with Rob Run / neutral PC copy in content sources.
 * Run: node scripts/strip-roblox-branding.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { readdirSync, statSync } from 'node:fs';

const root = process.cwd();

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

const REPLACEMENTS = [
  [/Roblox enforcement/gi, 'platform enforcement'],
  [/ROB RUN Roblox enforcement/gi, 'Rob Run platform patches'],
  [/standalone Roblox PC/gi, 'standalone PC client'],
  [/Roblox PC/gi, 'Windows PC'],
  [/tab back into Roblox/gi, 'tab back into Rob Run'],
  [/launching Roblox/gi, 'launching Rob Run'],
  [/crashes Roblox/gi, 'crashes the game client'],
  [/Roblox inventory/gi, 'in-game inventory'],
  [/Roblox fire rate/gi, 'in-game fire rate'],
  [/Roblox hotfix/gi, 'game hotfix'],
  [/Roblox ships/gi, 'Rob Run ships'],
  [/Roblox shipped/gi, 'the game shipped'],
  [/Roblox updates/gi, 'Rob Run updates'],
  [/after Roblox updates/gi, 'after game updates'],
  [/Roblox settings/gi, 'in-game settings'],
  [/Roblox moderation/gi, 'game moderation'],
  [/on Roblox broadly/gi, 'on live Rob Run servers'],
  [/Roblox verify/gi, 'verify game'],
  [/Never inject during a Roblox update/gi, 'Never inject during a game update'],
  [/One successful inject per Roblox session/gi, 'One successful inject per game session'],
  [/When Roblox updates mid-session/gi, 'When the client updates mid-session'],
  [/Roblox lighting/gi, 'map lighting'],
  [/respect fire rate caps from Roblox/gi, 'respect fire rate caps from the game'],
  [/obey Roblox fire rate/gi, 'obey in-game fire rate'],
  [/Roblox patched/gi, 'Rob Run patched'],
  [/UGC Roblox recovery/gi, 'UGC account recovery'],
  [/Recovery and Roblox enforcement/gi, 'Recovery and enforcement'],
  [/Roblox buyers/gi, 'Rob Run buyers'],
  [/Lite Radar on Roblox/gi, 'Lite Radar on PC'],
  [/Reports, Roblox moderation/gi, 'Reports, game moderation'],
  [/clean Roblox account/gi, 'clean Rob Run account'],
  [/Roblox will ignore/gi, 'moderation will ignore'],
  [/Roblox does not document/gi, 'the platform does not document'],
  [/Roblox anti-cheat/gi, 'platform anti-cheat'],
];

function transform(text) {
  let out = text;
  for (const [re, to] of REPLACEMENTS) {
    out = out.replace(re, to);
  }
  out = out.replace(/\bRoblox\b/g, 'Rob Run');
  out = out.replace(/\broblox\b/g, 'Rob Run');
  return out;
}

const extra = [
  'scripts/pillar-articles-data.mjs',
  'scripts/pillar-hand-depth.mjs',
  'scripts/pillar-depth-additions.mjs',
  'scripts/pillar-features-module-depth.mjs',
].map((f) => path.join(root, f));

const srcFiles = walk(path.join(root, 'src')).filter(
  (f) => (f.endsWith('.ts') || f.endsWith('.astro')) && !f.includes('seoKeywords'),
);

let filesChanged = 0;
for (const full of [...srcFiles, ...extra]) {
  const before = readFileSync(full, 'utf8');
  const after = transform(before);
  if (after !== before) {
    writeFileSync(full, after);
    filesChanged += 1;
  }
}
console.log(`strip-roblox-branding: updated ${filesChanged} file(s)`);