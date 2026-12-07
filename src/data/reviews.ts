export interface Review {
  id: string;
  name: string;
  handle: string;
  rating: 1 | 2 | 3 | 4 | 5;
  product: string;
  productHref: string;
  title: string;
  body: string;
  date: string;
  verified: boolean;
}

export const reviews: Review[] = [
  {
    id: 'r1',
    name: 'Tyler M.',
    handle: 'gold_grind',
    rating: 5,
    product: 'Rob Run ESP',
    productHref: '/products/robrun-hacks/lite/',
    title: 'I kept dying to lanes I never saw',
    body: 'Lite boxes and spawn alerts were enough. Checked status, paid, portal download worked first try.',
    date: 'Oct 28, 2026',
    verified: true,
  },
  {
    id: 'r2',
    name: 'Jenna W.',
    handle: 'stream_jenna',
    rating: 5,
    product: 'ROB RUN Elite',
    productHref: '/products/robrun-hacks/pro/',
    title: 'OBS stopped picking up my overlay',
    body: 'Streamproof mode did what I needed. Pro aim still looks like mine, and support helped with FOV limits.',
    date: 'Oct 21, 2026',
    verified: true,
  },
  {
    id: 'r3',
    name: 'Omar S.',
    handle: 'jg_gap',
    rating: 5,
    product: 'ROB RUN Elite',
    productHref: '/products/robrun-hacks/pro/',
    title: 'I waited for green before downloading',
    body: 'Watched status after the patch instead of forcing an old loader. New build went in clean Friday night.',
    date: 'Oct 14, 2026',
    verified: true,
  },
  {
    id: 'r4',
    name: 'Hannah L.',
    handle: 'new_robrun_acct',
    rating: 5,
    product: 'HWID Spoofer',
    productHref: '/products/robrun-hacks/hwid-spoofer/',
    title: 'My tower was hardware-flagged, not the account',
    body: 'Same login worked on my laptop, not the desktop. Followed the portal checklist and support fixed it with my order email.',
    date: 'Oct 6, 2026',
    verified: true,
  },
  {
    id: 'r5',
    name: 'Chris D.',
    handle: 'precision_main',
    rating: 4,
    product: 'ROB RUN Elite',
    productHref: '/products/robrun-hacks/pro/',
    title: 'Max sliders made my aim look wrong',
    body: 'Portal default preset looked normal again. Pro already includes Lite ESP, so I did not buy awareness twice.',
    date: 'Sep 29, 2026',
    verified: true,
  },
  {
    id: 'review-6',
    name: 'Priya K.',
    handle: 'skin_flex',
    rating: 5,
    product: 'Skin Changer',
    productHref: '/products/robrun-hacks/unlock-all/',
    title: 'I wanted to try skins before I spent coins',
    body: 'Unlock All is local preview only. Friends still see my real loadout in match.',
    date: 'Sep 22, 2026',
    verified: true,
  },
  {
    id: 'r7',
    name: 'Marco R.',
    handle: 'endless_only',
    rating: 5,
    product: 'Rob Run ESP',
    productHref: '/products/robrun-hacks/lite/',
    title: 'Casual queue nights need a simple HUD',
    body: 'Lite radar and distance tags stay readable. No combat tabs I did not want.',
    date: 'Sep 15, 2026',
    verified: true,
  },
  {
    id: 'r8',
    name: 'Elena V.',
    handle: 'ugc_paperwork',
    rating: 4,
    product: 'UGC Recovery',
    productHref: '/products/robrun-hacks/ugc/',
    title: 'It organized my appeal, not an instant fix',
    body: 'UGC does not undo proprietary anti-cheat by itself. It gave me templates so my appeal was not a messy one-liner.',
    date: 'Sep 8, 2026',
    verified: true,
  },
  {
    id: 'r9',
    name: 'Noah F.',
    handle: 'lite_to_pro',
    rating: 5,
    product: 'ROB RUN Elite',
    productHref: '/products/robrun-hacks/pro/',
    title: 'Upgraded inside the same launcher',
    body: 'Paid for Pro in the portal after a week on Lite. Same app, configs stayed put.',
    date: 'Aug 31, 2026',
    verified: true,
  },
  {
    id: 'r10',
    name: 'Sophie T.',
    handle: 'duo_queue',
    rating: 5,
    product: 'ROB RUN Elite',
    productHref: '/products/robrun-hacks/pro/',
    title: 'I peek less into unwinnable angles',
    body: 'ESP reads help me stop ego pushing blind corners. My duo notices fewer dumb deaths.',
    date: 'Aug 24, 2026',
    verified: true,
  },
  {
    id: 'r11',
    name: 'Derek H.',
    handle: 'patch_anxiety',
    rating: 5,
    product: 'ROB RUN Elite',
    productHref: '/products/robrun-hacks/pro/',
    title: 'Patch day is status, then a practice lobby',
    body: 'I check status, pull the portal build, and run one practice match before ranked.',
    date: 'Aug 17, 2026',
    verified: true,
  },
  {
    id: 'r12',
    name: 'Aisha N.',
    handle: 'first_buyer',
    rating: 5,
    product: 'Rob Run ESP',
    productHref: '/products/robrun-hacks/lite/',
    title: 'First third-party buy, Lite was the right start',
    body: 'Read the buy guide, followed portal setup, Lite worked in practice on night one.',
    date: 'Aug 9, 2026',
    verified: true,
  },
  {
    id: 'r13',
    name: 'Leo P.',
    handle: 'roulette_esp',
    rating: 5,
    product: 'ROB RUN Elite',
    productHref: '/products/robrun-hacks/pro/',
    title: 'Roulette markers saved my ranked runs',
    body: 'Pro stack with chase markers is what I wanted. Status was green before I queued.',
    date: 'Aug 2, 2026',
    verified: true,
  },
  {
    id: 'r14',
    name: 'Maya C.',
    handle: 'cloud_curious',
    rating: 5,
    product: 'Cloud DMA',
    productHref: '/products/robrun-hacks/cloud-dma/',
    title: 'DMA path is separate but onboarding was clear',
    body: 'Not a combat bundle—hardware checklist in the portal matched what support said.',
    date: 'Jul 28, 2026',
    verified: true,
  },
  {
    id: 'r15',
    name: 'Ivan T.',
    handle: 'dual_pc',
    rating: 5,
    product: 'Cloud DMA',
    productHref: '/products/robrun-hacks/cloud-dma/',
    title: 'Second-PC radar is niche but legit',
    body: 'Took longer than Lite install. Worth it for my setup once the card was recognized.',
    date: 'Jul 21, 2026',
    verified: true,
  },
  {
    id: 'r16',
    name: 'Chloe R.',
    handle: 'soft_aim_tune',
    rating: 4,
    product: 'ROB RUN Elite',
    productHref: '/products/robrun-hacks/pro/',
    title: 'Dial back speed assist first week',
    body: 'Default was aggressive for public servers. Lower preset felt natural after night three.',
    date: 'Jul 14, 2026',
    verified: true,
  },
  {
    id: 'r17',
    name: 'Ryan G.',
    handle: 'spoofer_once',
    rating: 4,
    product: 'HWID Spoofer',
    productHref: '/products/robrun-hacks/hwid-spoofer/',
    title: 'Read the HWID page twice—worth it',
    body: 'Almost bought when I only needed verify files. Spoofer worked after real hardware flag.',
    date: 'Jul 8, 2026',
    verified: true,
  },
  {
    id: 'r18',
    name: 'Nina O.',
    handle: 'skin_mirror',
    rating: 4,
    product: 'Skin Changer',
    productHref: '/products/robrun-hacks/unlock-all/',
    title: 'Friends still see default skins',
    body: 'Exactly as described—local preview only. Good for screenshots, not flexing in lobby.',
    date: 'Jul 1, 2026',
    verified: true,
  },
  {
    id: 'r19',
    name: 'Victor L.',
    handle: 'ugc_photos',
    rating: 4,
    product: 'UGC Recovery',
    productHref: '/products/robrun-hacks/ugc/',
    title: 'Screenshot pack helped my appeal',
    body: 'UGC did not auto-unban. Organized timestamps and game IDs the way support asked.',
    date: 'Jun 24, 2026',
    verified: true,
  },
  {
    id: 'r20',
    name: 'Amy Z.',
    handle: 'lite_radar',
    rating: 3,
    product: 'Rob Run ESP',
    productHref: '/products/robrun-hacks/lite/',
    title: 'Radar busy on crowded servers',
    body: 'Lite is fine solo. Weekend lobbies need thinner markers—took a night to tune colors.',
    date: 'Jun 17, 2026',
    verified: true,
  },
  {
    id: 'r21',
    name: 'Colin W.',
    handle: 'patch_waiter',
    rating: 3,
    product: 'ROB RUN Elite',
    productHref: '/products/robrun-hacks/pro/',
    title: 'Yellow status week was frustrating',
    body: 'Not blaming the team—Rob Run patched twice. I sat out until green like the banner said.',
    date: 'Jun 10, 2026',
    verified: true,
  },
  {
    id: 'r22',
    name: 'Jade H.',
    handle: 'dma_questions',
    rating: 3,
    product: 'Cloud DMA',
    productHref: '/products/robrun-hacks/cloud-dma/',
    title: 'Cloud DMA without a card yet',
    body: 'Onboarding docs explain you still need hardware. I paused until the card arrived.',
    date: 'Jun 3, 2026',
    verified: true,
  },
  {
    id: 'r23',
    name: 'Marcus B.',
    handle: 'two_machines',
    rating: 5,
    product: 'ROB RUN Elite',
    productHref: '/products/robrun-hacks/pro/',
    title: 'One license—desktop only for me',
    body: 'Support said one active seat. I picked desktop; laptop uses Lite on a separate sub.',
    date: 'May 27, 2026',
    verified: true,
  },
  {
    id: 'r24',
    name: 'Tara F.',
    handle: 'vod_safe',
    rating: 5,
    product: 'ROB RUN Elite',
    productHref: '/products/robrun-hacks/pro/',
    title: 'Game Capture still needs retests',
    body: 'Stream-proof helped but OBS update brought artifacts back. Re-ran checklist from blog.',
    date: 'May 20, 2026',
    verified: true,
  },
  {
    id: 'r25',
    name: 'Kenji A.',
    handle: 'vpn_loader',
    rating: 2,
    product: 'Rob Run ESP',
    productHref: '/products/robrun-hacks/lite/',
    title: 'VPN plus loader was a bad combo',
    body: 'Latency spikes until I dropped VPN on game PC. Loader fine on a clean route.',
    date: 'May 13, 2026',
    verified: true,
  },
];

export function getReviewStats(items: Review[] = reviews) {
  const count = items.length;
  const sum = items.reduce((acc, r) => acc + r.rating, 0);
  const average = count ? Math.round((sum / count) * 10) / 10 : 0;
  const fiveStar = items.filter((r) => r.rating === 5).length;
  return { count, average, fiveStar, verified: items.filter((r) => r.verified).length };
}

export function getRatingBreakdown(items: Review[] = reviews) {
  const total = items.length || 1;
  return ([5, 4, 3, 2, 1] as const).map((stars) => {
    const count = items.filter((r) => r.rating === stars).length;
    return {
      stars,
      count,
      pct: Math.round((count / total) * 100),
    };
  });
}

export function getReviewProducts(items: Review[] = reviews) {
  return [...new Set(items.map((r) => r.product))];
}

/** Stable pill order on /reviews/ (matches product lineup). */
export const reviewProductFilterOrder = [
  'ROB RUN Elite',
  'HWID Spoofer',
  'Skin Changer',
  'UGC Recovery',
  'Cloud DMA',
] as const;

export function getReviewProductFilters(items: Review[] = reviews) {
  const present = new Set(items.map((r) => r.product));
  return reviewProductFilterOrder.filter((name) => present.has(name));
}