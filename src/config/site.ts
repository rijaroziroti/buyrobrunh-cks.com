export const SITE_DOMAIN = 'buyrobrunhacks.com';
/** Canonical HTTPS origin for sitemaps, IndexNow, and Search Console — must match the live Worker custom domain. */
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const CANONICAL_SITE_ORIGIN = SITE_URL;
/** Red aim mark — footer, forum, schema. Regenerate: npm run brand:icons */
export const SITE_LOGO = '/images/brand/robrun-mark.webp';
/** Same square aim mark as SITE_LOGO. */
export const SITE_EMBLEM_IMAGE = '/images/brand/robrun-mark.webp';
/** Intrinsic width ÷ height for SiteEmblem (square aim mark). */
export const SITE_LOGO_ASPECT = 1;
/** Navbar + mobile sheet (1× / 2× PNG exports). */
export const SITE_MARK_IMAGE = '/brand/robrun-nav-mark.png';
export const SITE_MARK_IMAGE_2X = '/brand/robrun-nav-mark@2x.png';
/** Browser tab / apple-touch / PWA — Rob Run mark. Regenerate: npm run brand:icons */
export const SITE_FAVICON_IMAGE = '/favicon-192.png';
/** Wide ROB RUN art — forum only (not navbar/footer). Regenerate: npm run brand:icons */
export const FORUM_LOGO = '/images/brand/robrun-forum-logo.webp';
export const PRODUCT_BASE = '/products/robrun-hacks/';
export const TITLE_PREFIX = 'Rob Run Hacks';
export const SUPPORT_EMAIL = `support@${SITE_DOMAIN}`;
/** Support invite for support tickets. Override with PUBLIC_DISCORD_URL. */
export const DISCORD_URL =
  (typeof import.meta !== 'undefined' && (import.meta.env.PUBLIC_DISCORD_URL as string | undefined)?.trim()) ||
  'https://discord.gg/Vu85F8auQS';