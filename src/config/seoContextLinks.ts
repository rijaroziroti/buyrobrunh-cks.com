import { normalizeSeoPath } from './pageSeo';

export interface SeoContextLink {
  href: string;
  label: string;
}

const LINK_SETS: Record<string, SeoContextLink[]> = {
  '/': [
    { href: '/about/', label: 'Meet the buyrobrunhacks.com store team' },
    { href: '/products/robrun-hacks/', label: ' Rob Run hacks hub' },
    { href: '/products/robrun-hacks/lite/', label: 'ESP and map awareness listing' },
    { href: '/products/robrun-hacks/pro/', label: 'Pro scripts and recoil control macros page' },
    { href: '/blog/esp-settings-boxes-skeletons-colors/', label: 'Player, enemy and name ESP explained' },
    { href: '/blog/robrun-product-guide-modules-utilities/', label: 'How to compare Rob Run hacks before checkout' },
    { href: '/blog/anti-cheat-frog-curse-reports/', label: 'anti-cheat, reports, and undetected labels' },
    { href: '/blog/weapon-tab-recoil-spread-auto/', label: 'Weapon tab and recoil guide' },
    { href: '/blog/buy-guide/', label: '2026 ROB RUN checkout buy guide' },
    { href: '/blog/robrun-features-esp-loot-aimbot/', label: 'Tier features module reference' },
    { href: '/forum/duo-lite-pro-split/', label: 'Forum thread: choosing feature comparison' },
  ],
  '/status/': [
    { href: '/blog/inject-rob-run-cheat-lobby-game/', label: 'Security patch day checklist' },
    { href: '/blog/security-errors-ugc-hwid-help/', label: 'anti-cheat startup error guide' },
    { href: '/support/', label: 'Loader support and tickets' },
    { href: '/products/robrun-hacks/', label: 'Compare combat access and utility options' },
    { href: '/forum/patch-day-status/', label: 'Forum: what to check after patches' },
  ],
  '/faq/': [
    { href: '/about/', label: 'About buyrobrunhacks.com storefront page' },
    { href: '/products/robrun-hacks/', label: 'Rob Run hack feature comparison hub' },
    { href: '/blog/esp-only-vs-full-modules/', label: 'Written Lite versus Pro guide' },
    { href: '/blog/inject-rob-run-cheat-lobby-game/', label: 'Anti-cheat patch-day checklist post' },
    { href: '/support/', label: 'loader support tickets' },
    { href: '/forum/security-errors-ugc-hwid-help/', label: 'Forum thread: Steam proprietary anti-cheat initialize errors' },
  ],
  '/about/': [
    { href: '/brand/', label: 'Brand kit for partners and reviewers' },
    { href: '/products/robrun-hacks/utilities/', label: 'HWID spoofer and UGC utilities hub' },
    { href: '/blog/obs-stream-checklist/', label: 'Stream-proof overlay setup for creators' },
    { href: '/forum/', label: 'Buyer forum Q&A archive' },
    { href: '/reviews/', label: 'Verified purchaser review hub' },
    { href: '/blog/buy-guide/', label: 'Checkout buy guide for combat and utility listings' },
  ],
  '/products/robrun-hacks/': [
    { href: '/products/robrun-hacks/', label: ' Rob Run hacks hub URL' },
    { href: '/products/robrun-hacks/', label: 'ROB RUN scripts shortcut' },
    { href: '/blog/esp-settings-boxes-skeletons-colors/', label: 'Rob Run ESP and map hack guide' },
    { href: '/blog/weapon-tab-recoil-spread-auto/', label: 'ROB RUN weapon tab limits' },
    { href: '/blog/robrun-wallhack-esp-spawn-timers/', label: 'Name and distance ESP, name ESP and equipment tags' },
    { href: '/blog/robrun-product-guide-modules-utilities/', label: 'Best  Rob Run hacks comparison' },
    { href: '/status/', label: 'Rob Run hack status hub' },
    { href: '/blog/inject-rob-run-cheat-lobby-game/', label: ' Rob Run hacks setup' },
    { href: '/blog/anti-cheat-frog-curse-reports/', label: 'Steam proprietary anti-cheat and report risk on matchmaking' },
    { href: '/blog/weapon-tab-recoil-spread-auto/', label: 'Weapon tab and combo presets' },
    { href: '/products/robrun-hacks/cloud-dma/', label: 'ROB RUN DMA cheats option' },
    { href: '/status/', label: 'Live cheat status shortcut' },
    { href: '/setup/', label: 'Cheats setup shortcut' },
  ],
  '/products/robrun-hacks/cloud-dma/': [
    { href: '/products/robrun-hacks/', label: 'Software  Rob Run hacks hub' },
    { href: '/blog/robrun-product-guide-modules-utilities/', label: 'DMA vs external loader comparison framework' },
    { href: '/blog/robrun-features-esp-loot-aimbot/', label: 'ESP, radar and script feature tiers' },
    { href: '/blog/anti-cheat-frog-curse-reports/', label: 'anti-cheat context on ROB RUN' },
  ],
  '/blog/': [
    { href: '/blog/esp-settings-boxes-skeletons-colors/', label: 'Rob Run ESP: player, radar, and ranked presets' },
    { href: '/blog/robrun-wallhack-esp-spawn-timers/', label: 'Name and distance ESP and resource ESP presets' },
    { href: '/blog/weapon-tab-recoil-spread-auto/', label: 'Script features and realistic limits' },
    { href: '/blog/robrun-product-guide-modules-utilities/', label: 'Rob Run hack comparison checklist' },
    { href: '/blog/weapon-tab-recoil-spread-auto/', label: 'Script and recoil control macros setup guide' },
    { href: '/blog/buy-guide/', label: 'combat and utility listings checkout walkthrough' },
    { href: '/blog/robrun-features-esp-loot-aimbot/', label: 'Hack features explained by product' },
    { href: '/products/robrun-hacks/pro/', label: 'Pro product listing' },
    { href: '/forum/free-roam-smoke-test-online/', label: 'Forum thread: pre-install checklist' },
    { href: '/about/', label: 'Meet buyrobrunhacks.com store background' },
  ],
  '/forum/': [
    { href: '/forum/duo-lite-pro-split/', label: 'Choosing an access level — forum discussion' },
    { href: '/forum/esp-radar-basics/', label: 'First-time ESP overlay calibration thread' },
    { href: '/blog/buy-guide/', label: 'Written checkout buy guide article' },
    { href: '/products/robrun-hacks/', label: 'Live feature comparison products hub' },
    { href: '/faq/', label: 'Pre-purchase FAQ answers index' },
  ],
  '/blog/script/': [
    { href: '/blog/bones/', label: 'Weapon target priority profile examples' },
    { href: '/blog/esp-only-vs-full-modules/', label: 'Awareness vs combat feature comparison' },
    { href: '/products/robrun-hacks/pro/', label: 'Pro product and pricing page' },
    { href: '/forum/aim-smoothing-start/', label: 'Smoothing aim settings discussion' },
    { href: '/forum/script-not-magic/', label: 'Recoil control timing drill discussion' },
  ],
  '/blog/buy-guide/': [
    { href: '/blog/inject-rob-run-cheat-lobby-game/', label: 'Portal unlock after payment guide' },
    { href: '/blog/esp-only-vs-full-modules/', label: 'Pro upgrade modules explainer' },
    { href: '/faq/', label: 'Pre-purchase FAQ index page' },
    { href: '/forum/duo-lite-pro-split/', label: 'Forum thread: tier selection advice' },
    { href: '/products/robrun-hacks/', label: 'Live products hub with pricing' },
  ],
  '/blog/robrun-features-esp-loot-aimbot/': [
    { href: '/blog/esp-settings-boxes-skeletons-colors/', label: 'ESP and radar setup guide' },
    { href: '/blog/skin-unlock-local-cosmetic-preview/', label: 'Avatar / cosmetic preview utility breakdown' },
    { href: '/products/robrun-hacks/unlock-all/', label: 'Unlock All cosmetics product page' },
    { href: '/forum/esp-radar-basics/', label: 'ESP overlay calibration discussion' },
    { href: '/forum/esp-distance-filter/', label: 'ESP filter toggles discussion' },
    { href: '/about/', label: 'Meet buyrobrunhacks.com editorial team page' },
  ],
  '/blog/bones/': [
    { href: '/blog/script/', label: 'Pro script buyer configuration guide' },
    { href: '/forum/script-not-magic/', label: 'Per-role recoil drill discussion' },
    { href: '/products/robrun-hacks/pro/', label: 'Pro checkout listing page' },
    { href: '/forum/aim-smoothing-start/', label: 'Aim smoothing presets discussion' },
  ],
  '/blog/cheat-codes/': [
    { href: '/blog/console-cmds/', label: 'ROB RUN settings and keybind reference' },
    { href: '/blog/external/', label: 'External loader versus admin-only tools' },
    { href: '/products/robrun-hacks/lite/', label: 'Lite live-server ESP listing' },
    { href: '/forum/compare-sites-thread/', label: 'Forum: loader setup on live ROB RUN servers' },
    { href: '/forum/duo-lite-pro-split/', label: 'Forum: feature pick before checkout' },
  ],
  '/blog/console-tips/': [
    { href: '/blog/cheat-codes/', label: 'Fake code lists versus loader article' },
    { href: '/blog/fov/', label: 'FOV tuning paired with ESP guide' },
    { href: '/products/robrun-hacks/', label: 'Live upload loader catalog' },
    { href: '/forum/script-not-magic/', label: 'Combo control practice thread' },
    { href: '/blog/buy-guide/', label: '2026 checkout walkthrough article' },
  ],
};

