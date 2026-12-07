/**
 * Product & hero screenshots — ROB RUN gallery (Supabase seo-media-library).
 */

import { ROBRUN_HERO_IMAGES } from './media';

export interface GallerySlideConfig {
  id: string;
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

/** Three unique ROB RUN shots — never duplicate src in one gallery. */
export const PRODUCT_GALLERY_SLIDES: GallerySlideConfig[] = [
  {
    id: 'awareness',
    src: ROBRUN_HERO_IMAGES[0]!,
    alt: 'ROB RUN cheat menu and ESP overlay on a live Rob Run session',
    caption: 'Cheat showcase',
    captionDesc: 'See modules on screen before you pick Lite awareness or Pro movement.',
  },
  {
    id: 'combat',
    src: ROBRUN_HERO_IMAGES[4]!,
    alt: 'ROB RUN hack modules highlight during intense chase gameplay',
    caption: 'Movement stack',
    captionDesc: 'Speed and chase assists when the pursuer closes on a hard segment.',
  },
  {
    id: 'world',
    src: ROBRUN_HERO_IMAGES[3]!,
    alt: 'ROB RUN suburban map chase with open sightlines for route reads',
    caption: 'Map awareness',
    captionDesc: 'Read chaser paths and checkpoints before you commit a risky line.',
  },
];

export type ProductGalleryId = (typeof PRODUCT_GALLERY_SLIDES)[number]['id'];

const slideById = new Map(PRODUCT_GALLERY_SLIDES.map((s) => [s.id, s]));

/** Pick slides by id; skips unknown ids and dedupes by src (no repeated image on one page). */
export function resolveProductGallery(ids: ProductGalleryId[]): GallerySlideConfig[] {
  const seen = new Set<string>();
  const out: GallerySlideConfig[] = [];
  for (const id of ids) {
    const slide = slideById.get(id);
    if (!slide || seen.has(slide.src)) continue;
    seen.add(slide.src);
    out.push(slide);
  }
  return out;
}

/** Default triple for product pages (unique order per tier). */
export const PRODUCT_GALLERY_BY_TIER: Record<string, ProductGalleryId[]> = {
  lite: ['awareness', 'world', 'combat'],
  pro: ['combat', 'awareness', 'world'],
  'hwid-spoofer': ['awareness', 'combat', 'world'],
  'cloud-dma': ['world', 'awareness', 'combat'],
  ugc: ['world', 'awareness', 'combat'],
  'unlock-all': ['combat', 'world', 'awareness'],
};

/** Home / marketing carousel ids — HERO_CAROUSEL_SLIDES on the homepage. */
export const HERO_GALLERY_IDS: ProductGalleryId[] = ['awareness', 'combat', 'world'];

/** Assist-focused slide for combat tools / Pro product marketing (optional fourth slot). */
export const PRODUCT_SCRIPT_PREVIEW = {
  src: ROBRUN_HERO_IMAGES[3]!,
  alt: 'External ROB RUN loader and ESP overlay showcase on PC',
  caption: 'Loader in action',
  captionDesc: 'Toggle ESP, radar, and aim options from the desktop loader after checkout.',
};