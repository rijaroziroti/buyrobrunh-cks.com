/** Detect auto-generated filler paragraphs that should never ship on the blog. */
export const PILLAR_SPAM_RE =
  /clicked for me once I tested portal preset|Two saved portal files: wider casual chaos|Buyers asking about .* often miss|Free Roam on .* is where I prove|Patch night pushed me back|Duo queue on .* split radar|Session \d+\.\d+ on|is where I slow down and change one portal slider|the checklist row I refuse to skip|Friends clown my .* settings until they watch|Believable spray and calm boxes matter more than max strength|notes in the filename save me from mixing chase presets|split callouts around|drills with human pauses beat neon rows/i;

/** Auto-inserted depth tails — strip from paragraphs before publish. */
const DEPTH_BOILERPLATE_RES = [
  /Holiday playlists reward teams that document role filters before event NPCs flood the HUD\.?\s*/gi,
  /Long sessions stay readable when you schedule stream-proof toggles instead of stacking reinjects\.?\s*/gi,
  /Patch week is calmer when \w+day logs mention team check settings beside footer hash screenshots\.?\s*/gi,
  /Duo partners should archive loot distance caps on the same \w+day schedule to avoid mismatched callouts\.?\s*/gi,
  /Creators reviewing clips often rehearse spawn timer labels before uploading pursuit highlights\.?\s*/gi,
  /\w+day Free Roam checks on footer hash rows catch slow drift after portal builds rotate\.?\s*/gi,
  /Crews that log radar zoom together argue less when preset names say chase versus vault\.?\s*/gi,
  /Before low-population queues on \w+day, screenshot weapon export names once more beside a quiet wall\.?\s*/gi,
  /Portal notes land faster when you compare soft aim FOV right after reading \[\/status\/\]\(\/status\/\)\.?\s*/gi,
  /Lite exports still benefit when you pair borderless display mode even with combat rows disabled\.?\s*/gi,
];

export function stripDepthBoilerplate(text) {
  if (!text) return text;
  let out = text;
  for (const re of DEPTH_BOILERPLATE_RES) {
    out = out.replace(re, '');
  }
  return out.replace(/\s{2,}/g, ' ').trim();
}

export function scrubBoilerplateBlocks(blocks) {
  const out = [];
  for (const b of blocks) {
    if (b.type === 'p' && b.text) {
      const text = stripDepthBoilerplate(b.text);
      if (text.length < 48) continue;
      out.push({ ...b, text });
      continue;
    }
    out.push(b);
  }
  return cleanPillarBlocks(out);
}

export function isSpamParagraph(text) {
  return Boolean(text && PILLAR_SPAM_RE.test(text));
}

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

/** Drop filler paragraphs and orphan h2 headings left behind. */
export function cleanPillarBlocks(blocks) {
  const filtered = blocks.filter((b) => {
    if (b.type === 'p' && isSpamParagraph(b.text)) return false;
    return true;
  });

  const out = [];
  for (let i = 0; i < filtered.length; i++) {
    const b = filtered[i];
    if (b.type === 'h2') {
      let j = i + 1;
      let hasContent = false;
      while (j < filtered.length && filtered[j].type !== 'h2') {
        const inner = filtered[j];
        if (inner.type === 'p' || inner.type === 'ul' || inner.type === 'cta') {
          hasContent = true;
          break;
        }
        j++;
      }
      if (!hasContent) continue;
    }
    out.push(b);
  }
  return out;
}

/** Insert extra blocks immediately before the status paragraph (links to /status/). */
export function insertDepthBeforeStatus(body, extraBlocks) {
  if (!extraBlocks?.length) return body;
  const idx = body.findIndex(
    (b) => b.type === 'p' && b.text && /\[\/status\/\]\(\/status\/\)/.test(b.text),
  );
  if (idx === -1) return [...body, ...extraBlocks];
  return [...body.slice(0, idx), ...extraBlocks, ...body.slice(idx)];
}