function slugFromPath(path: string): string {
  return path.split('/').filter(Boolean).pop() ?? '';
}

/** Canonical blog pillar per forum thread — reduces forum vs blog cannibalization. */
const FORUM_BLOG_PILLAR: Record<string, SeoContextLink> = {
  'admin-official': { href: '/blog/inject-rob-run-cheat-lobby-game/', label: 'Canonical guide: loader setup after checkout' },
  'after-patch': { href: '/blog/inject-rob-run-cheat-lobby-game/', label: 'Canonical guide: patch day & proprietary anti-cheat status' },
  'aim-smooth': { href: '/blog/weapon-tab-recoil-spread-auto/', label: 'Canonical guide: aimbot & triggerbot settings' },
  'aim-smoothing-start': { href: '/blog/weapon-tab-recoil-spread-auto/', label: 'Canonical guide: soft aim starter settings' },
  'choose-tier': { href: '/blog/esp-only-vs-full-modules/', label: 'Canonical guide: Lite vs Pro comparison' },
  'lite-pro': { href: '/blog/esp-only-vs-full-modules/', label: 'Canonical guide: Lite vs Pro comparison' },
  'lite-or-pro': { href: '/blog/esp-only-vs-full-modules/', label: 'Canonical guide: tier pick before checkout' },
  'lite-upgrade-path': { href: '/blog/esp-only-vs-full-modules/', label: 'Canonical guide: upgrading Lite to Pro' },
  'esp-setup': { href: '/blog/esp-settings-boxes-skeletons-colors/', label: 'Canonical guide: player ESP explained' },
  'esp-include': { href: '/blog/esp-settings-boxes-skeletons-colors/', label: 'Canonical guide: map hack ESP modules' },
  'esp-radar-basics': { href: '/blog/esp-settings-boxes-skeletons-colors/', label: 'Canonical guide: ESP and radar setup' },
  'esp-vs-radar': { href: '/blog/overlay-tips-esp-distance-radar/', label: 'Canonical guide: ESP vs radar overlays' },
  'ext-loader': { href: '/blog/robrun-legit-cheat-software-work/', label: 'Canonical guide: external loader safety' },
  'f1-console': { href: '/blog/inject-rob-run-cheat-lobby-game/', label: 'Canonical guide: post-checkout loader path' },
  'pre-install': { href: '/blog/inject-rob-run-cheat-lobby-game/', label: 'Canonical guide: portal loader setup' },
  'recoil-drill': { href: '/blog/weapon-tab-recoil-spread-auto/', label: 'Canonical guide: Pro aim & recoil tuning' },
  'security-init': { href: '/blog/security-errors-ugc-hwid-help/', label: 'Canonical guide: proprietary anti-cheat errors' },
  'smartscreen-loader': { href: '/blog/security-errors-ugc-hwid-help/', label: 'Canonical guide: loader security blocks' },
  'hwid-check': { href: '/blog/buy-hwid-spoofer-after-ban/', label: 'Canonical guide: HWID spoofer after proprietary anti-cheat ban' },
  'stream-check': { href: '/blog/obs-stream-checklist/', label: 'Canonical guide: stream-proof ESP test' },
  'patch-day-status': { href: '/blog/inject-rob-run-cheat-lobby-game/', label: 'Canonical guide: patch-day status workflow' },
  'patch-wait-time': { href: '/blog/inject-rob-run-cheat-lobby-game/', label: 'Canonical guide: waiting on patch updates' },
  'fov-settings': { href: '/blog/overlay-tips-esp-distance-radar/', label: 'Canonical guide: FOV helper with ESP' },
  'cloud-dma-question': { href: '/blog/robrun-product-guide-modules-utilities/', label: 'Canonical guide: compare cheats & DMA' },
};

