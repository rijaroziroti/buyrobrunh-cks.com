import { t } from '../i18n';
import { checkoutForSlug, checkoutPath } from '../config/checkout';
import {
  HERO_GALLERY_IDS,
  PRODUCT_GALLERY_BY_TIER,
  resolveProductGallery,
  type GallerySlideConfig,
} from '../config/productGallery';
import type { IconName } from '../components/icons/types';

export interface ProductSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

export interface ProductOverview {
  title: string;
  paragraphs: string[];
}

export interface AcquisitionStep {
  num: string;
  title: string;
  desc: string;
}

export interface ProductAcquisition {
  title: string;
  steps: AcquisitionStep[];
}

export interface SystemRequirement {
  icon: IconName;
  text: string;
}

export interface ProductPage {
  slug: string;
  kind: 'tier' | 'utility';
  badge: string;
  category?: string;
  tier?: string;
  name: string;
  title: string;
  subtitle: string;
  desc: string;
  features: string[];
  more: number;
  variant?: 'essential' | 'popular' | 'limited';
  buyUrl: string;
  images: ProductSlide[];
  overview: ProductOverview;
  acquisition: ProductAcquisition;
  goodToKnow: string;
  limitations: string;
  fullFeatures: string[];
  systemRequirements: SystemRequirement[];
  about?: { type: 'h2' | 'p'; text: string }[];
  body: { type: 'h2' | 'p'; text: string }[];
  relatedBlogSlugs: string[];
}

/** Guides paired with each product detail page */
export const productRelatedBlogSlugs: Record<string, string[]> = {
  lite: [
    'esp-settings-boxes-skeletons-colors',
    'robrun-wallhack-esp-spawn-timers',
    'overlay-tips-esp-distance-radar',
    'esp-only-vs-full-modules',
    'loot-esp-weapons-ammo-armor',
    'roulette-cheat-banks-hud-betting',
  ],
  pro: [
    'weapon-tab-recoil-spread-auto',
    'target-filters-police-robbers-npcs',
    'esp-only-vs-full-modules',
    'obs-stream-checklist',
    'robrun-features-esp-loot-aimbot',
  ],
  'hwid-spoofer': [
    'buy-hwid-spoofer-after-ban',
    'security-errors-ugc-hwid-help',
    'robrun-cheats-steam-windows-eac',
  ],
  ugc: ['security-errors-ugc-hwid-help', 'buy-hwid-spoofer-after-ban', 'buy-guide'],
  'unlock-all': ['skin-unlock-local-cosmetic-preview', 'robrun-features-esp-loot-aimbot', 'obs-stream-checklist'],
  'cloud-dma': ['robrun-product-guide-modules-utilities', 'robrun-features-esp-loot-aimbot', 'buy-guide'],
};

const productBase = '/products/robrun-hacks/';

const defaultAcquisitionSteps: AcquisitionStep[] = [
  {
    num: '01',
    title: 'Review current status',
    desc: 'Check the live status banner on buyrobrunhacks.com before you buy, especially right after a ROB RUN or proprietary anti-cheat update.',
  },
  {
    num: '02',
    title: 'Choose your access plan',
    desc: 'Select Lite, Pro, or the utility that matches your goal. Review the feature list before checkout via our secure checkout.',
  },
  {
    num: '03',
    title: 'Contact the team',
    desc: 'Open Support and confirm availability, PC platform, and payment details with your order email ready.',
  },
  {
    num: '04',
    title: 'Follow guided setup',
    desc: 'Download from the portal only. Test presets in a quiet server, then join a busier lobby once overlays look right.',
  },
];

function acquisitionFor(productName: string): ProductAcquisition {
  return {
    title: `How to get ${productName}`,
    steps: defaultAcquisitionSteps,
  };
}

const sharedGoodToKnow =
  'ROB RUN on Rob Run and platform enforcement change often after updates. Confirm module availability on the live status panel at buyrobrunhacks.com before you purchase or launch. Overlay behavior can differ between public servers and private test places after a patch.';

const sharedLimitations =
  'Third-party software in ROB RUN can violate Rob Run Terms of Use and lead to account restrictions. You use this software at your own risk. Compatibility can change after game, anti-cheat, or Windows updates without notice.';

