/** Canonical ROB RUN hero imagery — Supabase library mirrored under /images/hero/carousel/. */
const HERO_CAROUSEL_BASE = '/images/hero/carousel';

/** Run `node scripts/sync-robrun-hero-images.mjs` to refresh from Supabase. */
export const ROBRUN_HERO_IMAGES = [
  `${HERO_CAROUSEL_BASE}/robrun-supabase-01.webp`,
  `${HERO_CAROUSEL_BASE}/robrun-supabase-02.webp`,
  `${HERO_CAROUSEL_BASE}/robrun-supabase-03.webp`,
  `${HERO_CAROUSEL_BASE}/robrun-supabase-04.webp`,
  `${HERO_CAROUSEL_BASE}/robrun-supabase-05.webp`,
  `${HERO_CAROUSEL_BASE}/robrun-supabase-06.webp`,
  `${HERO_CAROUSEL_BASE}/robrun-supabase-07.webp`,
] as const;

/** Local hero asset (optional blog/OG pool). */
export const ROBRUN_HERO_LOCAL_GAMEPLAY = '/images/hero/robrun-gameplay-shot.png';

/** @deprecated Use ROBRUN_HERO_IMAGES — kept for productGallery import name. */
export const ROBRUN_HERO_IMAGES_LEGACY = ROBRUN_HERO_IMAGES;

/** Pool for blog fallbacks — cycles hero carousel library. */
export const ROBRUN_MEDIA_URLS: readonly string[] = [...ROBRUN_HERO_IMAGES];

/** Blog cards & article heroes — stable screenshot per slug from hero library. */
export function resolveBlogPostImage(slug: string): string {
  return robrunBlogImageForSlug(slug);
}

export interface HeroCarouselSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

/** Homepage hero carousel — external Rob Run hack & gameplay screenshots (16:9). */
export const HERO_CAROUSEL_SLIDES: HeroCarouselSlide[] = [
  {
    src: ROBRUN_HERO_IMAGES[0]!,
    alt: 'Best ROB RUN cheats showcase screenshot with in-game hack menu on Windows PC',
    caption: '2026 cheat showcase',
    captionDesc: 'Real ROB RUN loader modules on screen before you buy Lite or Pro.',
  },
  {
    src: ROBRUN_HERO_IMAGES[1]!,
    alt: 'ROB RUN hack features demonstrated in a live Rob Run session screenshot',
    caption: 'Feature walkthrough',
    captionDesc: 'See ESP, speed, and movement tools in the same client you queue on.',
  },
  {
    src: ROBRUN_HERO_IMAGES[2]!,
    alt: 'ROB RUN underground police garage chase showdown gameplay screenshot',
    caption: 'Garage showdown',
    captionDesc: 'Tight indoor stage—pair awareness overlays with a planned escape route.',
  },
  {
    src: ROBRUN_HERO_IMAGES[3]!,
    alt: 'ROB RUN suburban map chase under bright skies gameplay screenshot',
    caption: 'Suburban chase',
    captionDesc: 'Open sightlines for radar and chaser reads on public servers.',
  },
  {
    src: ROBRUN_HERO_IMAGES[4]!,
    alt: 'ROB RUN cheats overlay highlight from creator gameplay footage still',
    caption: 'Insane modules',
    captionDesc: 'Movement and utility stack tuned for ROB RUN—not a multigame loader.',
  },
  {
    src: ROBRUN_HERO_IMAGES[5]!,
    alt: 'ROB RUN in-game screenshot with runner POV and stage obstacles',
    caption: 'Runner POV',
    captionDesc: 'Judge framing and HUD clutter before you enable full overlays.',
  },
  {
    src: ROBRUN_HERO_IMAGES[6]!,
    alt: 'ROB RUN multiplayer chase screenshot on Rob Run with chaser in frame',
    caption: 'Live chase',
    captionDesc: 'Use Lite ESP or Pro assists when the chaser closes on a hard segment.',
  },
];

/** LCP preload + default OG/social preview (first hero slide). */
export const PRIMARY_HERO_IMAGE = ROBRUN_HERO_IMAGES[0]!;

/** ESP-heavy shot for pages that want cheat-overlay art in OG cards. */
export const OG_ESP_HERO_IMAGE = ROBRUN_HERO_IMAGES[1]!;

/** Stable cover per blog slug (cycles hero library). */
export function robrunBlogImageForSlug(slug: string): string {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  const index = hash % ROBRUN_MEDIA_URLS.length;
  return ROBRUN_MEDIA_URLS[index]!;
}

/** @deprecated Use robrunBlogImageForSlug */
export function robrunCoverForSlug(slug: string): string {
  return robrunBlogImageForSlug(slug);
}