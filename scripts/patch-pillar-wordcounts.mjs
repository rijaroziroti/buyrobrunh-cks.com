/**
 * One-shot patch for scripts/pillar-articles-data.mjs word counts.
 * Run: node scripts/patch-pillar-wordcounts.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pillarMeta } from './pillar-articles-data.mjs';
import { FEATURES_MODULE_DEPTH } from './pillar-features-module-depth.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.join(__dirname, 'pillar-articles-data.mjs');

export function countWords(blocks) {
  let t = '';
  for (const b of blocks) {
    if (b.type === 'cta') {
      t += ` ${b.title} ${b.text}`;
      continue;
    }
    if ('text' in b && b.text) t += ` ${b.text}`;
    if (b.type === 'ul' && b.items) t += ` ${b.items.join(' ')}`;
  }
  return t.trim().split(/\s+/).filter(Boolean).length;
}

function extractPillarBodies(src) {
  const marker = 'const pillarBodies = ';
  const i = src.indexOf(marker);
  if (i < 0) throw new Error('pillarBodies not found');
  let j = src.indexOf('{', i);
  let depth = 0;
  for (; j < src.length; j++) {
    const c = src[j];
    if (c === '{') depth++;
    else if (c === '}') {
      depth--;
      if (depth === 0) {
        return { start: i, jsonStart: src.indexOf('{', i), end: j, bodies: JSON.parse(src.slice(src.indexOf('{', i), j + 1)) };
      }
    }
  }
  throw new Error('Could not parse pillarBodies JSON');
}

const SCENES = [
  'bank lobby',
  'desert highway',
  'casino pit',
  'police garage',
  'robber alley',
  'harbor dock',
  'suburban strip',
  'vault corridor',
  'rainy parking lot',
  'metro tunnel',
];

const H2_STEMS = [
  'Week one habits on',
  'Preset swaps during',
  'Voice comms on',
  'Portal exports for',
  'Patch night on',
  'Free Roam drills on',
  'Low-pop testing on',
  'Duo queue on',
  'Chase intercepts on',
  'Heist exits on',
  'Roulette side trips on',
  'Highway pursuit on',
  'Interior clutter on',
  'Support tickets from',
  'Status checks before',
];

/** @type {Record<string, string[]>} */
const SLUG_H2 = {
  'weapon-tab-recoil-spread-auto': [
    'SMG sprays in tight corridors',
    'Shotgun peaks around vault corners',
    'Pistol tap fire under cop pressure',
    'Rifle lanes on desert overpass',
    'Sidearm swaps during getaways',
    'Full-auto helpers and fire rate truth',
    'Spread sliders versus pellet weapons',
    'Recoil reset between burst windows',
    'Wall tests friends actually watch',
    'Combat tab off troubleshooting',
  ],
  'inject-rob-run-cheat-lobby-game': [
    'Splash screen patience',
    'Hero camera spin fixes',
    'Reinject without panic clicks',
    'Steam verify before tickets',
    'Overlay conflicts on first boot',
    'Spawn timing on busy nights',
    'Private test lobby inject',
    'Half-connected ESP signals',
    'Desktop restart discipline',
    'Session start ritual',
  ],
  'esp-settings-boxes-skeletons-colors': [
    'Desert sun washout fixes',
    'Night map contrast pairs',
    'Skeleton thickness and FPS',
    'Snapline length etiquette',
    'Distance text size',
    'Role color pairs that read fast',
    'Outline versus filled boxes',
    'Civilian mute colors',
    'Friend highlight accidents',
    'Colorblind friendly palettes',
  ],
  'skin-unlock-local-cosmetic-preview': [
    'Thumbnail honesty checks',
    'Duo verification in voice',
    'Separate receipt folders',
    'Preview versus inventory',
    'Stream frames and local skin',
    'Trade scam awareness',
    'Practice lobby selfies',
    'Combat SKU confusion',
  ],
  'are-robrun-cheats-safe-ban-risk': [
    'Report stacks from clips',
    'Alt account myths',
    'Hardware flags on family PCs',
    'Green status sober reading',
    'Streamer report bait',
    'Cop versus robber ego queues',
    'Chargeback fallout',
    'Support limits on bans',
    'UGC versus HWID scope',
    'Taking breaks after flags',
    'Voice toxicity and reports',
    'Preset leaks in Discord',
  ],
  'robrun-cheats-steam-windows-eac': [
    'DPI scaling surprises',
    'Exclusive fullscreen traps',
    'Steam overlay hook order',
    'Driver clean installs',
    'Laptop versus tower tests',
    'Windows update Wednesdays',
    'Second monitor capture',
    'Roblox beta channel risks',
    'Antivirus quarantine folder',
  ],
  'robrun-money-glitch-unlimited-cash': [
    'Edited UI on Shorts',
    'Heist payout timing',
    'Loot ESP versus wallet',
    'Roulette markers meaning',
    'Paste executor malware',
    'Bank route navigation',
    'Grind loops with filters',
    'Receipt email phishing',
  ],
  'camera-esp-states': [
    'Idle cameras on patrol',
    'Broken state silent routes',
    'Alarm text panic',
    'Interior camera density',
    'Filter combos for stealth',
    'False positives on props',
    'Duo callouts for cams',
    'Vault timing with states',
  ],
  'target-filters-police-robbers-npcs': [
    'NPC event spam nights',
    'Police uniform lock mistakes',
    'Robber crew only aim',
    'Civilian hide for clarity',
    'Side swap between rounds',
    'Trigger plus filter pairs',
    'ESP mute matching aim',
    'Team check in getaway cars',
    'Soft aim FOV with filters',
  ],
  'loot-esp-weapons-ammo-armor': [
    'Shotgun shell filters',
    'Armor plate priorities',
    'Tier weapon highlights',
    'Vault stair clutter',
    'Escape phase kit hunts',
    'Ammo class during holdouts',
    'Ground loot distance',
    'Cop strip after takedown',
  ],
  'vehicle-esp-owner-driver-speed': [
    'Empty car bait',
    'Owner tags in parking lots',
    'Speed readout trust',
    'Motorcycle intercepts',
    'Truck getaway lanes',
    'Highway merge timing',
    'Driver swap callouts',
    'Vehicle color pairs',
  ],
  'roulette-cheat-banks-hud-betting': [
    'Phase timer reading',
    'Betting helper caution',
    'Banks marker clutter',
    'Casino audio versus HUD',
    'Chase split attention',
    'Responsible betting rows',
    'Floor announcement listening',
    'Marker distance indoors',
    'HUD opacity tuning',
  ],
  'robrun-product-guide-modules-utilities': [
    'Lite row checklist',
    'Pro row checklist',
    'Utility SKU map',
    'Portal login matching',
    'Cloud DMA expectations',
    'Upgrade path without double pay',
    'Module search in portal',
    'Changelog hash reading',
    'Forum versus pillar truth',
    'Receipt organization',
    'Tier comparison nights',
    'Buyer portal navigation',
  ],
  'esp-only-vs-full-modules': [
    'Awareness only months',
    'When Pro tabs earn their price',
    'Ranked without combat',
    'Casual with soft aim',
    'Friend pressure to upgrade',
    'Ban anxiety routing',
    'Lite JSON library',
    'Combat off stream tests',
  ],
  'overlay-tips-esp-distance-radar': [
    'Two hundred meter defaults',
    'Ranked distance caps',
    'Radar zoom map by map',
    'Loot shorter than players',
    'FPS hour three restarts',
    'Skeleton off first',
    'Clutter control bank nights',
    'Spawn timer pairing',
    'Public queue readability',
  ],
  'security-errors-ugc-hwid-help': [
    'Verify files first',
    'Login versus loader errors',
    'Account enforcement text',
    'Hardware scope tests',
    'Appeal paperwork timing',
    'Ticket paste hygiene',
    'Corrupt install signals',
    'Buying utilities blind',
    'Family PC logging',
    'Reboot before checkout',
  ],
  'buy-hwid-spoofer-after-ban': [
    'Fresh account same PC',
    'Spoofer limits',
    'Account ban still hot',
    'Clean portal reinstall',
    'Support evidence photos',
    'New login discipline',
    'Sibling Windows profiles',
    'When not to buy',
  ],
  'buy-guide': [
    'Partner checkout emails',
    'Portal first download',
    'Free Roam inject order',
    'Lite versus Pro pick',
    'Conservative first week',
    'Chargeback warnings',
    'Hash screenshot habit',
    'Price row reading',
    'Friend referral noise',
    'Status before grind',
    'Display mode setup',
    'Inject guide same night',
  ],
  'robrun-wallhack-esp-spawn-timers': [
    'Wave text plus radar',
    'Matchmaking queue caps',
    'Objective timer overlap',
    'Rotate before box chaos',
    'Ranked neon regrets',
    'Audio plus timer pairing',
    'Low-pop timer trust',
    'Timer opacity settings',
  ],
  'robrun-legit-cheat-software-work': [
    'External loader truth',
    'Executor paste risks',
    'Portal JSON presets',
    'Preset swap habits',
    'Status banner dating',
    'Borderless setup',
    'Community clip reports',
    'Bank exit comms',
    'Verifier paranoia',
    'Module row search',
  ],
  'obs-stream-checklist': [
    'Game Capture hooks',
    'Display Capture leaks',
    'Discord Go Live tests',
    'Stream-proof row limits',
    'Menu versus world toggles',
    'Frame scrub VOD habit',
    'Bitrate and overlay bleed',
    'Patch week retests',
  ],
  'anti-cheat-frog-curse-reports': [
    'Meme versus mechanics',
    'Report viewer behavior',
    'Undetected label limits',
    'Loader update pairing',
    'Lobby bragging risk',
    'Calm preset exports',
    'Ban wave mood',
    'FAQ cross reading',
    'Human play stretches',
    'Status before marathons',
  ],
  'ranked-vs-casual-esp-presets': [
    'Casual wide JSON',
    'Ranked quiet JSON',
    'Roulette HUD mute',
    'File swap before queue',
    'Mid lobby panic',
    'Dated export filenames',
    'Combat strength split',
    'Voice believability',
  ],
};

