import { PRODUCT_BASE } from '../config/site';

/** Normalize internal paths to match trailingSlash: 'always' and canonical URLs. */
export function withTrailingSlash(path: string): string {
  if (!path || path.startsWith('http') || path.startsWith('#') || path.startsWith('mailto:')) {
    return path;
  }
  const [pathname, hash = ''] = path.split('#');
  const normalized = pathname === '/' || pathname.endsWith('/') ? pathname : `${pathname}/`;
  return hash ? `${normalized}#${hash}` : normalized;
}

/** Legacy blog slugs → current pillar articles (301 targets in scripts/redirects.mjs). */
export const BLOG_SLUG_ALIASES: Record<string, string> = {
  'robrun-wallhack-guide': 'robrun-wallhack-esp-spawn-timers',
  'lite-vs-pro': 'esp-only-vs-full-modules',
  'use-codes': 'inject-rob-run-cheat-lobby-game',
  'security-patch': 'inject-rob-run-cheat-lobby-game',
  'hero-scripts-combos': 'weapon-tab-recoil-spread-auto',
  'loader-update-habits': 'anti-cheat-frog-curse-reports',
  'compare-robrun-hacks': 'robrun-product-guide-modules-utilities',
  'robrun-hacks-features': 'robrun-features-esp-loot-aimbot',
  'robrun-esp-explained': 'esp-settings-boxes-skeletons-colors',
  esp: 'esp-settings-boxes-skeletons-colors',
  hwid: 'buy-hwid-spoofer-after-ban',
  'security-error': 'security-errors-ugc-hwid-help',
  'stream-proof': 'obs-stream-checklist',
  external: 'robrun-legit-cheat-software-work',
  'cheat-codes': 'robrun-legit-cheat-software-work',
  script: 'weapon-tab-recoil-spread-auto',
  'console-tips': 'inject-rob-run-cheat-lobby-game',
  'ranked-casual-presets': 'ranked-vs-casual-esp-presets',
  'portal-troubleshooting': 'overlay-tips-esp-distance-radar',
  'robrun-modes-guide': 'robrun-product-guide-modules-utilities',
  'lite-first-week': 'weapon-tab-recoil-spread-auto',
  'compare-before-checkout': 'robrun-legit-cheat-software-work',
  'script-limits': 'weapon-tab-recoil-spread-auto',
  'bones': 'esp-settings-boxes-skeletons-colors',
  'fov': 'overlay-tips-esp-distance-radar',
  'skins': 'skin-unlock-local-cosmetic-preview',
  'console-cmds': 'robrun-legit-cheat-software-work',
};

const LEGACY_BLOG_PATH_ALIASES: Record<string, string> = Object.fromEntries(
  Object.entries(BLOG_SLUG_ALIASES).flatMap(([from, to]) => [
    [`/blog/${from}`, `/blog/${to}/`],
    [`/blog/${from}/`, `/blog/${to}/`],
  ]),
);

/** Former /cheats/* URLs → current routes (301 targets match astro.config + scripts/redirects.mjs). */
export const LEGACY_PATH_MAP: Record<string, string> = {
  '/cheats': PRODUCT_BASE,
  '/cheats/': PRODUCT_BASE,
  '/cheats/lite': PRODUCT_BASE,
  '/cheats/lite/': PRODUCT_BASE,
  '/cheats/pro': PRODUCT_BASE,
  '/cheats/pro/': PRODUCT_BASE,
  '/cheats/elite': `${PRODUCT_BASE}pro/`,
  '/cheats/elite/': `${PRODUCT_BASE}pro/`,
  '/cheats/compare': '/blog/esp-only-vs-full-modules/',
  '/cheats/compare/': '/blog/esp-only-vs-full-modules/',
  '/contact': '/support/',
  '/contact/': '/support/',
  ...LEGACY_BLOG_PATH_ALIASES,
};

export function normalizeInternalPath(href: string): string {
  if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('/go/')) {
    return href;
  }

  const hashIndex = href.indexOf('#');
  const rawPath = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : '';

  let pathname = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  pathname = LEGACY_PATH_MAP[pathname] ?? pathname;

  return withTrailingSlash(pathname) + hash;
}

export const ROUTES = {
  home: '/',
  blog: '/blog/',
  forum: '/forum/',
  reviews: '/reviews/',
  products: PRODUCT_BASE,
  productsPro: `${PRODUCT_BASE}pro/`,
  productsUtilities: `${PRODUCT_BASE}utilities/`,
  faq: '/faq/',
  terms: '/terms/',
  about: '/about/',
  support: '/support/',
  status: '/status/',
  privacy: '/privacy/',
} as const;

export function blogPostPath(slug: string): string {
  const resolved = BLOG_SLUG_ALIASES[slug] ?? slug;
  return `/blog/${resolved}/`;
}

/** @deprecated Use productPath — hack product pages live under products. */
export function cheatPath(slug: string): string {
  return productPath(slug);
}

export function productPath(slug: string): string {
  return `${PRODUCT_BASE}${slug}/`;
}
