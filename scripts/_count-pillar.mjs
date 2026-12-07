import { pillarMeta, buildBody } from './pillar-articles-data.mjs';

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

const slug = process.argv[2];
if (slug) {
  const body = buildBody(slug);
  const trimmed = body.filter((b) => {
    if (b.type === 'h2' && b.text.startsWith('Field notes:')) return false;
    if (b.type === 'p' && b.text.includes("even when last night's JSON felt perfect")) return false;
    return true;
  });
  console.log('full', countWords(body));
  console.log('trimmed', countWords(trimmed));
} else {
  for (const m of pillarMeta) {
    const w = countWords(buildBody(m.slug));
    const lo = Math.round(m.targetMinutes * 200 * 0.85);
    const hi = Math.round(m.targetMinutes * 200 * 1.15);
    const ok = w >= lo && w <= hi;
    console.log(`${ok ? 'OK' : w < lo ? 'LOW' : 'HIGH'}\t${w}\t${lo}-${hi}\t${m.slug}`);
  }
}