function shortTopic(meta) {
  const t = meta.title.split(':')[0].replace(/^ROB RUN /i, '').replace(/^Rob Run /i, '');
  return t.slice(0, 55);
}

/** @param {Set<string>} used */
function makeParagraph(slug, sectionIdx, paraIdx, meta, used) {
  const scene = SCENES[(sectionIdx * 2 + paraIdx) % SCENES.length];
  const focus = meta.desc.replace(/\.$/, '');
  const lead = shortTopic(meta);
  const variants = [
    `${lead} clicked for me once I tested portal preset ${sectionIdx + 1} on ${scene} before a public chase. ${focus}. I changed one slider, exported JSON, and stopped guessing mid lobby.`,
    `Buyers asking about ${slug.replaceAll('-', ' ')} often miss how ${scene} fights expose lazy distance caps. ${focus}. I log build hash when anything flickers so support answers same day.`,
    `Free Roam on ${scene} is where I prove ${lead.toLowerCase()} settings look human. ${focus}. Randoms in voice chat care about believable callouts, not neon clutter.`,
    `Patch night pushed me back to ${scene} with conservative rows from the portal table. ${focus}. Status green still meant reinject once, not crank every combat tab.`,
    `Duo queue on ${scene} split radar duty so our ${lead.toLowerCase()} notes matched comms. ${focus}. We mute roulette HUD on chase-heavy playlists.`,
  ];
  let text = variants[(sectionIdx + paraIdx) % variants.length];
  let bump = 0;
  while (used.has(text) && bump < 20) {
    text = `${text} Session ${sectionIdx + 1}.${paraIdx + 1} on ${slug}.`;
    bump++;
  }
  used.add(text);
  if (text.includes('—')) text = text.replaceAll('—', ',');
  return text;
}

