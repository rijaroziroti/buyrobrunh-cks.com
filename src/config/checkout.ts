import { CHECKOUT_URLS, ROBRUN_CHECKOUT_URL } from './checkout-redirects.mjs';

/**
 * Partner checkout destinations (Zadeyo RIJA).
 * robrun → all generic Get access / Buy combat CTAs (header, hero, footer, Lite/Pro).
 * skinChanger | hwidSpoofer | ugc | cloudDma → product-specific buttons only.
 * Edit URLs only in checkout-redirects.mjs.
 */
export const CHECKOUT = CHECKOUT_URLS;

/** Direct Zadeyo partner URLs — use on every visible Buy / Get access button (never bare /go/*). */
export const ZADEYO_CHECKOUT_LINKS = {
  robrun: CHECKOUT.robrun,
  skinChanger: CHECKOUT.skinChanger,
  hwidSpoofer: CHECKOUT.hwidSpoofer,
  ugc: CHECKOUT.ugc,
  cloudDma: CHECKOUT.cloudDma,
} as const;

/** All Get access / Buy CTAs use this URL. */
export const PRIMARY_CHECKOUT_URL = ROBRUN_CHECKOUT_URL;

/** @deprecated Use PRIMARY_CHECKOUT_URL */
export const ZADEYO_CHECKOUT_URL = PRIMARY_CHECKOUT_URL;

export type CheckoutProduct = keyof typeof CHECKOUT;

/** URL slug for /go/[slug]/ checkout redirect pages. */
export const CHECKOUT_SLUGS: Record<CheckoutProduct, string> = {
  robrun: 'robrun',
  skinChanger: 'skin-changer',
  hwidSpoofer: 'hwid-spoofer',
  ugc: 'ugc',
  cloudDma: 'cloud-dma',
};

export const CHECKOUT_SLUG_TO_PRODUCT = Object.fromEntries(
  Object.entries(CHECKOUT_SLUGS).map(([product, slug]) => [slug, product as CheckoutProduct]),
) as Record<string, CheckoutProduct>;

/** Partner checkout URL for visible “Get access” / buy CTAs (same tab — no target=_blank). */
export function checkoutPath(product: CheckoutProduct = 'robrun'): string {
  return CHECKOUT[product];
}

/** Internal /go/* path (blog links, bookmarks); 302 via public/_redirects. */
export function checkoutRedirectPath(product: CheckoutProduct = 'robrun'): string {
  return `/go/${CHECKOUT_SLUGS[product]}/`;
}

/** Alias used by /go/[slug] static redirect pages. */
export function checkoutExternalUrl(product: CheckoutProduct = 'robrun'): string {
  return CHECKOUT[product];
}

/** Default product checkout redirect (replaces legacy Support CTAs). */
export const PRIMARY_CHECKOUT_PATH = checkoutPath('robrun');

/** Map internal product slugs to checkout redirect paths. */
export function checkoutForSlug(slug: string): string {
  switch (slug) {
    case 'unlock-all':
      return checkoutPath('skinChanger');
    case 'hwid-spoofer':
      return checkoutPath('hwidSpoofer');
    case 'ugc':
    case 'account-recovery':
      return checkoutPath('ugc');
    case 'cloud-dma':
      return checkoutPath('cloudDma');
    case 'lite':
    case 'pro':
    default:
      return checkoutPath('robrun');
  }
}

/** Resolve blog CTA or legacy href values to internal checkout paths. */
export function resolveCheckoutHref(href: string): string {
  const normalized = href.startsWith('/') ? href : `/${href}`;
  const goMatch = normalized.match(/^\/go\/([^/]+)\/?$/);
  if (goMatch) {
    const product = CHECKOUT_SLUG_TO_PRODUCT[goMatch[1]];
    if (product) return checkoutPath(product);
  }

  if (!href.startsWith('http')) {
    return normalized;
  }

  for (const [product, url] of Object.entries(CHECKOUT) as [CheckoutProduct, string][]) {
    if (href === url || href.startsWith(`${url}&`) || href.startsWith(`${url}?`)) {
      return checkoutPath(product);
    }
  }

  // Legacy partner product paths → internal checkout
  if (href.includes('%2Fproducts%2Fhwid-spoofer') || href.includes('/products/hwid-spoofer')) {
    return checkoutPath('hwidSpoofer');
  }
  if (href.includes('%2Fproducts%2Fskin-changer') || href.includes('/products/skin-changer')) {
    return checkoutPath('skinChanger');
  }
  if (href.includes('%2Fproducts%2Fugc') || href.includes('/products/ugc')) {
    return checkoutPath('ugc');
  }
  if (href.includes('%2Fproducts%2Fcloud-dma') || href.includes('/products/cloud-dma')) {
    return checkoutPath('cloudDma');
  }
  if (
    href.includes('%2Fproducts%2Frobrun') ||
    href.includes('/products/robrun') ||
    href.includes('%2Fproducts%2Frobrun') ||
    href.includes('/products/robrun')
  ) {
    return checkoutPath('robrun');
  }

  return href;
}