const robrunSystemRequirements: SystemRequirement[] = [
  { icon: 'reqWindows', text: 'Supported 64-bit edition of Windows 10 or Windows 11.' },
  { icon: 'reqSteam', text: 'Rob Run Player with ROB RUN updated on the account you use to queue.' },
  { icon: 'reqSettings', text: 'Administrator access for loader installation and patch updates.' },
  { icon: 'reqWifi', text: 'Stable internet connection for portal access and patch delivery.' },
  { icon: 'reqCpu', text: 'A system that meets ROB RUN published hardware requirements.' },
];

function toProductSlide(slide: GallerySlideConfig): ProductSlide {
  return {
    src: slide.src,
    alt: slide.alt,
    caption: slide.caption,
    captionDesc: slide.captionDesc,
  };
}

/** Product page galleries — unique images only; order per tier in `src/config/productGallery.ts`. */
function slidesForProduct(slug: string): ProductSlide[] {
  const ids = PRODUCT_GALLERY_BY_TIER[slug] ?? HERO_GALLERY_IDS;
  return resolveProductGallery(ids).map(toProductSlide);
}

function slugFromHref(href: string): string {
  const segment = href.replace(productBase, '').replace(/^\//, '').replace(/\/$/, '');
  return segment || 'robrun-hacks';
}

const tierAbout: Record<string, ProductPage['about']> = {
  lite: [
    {
      type: 'p',
      text: 'ROB RUN Lite is for players who want information first. Seeing the chaser, coins, and checkpoints before you commit beats guessing on a blind jump. Lite keeps movement manual while ESP and radar do the reading.',
    },
    { type: 'h2', text: 'Low-profile by design' },
    {
      type: 'p',
      text: 'Lite skips script modules entirely. Your inputs stay yours while player ESP, radar, and FOV widening keep you informed. Stream-proof mode hides overlays from OBS when you record.',
    },
  ],
  pro: [
    {
      type: 'p',
      text: 'ROB RUN Pro fits players who chase often. Movement assist, soft aim, and jump timing help on hard segments when you tune from portal presets instead of max sliders.',
    },
    { type: 'h2', text: 'Combat tools + awareness combined' },
    {
      type: 'p',
      text: 'Pro inherits every Lite module and adds soft aim, speed control, and jump timing where the status page lists them. You read the route with ESP, then let assists stay within limits you set.',
    },
  ],
};

const tierBodies: Record<string, ProductPage['body']> = {
  lite: [
    { type: 'h2', text: 'Included modules' },
    {
      type: 'p',
      text: 'Player ESP with distance and name tags, roulette or checkpoint markers where enabled, radar, FOV helper, and stream-safe overlay hiding. Presets for public servers and private tests ship in the portal. Load one before you queue.',
    },
    { type: 'h2', text: 'Upgrade path' },
    {
      type: 'p',
      text: 'Lite buyers can upgrade to Pro through the portal without losing config backups. Compare tiers on the products hub before a second checkout.',
    },
  ],
  pro: [
    { type: 'h2', text: 'Combat tools and automation' },
    {
      type: 'p',
      text: 'Soft aim with smoothing, speed control, and jump timing assists listed on the status page. FOV limits and delay sliders keep movement readable on live servers. Start with portal presets, not max sliders.',
    },
    { type: 'h2', text: 'Recommended pairing' },
    {
      type: 'p',
      text: 'Pro is the most popular tier at buyrobrunhacks.com for players who queue public often. Read the script guide on the blog before your first live session.',
    },
  ],
};

const utilityBodies: Record<string, ProductPage['body']> = {
  'hwid-spoofer': [
    { type: 'h2', text: 'When you need it' },
    {
      type: 'p',
      text: 'Use when fresh ROB RUN accounts fail instantly on one PC but work elsewhere—classic hardware ban enforcement after a anti-cheat action. Do not use for account-only bans; see [UGC](/products/robrun-hacks/ugc/) instead.',
    },
    { type: 'h2', text: 'Full workflow' },
    {
      type: 'p',
      text: 'Restore point, driver cleanup, spoof application, cold reboot, identifier verification, then conservative cheat profile before joining a server. Full checklist ships in the portal and in our HWID blog guide.',
    },
  ],
  'ugc': [
    { type: 'h2', text: 'What UGC covers' },
    {
      type: 'p',
      text: 'UGC (Unban & Governance Control) is an appeal workspace for ROB RUN account restrictions, anti-cheat flags, trade holds and security flags. Build custom workflows, automate dispute steps and track case status from one dashboard—not a guaranteed unban service.',
    },
    { type: 'h2', text: 'Realistic expectations' },
    {
      type: 'p',
      text: 'Some bans cannot be reversed. UGC organizes evidence and follow-ups for Rob Run or game appeal review. Pair with [HWID Spoofer](/products/robrun-hacks/hwid-spoofer/) when hardware is flagged, or a new account when the profile is burned.',
    },
  ],
  'unlock-all': [
    { type: 'h2', text: 'Local preview only' },
    {
      type: 'p',
      text: 'Skins display on your client for testing and content creation. Other players on the server see your actual inventory, not preview skins.',
    },
    {
      type: 'p',
      text: 'Avatar / cosmetic preview is a standalone utility. Buy here if you want cosmetic preview without combat modules.',
    },
  ],
  'cloud-dma': [
    { type: 'h2', text: 'What Cloud DMA includes' },
    {
      type: 'p',
      text: 'Cloud DMA is a separate hardware path from our external loader tiers. The portal walks you through provisioning, compatibility checks and first connection tests before you join for objective pushes.',
    },
    { type: 'h2', text: 'Who it is for' },
    {
      type: 'p',
      text: 'Choose Cloud DMA when you want remote hardware access with onboarding support—not as a substitute for combat-access modules. Read requirements on this page and Open Support if your rig fails the scan.',
    },
  ],
};

const productContent: Record<
  string,
  Pick<ProductPage, 'overview' | 'images' | 'fullFeatures' | 'goodToKnow' | 'limitations' | 'systemRequirements'>
> = {
  lite: {
    images: slidesForProduct('lite'),
    goodToKnow: sharedGoodToKnow,
    limitations: sharedLimitations,
    systemRequirements: robrunSystemRequirements,
    fullFeatures: [
      'Player ESP & skeleton boxes',
      'Player wallhack & name ESP',
      'Weapon pickup & grenade ESP',
      'Loot filter & objective markers',
      'Quest & trap highlights',
      'Recall & missing-enemy callouts',
      'Objective & kill feed markers',
      'Item & weapon labels',
      'Radar overlay',
      'Streamproof overlay mode',
      'Distance readouts',
      'Team color filter',
      'Objective lane & spawn alerts',
      'FOV changer',
      'ranked matches & course segments / matchmaking preset config',
      'Public server / custom layer preset config',
      'Cloud config backup',
      'Patch auto-updater',
    ],
    overview: {
      title: 'Built around a clear ROB RUN awareness workflow',
      paragraphs: [
        'Rob Run ESP focuses on player callouts on Rob Run servers, plus coin, checkpoint, and roulette markers where the build lists them, distance filters, radar, and FOV helper without full movement automation. Tune distance, colors, and stream-proof mode in the portal before you join a crowded lobby.',
        'Lite skips Pro movement modules entirely. Your inputs stay yours while ESP and radar track the chaser and route. Stream-proof mode hides overlays on many capture setups. Test OBS before you go live.',
      ],
    },
  },
  pro: {
    images: slidesForProduct('pro'),
    goodToKnow: sharedGoodToKnow,
    limitations:
      'Pro does not include infinite ammo, fullbright, or instant-hit rage presets competitors advertise. Focus is humanized aim, prediction, triggerbot, and recoil help on top of Lite ESP.',
    systemRequirements: robrunSystemRequirements,
    fullFeatures: [
      'All ESP & radar modules',
      'Script with smoothing',
      'Humanized aimbot & prediction aim',
      'Triggerbot & bullet-drop tuning',
      'Combo control',
      'Smart Aim & path lead prediction',
      'Target selector',
      'Player-specific profiles',
      'Heal & ability helper',
      'FOV circle drawing',
      'Smoothing & delay tuning',
      'Silent-safe default presets',
      'Ultimate & ability alerts',
      'practice lobby profile',
      'Cloud config backup',
      'Patch auto-updater',
      'Support operator support',
    ],
    overview: {
      title: 'Built around a clear ROB RUN combat workflow',
      paragraphs: [
        'ROB RUN Pro adds soft aim, speed assist, jump timing, and movement smoothing on top of every Lite module, including player ESP and marker stacks listed on the status page. Smoothing, FOV limits, and streamproof toggles live in one Pro tab.',
        'Pro is the default pick for busy session weeks and custom lobbies. Target selector and timing helpers keep fights efficient while defaults still look human on killcam review.',
      ],
    },
  },
  'hwid-spoofer': {
    images: slidesForProduct('hwid-spoofer'),
    goodToKnow:
      'Run the compatibility scan in the portal before spoofing. Create a Windows restore point first. Verify identifiers changed after a cold reboot before launching ROB RUN.',
    limitations:
      'Spoofing does not help account-only bans. Never stack two spoof tools. Shared or work PCs may not be suitable. You accept all risk from driver-level changes.',
    systemRequirements: [
      { icon: 'reqWindows', text: 'Windows 10 or 11 64-bit with administrator access.' },
      { icon: 'reqRestorePoint', text: 'Ability to create a system restore point before running.' },
      { icon: 'reqShieldGuide', text: 'Follow the portal setup guide before launching ROB RUN after spoofing.' },
      { icon: 'reqWifi', text: 'Stable connection for portal verification tools.' },
    ],
    fullFeatures: [
      'Disk serial profile tools',
      'MAC address rotation',
      'Restore point checklist',
      'Compatibility scan',
      'Driver conflict detection',
      'Post-spoof verification',
      'Identifier diff report',
      'Cold reboot guide',
      'Portal step-by-step workflow',
      'Support recovery support',
    ],
    overview: {
      title: 'Built around a clear hardware recovery workflow',
      paragraphs: [
        'This ROB RUN HWID spoofer helps players recover when anti-cheat flags PC hardware but the ROB RUN account is still clean. Disk and MAC profile tools ship with a restore-point checklist, compatibility scan, and post-spoof verification steps.',
        'Use this path when fresh accounts fail instantly on one machine but work elsewhere—not for account-only bans. After spoofing, load a conservative cheat profile from buyrobrunhacks.com before joining a server.',
      ],
    },
  },
  ugc: {
    images: slidesForProduct('ugc'),
    goodToKnow:
      'Gather order email, platform account details and restriction screenshots before opening a ticket. UGC structures appeals—it does not bypass platform review.',
    limitations:
      'UGC does not guarantee account restoration. Results vary by case type. Permanent anti-cheat bans may require a new account path instead of appeal.',
    systemRequirements: [
      { icon: 'reqMailOrder', text: 'Order email used at checkout on buyrobrunhacks.com.' },
      { icon: 'reqShieldAccount', text: 'Account details and ban or restriction notification if available.' },
      { icon: 'reqWifiPortal', text: 'Internet access for live support and case dashboard.' },
    ],
    fullFeatures: [
      'Custom appeal workflows',
      'Restriction dispute automation',
      'Case documentation templates',
      'Status tracking dashboard',
      'Identity verification guide',
      'Evidence upload structure',
      'Timeline tracker',
      'Follow-up response templates',
      'Multi-platform support',
    ],
    overview: {
      title: 'Built around account recovery and appeal workflows',
      paragraphs: [
        'UGC (Unban & Governance Control) is our ROB RUN account recovery workspace—structured appeal workflows for platform holds, anti-cheat actions and server restrictions, not instant unban guarantees.',
        'Build custom dispute paths, track case status and rebuild your presence with smart restriction-management tools. Support walks you through each step via Support when you need hands-on help.',
      ],
    },
  },
  'unlock-all': {
    images: slidesForProduct('unlock-all'),
    goodToKnow:
      'Unlock All previews skins locally on your client. Other players on the server see your real inventory—not preview skins.',
    limitations:
      'Local preview only—does not modify in-game avatar or store state. Other players cannot see previewed skins, emotes or cosmetic overlays.',
    systemRequirements: robrunSystemRequirements,
    fullFeatures: [
      'Cosmetic skin swap',
      'Clothing & armor skin preview',
      'Deployable & building skin preview',
      'Tool & weapon effect customizer',
      'Loading screen editor',
      'Crosshair & HUD theme',
      'Skin search & catalog',
      'Favorites list',
      'Avatar build export',
    ],
    overview: {
      title: 'Built around a local cosmetic preview workflow',
      paragraphs: [
        'This Avatar / cosmetic preview / Unlock All utility lets you browse weapon, chromas and weapon skins locally in ROB RUN—searchable catalog, favorites, and avatar build export without modifying live ROB RUN inventory.',
        'Skins display on your client for testing and content creation. Other players see your actual inventory, not preview skins. Available standalone for cosmetic preview without combat modules.',
      ],
    },
  },
  'cloud-dma': {
    images: slidesForProduct('cloud-dma'),
    goodToKnow:
      'Cloud DMA is sold separately from combat access. Complete the portal onboarding and compatibility scan before expecting live overlay features.',
    limitations:
      'Requires stable internet and hardware that passes the published compatibility scan. Cloud DMA does not include combat-access modules unless you buy those products separately.',
    systemRequirements: [
      { icon: 'reqWindows', text: 'Windows 10 or 11 64-bit with administrator access.' },
      { icon: 'reqWifi', text: 'Stable broadband for cloud session handoff and status checks.' },
      { icon: 'reqSettings', text: 'Follow portal onboarding before first hardware bind.' },
      { icon: 'reqShieldGuide', text: 'live support available for setup blockers with order email.' },
    ],
    fullFeatures: [
      'Cloud DMA provisioning',
      'Portal onboarding workflow',
      'Hardware compatibility scan',
      'Latency monitoring',
      'Status dashboard',
      'Session handoff guide',
      'Driver checklist',
      'setup help support',
      'Post-setup verification',
    ],
    overview: {
      title: 'Built around remote DMA onboarding',
      paragraphs: [
        'Cloud DMA is our ROB RUN DMA path: DMA card provisioning, compatibility scans, and optional second-PC radar wiring—not a browser web-radar tab. Portal onboarding covers status checks and support when provisioning stalls.',
        'Choose DMA when you need hardware isolation from the game PC. Lite and Pro stay on the external loader with on-screen ESP. Pair tiers only if you also want wallhack overlays from those product pages.',
      ],
    },
  },
};

function buildTierPages(): ProductPage[] {
  return t.cheats.items.map((cheat) => {
    const slug = slugFromHref(cheat.href);
    const content = productContent[slug];
    const displayNameByPackage: Record<string, string> = {
      Lite: 'ROB RUN Lite',
      Pro: 'ROB RUN Pro',
    };
    const displayName = displayNameByPackage[cheat.name] ?? cheat.name;
    return {
      slug,
      kind: 'tier',
      badge: cheat.badge,
      tier: cheat.tier,
      name: cheat.name,
      title: cheat.title,
      subtitle: cheat.desc,
      desc: cheat.desc,
      features: cheat.features,
      more: cheat.more,
      variant: cheat.variant,
      buyUrl: checkoutForSlug(slug),
      images: content.images,
      overview: content.overview,
      acquisition: acquisitionFor(displayName),
      goodToKnow: content.goodToKnow,
      limitations: content.limitations,
      fullFeatures: content.fullFeatures,
      systemRequirements: content.systemRequirements,
      about: tierAbout[slug],
      body: tierBodies[slug] ?? [],
      relatedBlogSlugs: productRelatedBlogSlugs[slug] ?? [],
    };
  });
}

function buildUtilityPages(): ProductPage[] {
  return t.products.items
    .filter((p) => p.href !== productBase)
    .map((product) => {
      const slug = slugFromHref(product.href);
      const content = productContent[slug];
      return {
        slug,
        kind: 'utility',
        badge: product.badge,
        category: product.category,
        name: product.title,
        title: product.title,
        subtitle: product.subtitle,
        desc: product.desc,
        features: product.features,
        more: product.more,
        buyUrl: checkoutForSlug(slug),
        images: content.images,
        overview: content.overview,
        acquisition: acquisitionFor(product.title),
        goodToKnow: content.goodToKnow,
        limitations: content.limitations,
        fullFeatures: content.fullFeatures,
        systemRequirements: content.systemRequirements,
        body: utilityBodies[slug] ?? [],
        relatedBlogSlugs: productRelatedBlogSlugs[slug] ?? [],
      };
    });
}

export const productPages: ProductPage[] = [...buildTierPages(), ...buildUtilityPages()];

export const cheatPages = productPages.filter((p) => p.kind === 'tier');

export function getProductPage(slug: string) {
  return productPages.find((p) => p.slug === slug);
}

export function getCheatPage(slug: string) {
  return cheatPages.find((p) => p.slug === slug);
}

export function getAllProductSlugs() {
  return productPages.map((p) => p.slug);
}

export function getAllCheatSlugs() {
  return cheatPages.map((p) => p.slug);
}

export const heroSlides: ProductSlide[] = resolveProductGallery(HERO_GALLERY_IDS).map(toProductSlide);

export const productHub = {
  path: productBase,
  title: t.products.title,
  subtitle: t.products.subtitle,
  description:
    'Products hub for PC—compare combat access and utility options plus HWID Spoofer, UGC and Unlock All utilities with secure checkout.',
  buyUrl: checkoutPath('robrun'),
};