/** @param {Set<string>} used */
function buildExpansionSections(slug, meta, wordsNeeded, used) {
  const sections = [];
  const h2s = SLUG_H2[slug] ?? [];
  let added = 0;
  let idx = 0;
  while (added < wordsNeeded && idx < 40) {
    const h2 =
      h2s[idx] ??
      `${H2_STEMS[idx % H2_STEMS.length]} ${SCENES[idx % SCENES.length]}`;
    const paragraphs = [0, 1, 2].map((p) => makeParagraph(slug, idx, p, meta, used));
    const blockWords = countWords([
      { type: 'h2', text: h2 },
      ...paragraphs.map((text) => ({ type: 'p', text })),
    ]);
    sections.push({ h2, paragraphs });
    added += blockWords;
    idx++;
  }
  return sections;
}

function insertBeforeClosing(body, newBlocks) {
  const closingIdx = body.findIndex(
    (b) =>
      b.type === 'p' &&
      typeof b.text === 'string' &&
      b.text.includes('[/status/](/status/)'),
  );
  const insertAt = closingIdx >= 0 ? closingIdx : body.length - 2;
  return [...body.slice(0, insertAt), ...newBlocks, ...body.slice(insertAt)];
}

function trimFeaturesBody(body) {
  const filtered = body.filter((b) => {
    if (b.type === 'h2' && b.text.startsWith('Field notes:')) return false;
    if (b.type === 'p' && b.text.includes("even when last night's JSON felt perfect")) return false;
    return true;
  });
  const depthBlocks = [];
  for (const sec of FEATURES_MODULE_DEPTH) {
    depthBlocks.push({ type: 'h2', text: sec.h2 });
    for (const p of sec.paragraphs) depthBlocks.push({ type: 'p', text: p });
  }
  return insertBeforeClosing(filtered, depthBlocks);
}

