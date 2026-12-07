/**
 * Unique titles/descriptions per route (ROB RUN–focused, no duplicate SERP copy).
 * Titles ~50–60 chars; descriptions ≤150 chars.
 */

import { BLOG_PAGE_SEO } from './pageSeoBlog';
import { FORUM_PAGE_SEO } from './forumSeo';
import { HOME_HERO_H1 } from './homeCopy';
import type { PageSeoEntry } from './pageSeoTypes';
import { LEGACY_PATH_MAP } from '../utils/path';

export type { PageSeoEntry } from './pageSeoTypes';

export const CORE_PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Buy Rob Run Hacks 2026 | Roulette ESP & Soft Aim',
    description:
      'Rob Run hacks for Windows PC: ESP, roulette markers, soft aim, and spoofer utilities. Check live status after patches, then buy on buyrobrunhacks.com.',
    h1: HOME_HERO_H1,
  },
  '/products/robrun-hacks/': {
    title: 'Buy Rob Run Hacks | Compare Lite, Pro & Tools',
    description:
      'Compare cheap Rob Run hack tiers: Lite ESP, Pro aimbot stack, plus HWID, skins, and DMA utilities. Honest pricing on one hub.',
    h1: 'Buy Rob Run hacks | Lite ESP, Pro soft aim & utilities',
  },
  '/products/robrun-hacks/lite/': {
    title: 'ROB RUN Wallhack ESP | Lite Radar on PC',
    description:
      'Rob Run ESP and 2D radar on Lite: player boxes, roulette markers, chaser lines. Awareness tier for Rob Run public servers.',
    h1: 'Rob Run wallhack & ESP | Lite roulette markers',
  },
  '/products/robrun-hacks/pro/': {
    title: 'ROB RUN Aimbot & ESP | Pro Soft Aim Tools',
    description:
      'ROB RUN Pro: soft aim, speed assist, and movement tools on top of Lite ESP. Built for chase segments on Windows PC.',
    h1: 'Rob Run soft aim & speed | Pro chase hacks',
  },
  '/products/robrun-hacks/hwid-spoofer/': {
    title: 'ROB RUN HWID Spoofer | After Hardware Ban',
    description:
      'New Rob Run accounts fail on one PC only? HWID spoofer utility with portal steps for Windows 10/11. Not for account-only bans.',
    h1: 'Rob Run HWID spoofer | hardware ban recovery',
  },
  '/products/robrun-hacks/ugc/': {
    title: 'ROB RUN Ban Appeals | UGC Workspace Tool',
    description:
      'Organize proprietary anti-cheat or platform appeals with UGC templates and notes. Helps you file evidence; does not guarantee an unban.',
    h1: 'Rob Run UGC tool | ban appeal workspace',
  },
  '/products/robrun-hacks/unlock-all/': {
    title: 'ROB RUN Camo Tool | Unlock-All Skin Preview',
    description:
      'Preview skins and emotes on your client only. Teammates still see your real avatar build. Cosmetic utility, not Lite or Pro.',
    h1: 'Rob Run skin changer | local avatar preview',
  },
  '/products/robrun-hacks/cloud-dma/': {
    title: 'ROB RUN DMA Cheats | Cloud vs External Loader',
    description:
      'Compare ROB RUN DMA onboarding with our external Lite/Pro loader. Second-PC radar path when you need hardware isolation.',
    h1: 'Rob Run Cloud DMA | external loader comparison',
  },
  '/products/robrun-hacks/utilities/': {
    title: 'ROB RUN Cheat Utilities | HWID, Skins, DMA',
    description:
      'One page for HWID spoofer, UGC appeals, skin preview, and Cloud DMA. Pick the utility that matches your ban or cosmetic goal.',
    h1: 'Rob Run hack utilities | HWID spoofer, UGC & skins',
  },
  '/blog/': {
    title: 'ROB RUN Hack Guides | Loader, ESP & Aim Help',
    description:
      'ROB RUN PC guides: loader setup, Lite vs Pro, ESP tuning, patch-day status. Long-form posts for Rob Run buyers on buyrobrunhacks.com.',
    h1: 'Rob Run hack guides | ESP, soft aim & loader setup',
  },
  '/forum/': {
    title: 'Rob Run Hacks Forum | ESP & Loader Q&A',
    description:
      'Buyer Q&A on ROB RUN loaders, presets, and post-patch status. Short threads; full walkthroughs live in the blog pillars.',
    h1: 'Rob Run hacks forum | roulette ESP & loader Q&A',
  },
  '/reviews/': {
    title: 'Rob Run Hacks Reviews | Lite & Pro Ratings',
    description:
      'Buyer ratings for ROB RUN Lite, Pro, and utilities. See how others handled setup, downtime, and support before you checkout.',
    h1: 'Rob Run hacks | buyer reviews',
  },
  '/faq/': {
    title: 'Rob Run Hacks FAQ | proprietary anti-cheat, Loader & Tiers',
    description:
      'proprietary anti-cheat context, loader order, Lite vs Pro, and what unlocks after checkout. Read before you buy Rob Run hacks on Rob Run.',
    h1: 'Rob Run hacks FAQ | Rob Run bans, loader & tiers',
  },
  '/terms/': {
    title: 'Terms of Sale | Rob Run Hacks Store',
    description:
      'License terms, refund rules, personal-use limits, and ban-risk notes for purchases made on buyrobrunhacks.com.',
    h1: 'Terms of sale: Rob Run hack licenses',
  },
  '/about/': {
    title: 'About buyrobrunhacks.com | ROB RUN PC Store',
    description:
      'What we sell for ROB RUN on Rob Run, how status updates after patches, and where support fits once your portal opens.',
    h1: 'About buyrobrunhacks.com: Rob Run hacks & status',
  },
  '/brand/': {
    title: 'Rob Run Hacks Brand Kit | Logos & Links',
    description:
      'Logos, canonical URLs, and citation rules for partners linking to buyrobrunhacks.com guides and product pages.',
    h1: 'Brand kit: link to buyrobrunhacks.com',
  },
  '/support/': {
    title: 'Rob Run Support | Loader, HWID & Checkout Help',
    description:
      'FAQ, reviews, and buy guide for loader, HWID spoofer, roulette modules, and checkout. Open a ticket when you are stuck on buyrobrunhacks.com.',
    h1: 'Rob Run Support — Loader, HWID & Checkout Help',
  },
  '/status/': {
    title: 'ROB RUN Cheat Status 2026 | Lite & Pro Live',
    description:
      'Live build status for ROB RUN Lite, Pro, and utilities after Rob Run patches. Green means we shipped; not ban-proof.',
    h1: 'Rob Run hack status | is the loader online after patches?',
  },
  '/privacy/': {
    title: 'Privacy Policy | buyrobrunhacks.com',
    description:
      'How buyrobrunhacks.com handles cookies, analytics, support tickets, and checkout partner data on Rob Run hack purchases.',
    h1: 'Privacy policy: data on buyrobrunhacks.com',
  },
  '/404/': {
    title: 'Page Not Found | Rob Run Hacks',
    description:
      'That URL is missing. Go home, check Rob Run hack status, or open support for loader and ESP help on buyrobrunhacks.com.',
    h1: 'Page not found: back to Rob Run hacks',
  },
  '/go/robrun/': {
    title: 'Checkout ROB RUN Lite or Pro | Secure Pay',
    description:
      'Partner checkout for ROB RUN combat tiers. Payment unlocks the buyer portal, loader download, and setup guide on PC.',
    h1: 'Checkout: ROB RUN Lite & Pro access',
  },
  '/go/skin-changer/': {
    title: 'Checkout ROB RUN Skin Preview Utility',
    description:
      'Pay for the local hero cosmetic preview tool. Portal access starts after the partner confirms payment on PC.',
    h1: 'Checkout: ROB RUN skin preview utility',
  },
  '/go/hwid-spoofer/': {
    title: 'Checkout ROB RUN HWID Spoofer Tool',
    description:
      'Hardware-ban utility checkout for when fresh Steam accounts fail on one machine. Walkthrough ships in the portal.',
    h1: 'Checkout: ROB RUN HWID spoofer',
  },
  '/go/ugc/': {
    title: 'Checkout ROB RUN UGC Appeal Tool',
    description:
      'UGC workspace checkout. Templates land in the portal; outcomes still depend on proprietary anti-cheat and platform review teams.',
    h1: 'Checkout: ROB RUN UGC appeal tool',
  },
  '/go/cloud-dma/': {
    title: 'Checkout ROB RUN Cloud DMA Onboarding',
    description:
      'Cloud DMA checkout, separate from Lite and Pro. Compatibility steps begin in the portal after payment clears.',
    h1: 'Checkout: ROB RUN Cloud DMA onboarding',
  },
};

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  ...CORE_PAGE_SEO,
  ...BLOG_PAGE_SEO,
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return LEGACY_PATH_MAP[path] ?? path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  const path = normalizeSeoPath(pathname);
  return PAGE_SEO[path] ?? FORUM_PAGE_SEO[path];
}

/** Primary on-page H1 aligned with route SEO (single source of truth). */
export function getPageH1(pathname: string, fallback: string): string {
  return getPageSeoEntry(pathname)?.h1 ?? fallback;
}