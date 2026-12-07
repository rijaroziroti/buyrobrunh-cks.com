/**
 * Download Supabase ROB RUN hero shots and emit 16:9 webp variants for the carousel.
 * Run: node scripts/sync-robrun-hero-images.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const outDir = path.join(root, 'public', 'images', 'hero', 'carousel');
const widths = [512, 640, 960];

/** User-provided rob-run/ SEO media library (Dec 2026). */
const SOURCES = [
  {
    name: 'robrun-supabase-01',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/0e8cac87-34a2-43c4-86a8-b81d9b69148b/1795516772083-zyg5rc-i-showcased-the-best-rob-run-cheats-in-2026-2-12-screenshot.webp',
  },
  {
    name: 'robrun-supabase-02',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/0e8cac87-34a2-43c4-86a8-b81d9b69148b/1795516747312-dk2hjs-i-showcased-the-best-rob-run-cheats-in-2026-1-57-screenshot.webp',
  },
  {
    name: 'robrun-supabase-03',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/17b9a1bf-b085-4c30-aa99-c77f87181cc5/1795459007982-2q6yzr-underground-police-garage-showdown.webp',
  },
  {
    name: 'robrun-supabase-04',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/17b9a1bf-b085-4c30-aa99-c77f87181cc5/1795458977787-urt8n2-suburban-showdown-under-bright-skies.webp',
  },
  {
    name: 'robrun-supabase-05',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/f8fb1df6-697d-4d9b-b239-91326d061bf8/1794936076241-tau2w1-v-ri-kurunczi-niki-these-rob-run-cheats-are-insane-wc2co9dwgeu-1058x595-1m00s.webp',
  },
  {
    name: 'robrun-supabase-06',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1794652122504-5i19bm-robrun-img3.webp',
  },
  {
    name: 'robrun-supabase-07',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1794652114913-sl5fx4-robrun-img2.webp',
  },
];

fs.mkdirSync(outDir, { recursive: true });

for (const file of fs.readdirSync(outDir)) {
  if (file.startsWith('robrun-supabase-') && file.endsWith('.webp')) {
    fs.unlinkSync(path.join(outDir, file));
  }
}

for (const { name, url } of SOURCES) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed ${url}: ${res.status}`);
  const buffer = Buffer.from(await res.arrayBuffer());

  for (const width of widths) {
    const height = Math.round((width * 9) / 16);
    const output = path.join(outDir, width === 960 ? `${name}.webp` : `${name}-${width}.webp`);
    await sharp(buffer)
      .resize(width, height, {
        fit: 'contain',
        background: { r: 9, g: 9, b: 11 },
        position: 'center',
      })
      .webp({ quality: 88, effort: 4 })
      .toFile(output);
    console.log(`Wrote ${path.relative(root, output)} (${width}x${height})`);
  }
  const master = path.join(outDir, `${name}.webp`);
  const explicit960 = path.join(outDir, `${name}-960.webp`);
  if (fs.existsSync(master) && !fs.existsSync(explicit960)) {
    fs.copyFileSync(master, explicit960);
    console.log(`Wrote ${path.relative(root, explicit960)}`);
  }
}

const gameplayOut = path.join(root, 'public', 'images', 'hero', 'robrun-gameplay-shot.png');
await sharp(path.join(outDir, 'robrun-supabase-01.webp')).png({ compressionLevel: 9 }).toFile(gameplayOut);
console.log(`Wrote ${path.relative(root, gameplayOut)}`);

console.log(`Synced ${SOURCES.length} ROB RUN hero images to ${path.relative(root, outDir)}`);