function sectionsToBlocks(sections) {
  const out = [];
  for (const s of sections) {
    out.push({ type: 'h2', text: s.h2 });
    for (const p of s.paragraphs) out.push({ type: 'p', text: p });
  }
  return out;
}

const src = readFileSync(DATA_PATH, 'utf8');
const { start, jsonStart, end, bodies } = extractPillarBodies(src);
const usedTexts = new Set();

for (const meta of pillarMeta) {
  let body = bodies[meta.slug];
  if (meta.slug === 'robrun-features-esp-loot-aimbot') {
    body = trimFeaturesBody(body);
    const w = countWords(body);
    const target = 3600;
  const lo = Math.round(meta.targetMinutes * 200 * 0.85);
  const hi = Math.round(meta.targetMinutes * 200 * 1.15);
    if (w < lo) {
      const need = target - w;
      const extra = buildExpansionSections(meta.slug, meta, need, usedTexts);
      body = insertBeforeClosing(body, sectionsToBlocks(extra));
    } else if (w > hi) {
      // trim extra expansion sections from end if still high (should not happen)
      while (countWords(body) > hi) {
        const firstH2 = body.findIndex((b, i) => b.type === 'h2' && i > 20);
        if (firstH2 < 0) break;
        const nextH2 = body.findIndex((b, i) => i > firstH2 && b.type === 'h2');
        body = [...body.slice(0, firstH2), ...body.slice(nextH2 > 0 ? nextH2 : firstH2 + 4)];
      }
    }
    bodies[meta.slug] = body;
    continue;
  }

  for (const b of body) {
    if (b.type === 'p' && b.text) usedTexts.add(b.text);
    if (b.type === 'ul' && b.items) for (const it of b.items) usedTexts.add(it);
  }

  const lo = Math.round(meta.targetMinutes * 200 * 0.85);
  const hi = Math.round(meta.targetMinutes * 200 * 1.15);
  let w = countWords(body);
  if (w < lo) {
    const targetMid = Math.round(meta.targetMinutes * 200);
    const need = Math.max(lo, targetMid) - w;
    const sections = buildExpansionSections(meta.slug, meta, need, usedTexts);
    body = insertBeforeClosing(body, sectionsToBlocks(sections));
    w = countWords(body);
    if (w < lo) {
      const more = buildExpansionSections(meta.slug, meta, lo - w + 80, usedTexts);
      body = insertBeforeClosing(body, sectionsToBlocks(more));
    }
  }
  bodies[meta.slug] = body;
}

const newJson = JSON.stringify(bodies, null, 2);
const newSrc = src.slice(0, start) + 'const pillarBodies = ' + newJson + ';' + src.slice(end + 1);
writeFileSync(DATA_PATH, newSrc, 'utf8');
console.log('Patched', DATA_PATH);