function forumContextLinks(path: string): SeoContextLink[] {
  const slug = slugFromPath(path);
  const label = slug.replace(/-/g, ' ');
  const pillar = FORUM_BLOG_PILLAR[slug];
  const defaults: SeoContextLink[] = [
    { href: '/forum/', label: 'Buyer forum Q&A hub index' },
    { href: '/blog/buy-guide/', label: 'Checkout buy guide for all products' },
    { href: '/forum/duo-lite-pro-split/', label: 'Lite versus Pro differences thread' },
    { href: '/forum/free-roam-smoke-test-online/', label: 'Pre-install checklist forum answers' },
    { href: '/products/robrun-hacks/', label: `Products hub related to ${label}` },
  ];
  if (!pillar) return defaults;
  const rest = defaults.filter((link) => link.href !== pillar.href);
  return [pillar, ...rest];
}

function blogContextLinks(path: string): SeoContextLink[] {
  const slug = slugFromPath(path);
  const label = slug.replace(/-/g, ' ');
  return [
    { href: '/blog/', label: 'Checkout and tier blog guides hub' },
    { href: '/blog/buy-guide/', label: 'Dedicated checkout buy guide post' },
    { href: '/blog/robrun-features-esp-loot-aimbot/', label: 'Module features reference article' },
    { href: '/products/robrun-hacks/', label: `Tier listing for ${label} readers` },
  ];
}

const DEFAULT_LINKS: SeoContextLink[] = [
  { href: '/products/robrun-hacks/', label: 'Rob Run hack products directory' },
  { href: '/blog/', label: 'Checkout and tier blog guides hub' },
  { href: '/faq/', label: 'Tier and checkout FAQ index page' },
];

export function getSeoContextLinks(pathname: string): SeoContextLink[] {
  const path = normalizeSeoPath(pathname);
  if (LINK_SETS[path]) return LINK_SETS[path];
  if (path.startsWith('/forum/') && path !== '/forum/') return forumContextLinks(path);
  if (path.startsWith('/blog/') && path !== '/blog/') return blogContextLinks(path);
  return DEFAULT_LINKS;
}
