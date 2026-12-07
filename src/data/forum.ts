export interface ForumComment {
  author: string;
  age: string;
  score: number;
  body: string;
  replies?: ForumComment[];
}

import { forumBlogGuidePosts } from './forumBlogGuides';

export interface ForumPost {
  slug: string;
  category: string;
  categoryTone: 'purple' | 'blue' | 'green' | 'orange';
  title: string;
  excerpt: string;
  author: string;
  age: string;
  /** Total visible replies (top-level comments + nested replies). Set via `attachReplyCount`. */
  commentsCount: number;
  upvotes: number;
  flair?: string;
  body: string[];
  comments: ForumComment[];
  sourceTitle?: string;
  sourcePath?: string;
}

/** Count every reply rendered in the thread (including nested `replies`). */
export function countForumReplies(comments: ForumComment[]): number {
  let total = 0;
  for (const comment of comments) {
    total += 1;
    if (comment.replies?.length) {
      total += countForumReplies(comment.replies);
    }
  }
  return total;
}

export function attachReplyCount(post: ForumPost): ForumPost {
  return { ...post, commentsCount: countForumReplies(post.comments) };
}

export const forumCategories = [
  { name: 'General', tone: 'purple', icon: 'users' },
  { name: 'Guides & Builds', tone: 'blue', icon: 'navBlog' },
  { name: 'Patch Talk', tone: 'orange', icon: 'refresh' },
  { name: 'Community', tone: 'green', icon: 'messageCircle' },
] as const;

function guideDiscussion(input: {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categoryTone: ForumPost['categoryTone'];
  sourceTitle: string;
  sourcePath: string;
  upvotes: number;
  author?: string;
  age?: string;
  answer: string;
  detail: string;
  tip: string;
  tipAuthor?: string;
  extraBody?: string[];
}): ForumPost {
  const { answer, detail, tip, tipAuthor, extraBody, author, age, ...post } = input;
  return {
    ...post,
    excerpt: answer,
    author: author ?? 'portal_regular',
    age: age ?? '2 days ago',
    commentsCount: 1,
    flair: 'Guide Q&A',
    body: [answer, detail, ...(extraBody ?? [])],
    comments: [{ author: tipAuthor ?? 'late_night_queue', age: '1 day ago', score: 4, body: tip }],
  };
}

/** Extra community threads (~one forum page) — added without removing player discussions. */
const extraForumPageThreads: ForumPost[] = [
  {
    slug: 'late-night-preset-swap',
    category: 'Community',
    categoryTone: 'green',
    title: 'Anyone else rename presets after midnight queues?',
    excerpt: '“Tuesday ranked” hits different when you forget which file is minimal ESP.',
    author: 'night_owl_rr',
    age: '3 hours ago',
    commentsCount: 2,
    upvotes: 19,
    body: [
      'I have four JSON backups and only two labels I trust. Considering a boring naming scheme like map + tier.',
    ],
    comments: [
      { author: 'preset_guy', age: '2 hours ago', score: 7, body: 'Date in the filename saved me after a bad patch.' },
      { author: 'duo_calls', age: '2 hours ago', score: 3, body: 'Share preset codes with duo in Support pins, not DMs.' },
    ],
  },
  {
    slug: 'ranked-ready-anxiety',
    category: 'General',
    categoryTone: 'purple',
    title: 'Green status but still scared to queue ranked — just me?',
    excerpt: 'Practice lobby felt fine. Live ranked brain says wait one more day.',
    author: 'mmr_anxious',
    age: '5 hours ago',
    commentsCount: 2,
    upvotes: 34,
    body: [
      'Status green, loader updated, still did three casual games before ranked. Cowardice or wisdom?',
    ],
    comments: [
      { author: 'patch_veteran', age: '4 hours ago', score: 11, body: 'Casual buffer after patch is standard ops.' },
      { author: 'solo_trio', age: '3 hours ago', score: 5, body: 'Ranked can wait. LP returns, nerves do not.' },
    ],
  },
  {
    slug: 'obs-game-bar-retest',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'ESP shows up on Twitch VOD with Game Capture — any OBS tips?',
    excerpt: 'Clips looked clean live but boxes showed in the VOD. Game Capture vs Display?',
    author: 'stream_jenna',
    age: '6 hours ago',
    commentsCount: 2,
    upvotes: 22,
    flair: 'Streaming',
    body: [
      'Ran stream-proof checklist last month. February Windows patch brought back a corner artifact in recordings.',
    ],
    comments: [
      { author: 'obs_tinker', age: '5 hours ago', score: 8, body: 'Retest after OS updates is rule one.' },
      { author: 'clip_safe', age: '4 hours ago', score: 4, body: 'Record-to-file, never trust preview pane.' },
    ],
  },
  {
    slug: 'portal-incognito-trick',
    category: 'General',
    categoryTone: 'purple',
    title: 'Does anyone run a VPN alongside the loader?',
    excerpt: 'Wondering if VPN on game PC causes portal or injector issues.',
    author: 'checkout_nervous',
    age: '7 hours ago',
    commentsCount: 2,
    upvotes: 26,
    body: [
      'Normal Chrome showed empty library. Incognito pulled loader instantly. Guess an old session cookie fought me.',
    ],
    comments: [
      { author: 'corp_laptop', age: '6 hours ago', score: 9, body: 'Clear buyrobrunhacks.com cookies once, saves tickets.' },
      { author: 'vpn_user', age: '5 hours ago', score: 4, body: 'Extensions can block CDN too — try without.' },
    ],
  },
  {
    slug: 'duo-lite-pro-split',
    category: 'Community',
    categoryTone: 'green',
    title: 'Can one license cover my desktop and a laptop?',
    excerpt: 'Travel with laptop, main rig at home. One sub or two checkouts?',
    author: 'duo_calls',
    age: '8 hours ago',
    commentsCount: 2,
    upvotes: 41,
    body: [
      'We stopped arguing about matching tiers. Calls and timing beat two people cranking aim sliders.',
    ],
    comments: [
      { author: 'igl_main', age: '7 hours ago', score: 12, body: 'Lite caller + Pro entry is common in our stack.' },
      { author: 'budget_aware', age: '6 hours ago', score: 6, body: 'Cheaper than two Pro subs if one player already aims fine.' },
    ],
  },
  {
    slug: 'fov-with-esp-stack',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'FOV bump plus wide ESP — too much peripheral noise?',
    excerpt: 'Wide FOV made radar feel tiny. Reverted both.',
    author: 'wide_angle_try',
    age: '9 hours ago',
    commentsCount: 2,
    upvotes: 18,
    body: [
      'Plus ten FOV and max radar range turned fights into star fields. Back to default FOV, medium radar.',
    ],
    comments: [
      { author: 'quiet_hud', age: '8 hours ago', score: 5, body: 'Change one variable per night. Classic advice because it works.' },
      { author: 'thermal_maps', age: '7 hours ago', score: 3, body: 'Thin outlines help when FOV is wide.' },
    ],
  },
  {
    slug: 'hwid-read-before-buy',
    category: 'General',
    categoryTone: 'purple',
    title: 'New motherboard — do I need HWID before first launch?',
    excerpt: 'Fresh board, same Windows drive. Wondering if I should spoof before Rob Run sees the PC.',
    author: 'tower_only',
    age: '10 hours ago',
    commentsCount: 2,
    upvotes: 37,
    flair: 'HWID',
    body: [
      'Support thread plus blog sorted init error vs hardware ban. Saved money and stress.',
    ],
    comments: [
      { author: 'new_robrun_acct', age: '9 hours ago', score: 10, body: 'Verify game files gang represent.' },
      { author: 'patient_buyer', age: '8 hours ago', score: 4, body: 'HWID is last resort, not first click.' },
    ],
  },
  {
    slug: 'utility-checkout-surprise',
    category: 'Community',
    categoryTone: 'green',
    title: 'Skin Changer — friends still see default skins, right?',
    excerpt: 'Wanted mirror skins but squad says I look stock in-game.',
    author: 'dress_up',
    age: '11 hours ago',
    commentsCount: 2,
    upvotes: 24,
    body: [
      'Checkout flow shows combat vs utility buttons. I mashed the shiny skin card. Support clarified in one email.',
    ],
    comments: [
      { author: 'skin_flex', age: '10 hours ago', score: 6, body: 'Read product title twice. Mirror only, not server-side.' },
      { author: 'first_buyer', age: '9 hours ago', score: 3, body: 'Features pillar lists what each button unlocks.' },
    ],
  },
  {
    slug: 'patch-notes-speedrun',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'Who actually reads full patch notes before launching loader?',
    excerpt: 'I skim until I see “anti-cheat” then open status.',
    author: 'patch_veteran',
    age: '12 hours ago',
    commentsCount: 2,
    upvotes: 29,
    flair: 'Patch',
    body: [
      'Ctrl+F anti-cheat and networking. Everything else is balance noise for my preset workflow.',
    ],
    comments: [
      { author: 'robrun-update-tool-compatibility', age: '11 hours ago', score: 8, body: 'Yellow status before skim is the wrong order.' },
      { author: 'loot_rush', age: '10 hours ago', score: 4, body: 'I learned that the hard way last season.' },
    ],
  },
  {
    slug: 'practice-lobby-colors',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Practice lobby lighting broke my ESP colors — remap night',
    excerpt: 'Map swap without retuning is a rookie mistake I keep making.',
    author: 'first_week_lite',
    age: '13 hours ago',
    commentsCount: 2,
    upvotes: 21,
    body: [
      'Day map preset invisible on night contract art. Keep per-map color slots like sens profiles.',
    ],
    comments: [
      { author: 'cave_rat', age: '12 hours ago', score: 5, body: 'Second monitor wiki map plus minimal ESP is my crutch.' },
      { author: 'minimal_esp', age: '11 hours ago', score: 3, body: 'Saved three presets: day, night, event.' },
    ],
  },
  {
    slug: 'support-ticket-trio',
    category: 'General',
    categoryTone: 'purple',
    title: 'Support answered fast when I sent the magic trio',
    excerpt: 'Order email, Windows build, exact error string.',
    author: 'ticket_newbie',
    age: '14 hours ago',
    commentsCount: 2,
    upvotes: 33,
    body: [
      'Skipped screenshots of entire desktop. Three lines in ticket body, reply same day.',
    ],
    comments: [
      { author: 'discord-ticket-speed', age: '13 hours ago', score: 9, body: 'Forum agrees — trio beats novels.' },
      { author: 'vet_queue', age: '12 hours ago', score: 4, body: 'Hash from portal if SmartScreen blocks.' },
    ],
  },
  {
    slug: 'lite-radar-second-monitor',
    category: 'Community',
    categoryTone: 'green',
    title: 'Moved radar to iPad — main monitor finally breathable',
    excerpt: 'Capture card hack for overlay placement.',
    author: 'duo_cartographer',
    age: '15 hours ago',
    commentsCount: 2,
    upvotes: 27,
    body: [
      'Not everyone has second PC. iPad browser full-screen radar mirror via OBS worked for our squad.',
    ],
    comments: [
      { author: 'dual-monitor-overlay', age: '14 hours ago', score: 7, body: 'Watch scaling — 125% Windows wrecks offsets.' },
      { author: 'StreakHunter', age: '13 hours ago', score: 5, body: 'Radar off main is underrated for aim focus.' },
    ],
  },
  {
    slug: 'script-not-magic',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Pro script will not fix bad crosshair placement — confirming',
    excerpt: 'Still whiffing until I pre-aim corners.',
    author: 'pro_day_one',
    age: '16 hours ago',
    commentsCount: 2,
    upvotes: 30,
    body: [
      'Assist only grabs when you are already close. Game sense still matters and I am mediocre.',
    ],
    comments: [
      { author: 'recoil_nerd', age: '15 hours ago', score: 8, body: 'Learn gun rhythm without assist one night a week.' },
      { author: 'snap_back', age: '14 hours ago', score: 5, body: 'Smaller FOV taught me to aim first.' },
    ],
  },
  {
    slug: 'compare-sites-thread',
    category: 'Community',
    categoryTone: 'green',
    title: 'Compared three cheat sites — update speed won',
    excerpt: 'Not naming competitors. Changelog honesty mattered.',
    author: 'returning_buyer',
    age: '17 hours ago',
    commentsCount: 2,
    upvotes: 45,
    body: [
      'Feature parity looked identical. Status page updated within hours after ROB RUN patch here. That sold me.',
    ],
    comments: [
      { author: 'robrun-tool-features-discussion', age: '16 hours ago', score: 11, body: 'Support reply test before buy is underrated.' },
      { author: 'risk_aware', age: '15 hours ago', score: 6, body: 'Still assume ban risk everywhere.' },
    ],
  },
  {
    slug: 'ugc-not-instant',
    category: 'General',
    categoryTone: 'purple',
    title: 'UGC appeal is weeks not hours — setting expectations',
    excerpt: 'Thought appeal SKU was magic undo button.',
    author: 'bank_dispute',
    age: '18 hours ago',
    commentsCount: 2,
    upvotes: 28,
    flair: 'UGC',
    body: [
      'Paperwork organizer, not teleport unban. Timeline blog should be mandatory reading.',
    ],
    comments: [
      { author: 'ugc-timeline', age: '17 hours ago', score: 9, body: 'Weeks is normal. Plan alt account meanwhile.' },
      { author: 'vac_popup', age: '16 hours ago', score: 4, body: 'Different product from HWID entirely.' },
    ],
  },
  {
    slug: 'external-loader-update',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'External loader update bigger than game patch this week',
    excerpt: 'Changelog thicker than Rob Run notes.',
    author: 'inject_skeptic',
    age: '19 hours ago',
    commentsCount: 2,
    upvotes: 31,
    body: [
      'Downloaded new build before queue. Old exe launched but ESP offset was wrong — practice lobby caught it.',
    ],
    comments: [
      { author: 'patch_day_vet', age: '18 hours ago', score: 7, body: 'Green without changelog read is fake confidence.' },
      { author: 'status_watcher', age: '17 hours ago', score: 4, body: 'Offset issues = always rehearsal queue first.' },
    ],
  },
  {
    slug: 'ban-risk-family-pc',
    category: 'Community',
    categoryTone: 'green',
    title: 'Family PC — explained ban risk to my brother before install',
    excerpt: 'Shared Steam machine needs honest conversation.',
    author: 'family_gamer',
    age: '20 hours ago',
    commentsCount: 2,
    upvotes: 23,
    body: [
      'Separate Windows user helped, separate Steam account did not stop terms risk. He opted out — respect.',
    ],
    comments: [
      { author: 'shared-family-pc', age: '19 hours ago', score: 6, body: 'Portal login isolation matters too.' },
      { author: 'casual_only', age: '18 hours ago', score: 3, body: 'Kids plus cheats = bad combo anyway.' },
    ],
  },
  {
    slug: 'stream-small-audience',
    category: 'Community',
    categoryTone: 'green',
    title: 'Twelve viewers still worth stream-proof setup?',
    excerpt: 'Clip bots do not care about follower count.',
    author: 'stream_jenna',
    age: '21 hours ago',
    commentsCount: 2,
    upvotes: 20,
    flair: 'Streaming',
    body: [
      'VOD retention means one frame can haunt you. I test capture either way.',
    ],
    comments: [
      { author: 'obs-game-bar-retest', age: '20 hours ago', score: 5, body: 'Small channel gang does the same checklist.' },
      { author: 'clip_safe', age: '19 hours ago', score: 3, body: 'Preview lies. File does not.' },
    ],
  },
  {
    slug: 'buy-guide-printed',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Printed the 2026 buy guide like a dinosaur — helped',
    excerpt: 'PDF on second monitor during first portal login.',
    author: 'first_cart',
    age: '22 hours ago',
    commentsCount: 2,
    upvotes: 17,
    body: [
      'Old habit from tax season. Step checklist meant I did not skip practice lobby.',
    ],
    comments: [
      { author: 'checkout_nervous', age: '21 hours ago', score: 4, body: 'Buy guide flow is boring on purpose. Good.' },
      { author: 'patient_buyer', age: '20 hours ago', score: 2, body: 'Digital is fine if you actually read it.' },
    ],
  },
  {
    slug: 'esp-distance-filter',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Distance filter on ESP saved my ranked focus',
    excerpt: 'Hid far heroes until fights mattered.',
    author: 'quiet_hud',
    age: '23 hours ago',
    commentsCount: 2,
    upvotes: 36,
    body: [
      'Used to stare at map edges. Cap at mid range let me watch crosshair again.',
    ],
    comments: [
      { author: 'box_check', age: '22 hours ago', score: 8, body: 'ESP explained blog mentions this — tried late.' },
      { author: 'esp-vs-radar', age: '21 hours ago', score: 5, body: 'Pair with quieter radar refresh.' },
    ],
  },
  {
    slug: 'wrong-card-email',
    category: 'General',
    categoryTone: 'purple',
    title: 'Paid with wife’s card, email mine — portal empty',
    excerpt: 'Receipt email mismatch tripped me.',
    author: 'checkout_nervous',
    age: '1 day ago',
    commentsCount: 2,
    upvotes: 32,
    flair: 'Billing',
    body: [
      'Support merged order after I sent receipt PDF. Next time same email everywhere.',
    ],
    comments: [
      { author: 'wrong-tier-refund', age: '23 hours ago', score: 9, body: 'Billing tickets need order ID from receipt.' },
      { author: 'chargeback-warning', age: '22 hours ago', score: 5, body: 'Never chargeback before email support.' },
    ],
  },
  {
    slug: 'auto-parry-hype',
    category: 'Community',
    categoryTone: 'green',
    title: 'Auto parry clips lie — hero cooldowns still slap you',
    excerpt: 'Macro did not make me Haze main.',
    author: 'parry_dreamer',
    age: '1 day ago',
    commentsCount: 2,
    upvotes: 25,
    body: [
      'Limits blog said assist not autopilot. Ranked still punished greedy parries.',
    ],
    comments: [
      { author: 'macro_curious', age: '23 hours ago', score: 6, body: 'Practice timing without toggle first.' },
      { author: 'carry_main', age: '22 hours ago', score: 4, body: 'Movement macros age on patches faster than ESP.' },
    ],
  },
  {
    slug: 'status-discord-vs-site',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'Discord said green, site yellow for ten minutes — which wins?',
    excerpt: 'Mods posted early. Site lagged.',
    author: 'preset_guy',
    age: '1 day ago',
    commentsCount: 2,
    upvotes: 38,
    body: [
      'Waited for site plus changelog before download. Discord celebrated early build.',
    ],
    comments: [
      { author: 'patch-day-status', age: '23 hours ago', score: 10, body: 'Second green ping gang.' },
      { author: 'NightRaid', age: '22 hours ago', score: 5, body: 'Site is source of truth when they disagree.' },
    ],
  },
  {
    slug: 'lite-first-month',
    category: 'Community',
    categoryTone: 'green',
    title: 'Month one on Lite only — do I need Pro yet?',
    excerpt: 'Winning trades, losing map info sometimes.',
    author: 'budget_aware',
    age: '1 day ago',
    commentsCount: 2,
    upvotes: 42,
    body: [
      'Radar and boxes enough for now. Pro trial might be week six if KD plateaus.',
    ],
    comments: [
      { author: 'lite_to_pro', age: '23 hours ago', score: 11, body: 'Upgrade when aim is the choke point, not vision.' },
      { author: 'one_more_raid', age: '22 hours ago', score: 4, body: 'Highlight Pro rows you would click nightly.' },
    ],
  },
  {
    slug: 'vac-verify-win',
    category: 'General',
    categoryTone: 'purple',
    title: 'Verify files fixed proprietary anti-cheat init — no extra purchase',
    excerpt: 'Posting so the next panic searcher sees it.',
    author: 'vac_popup',
    age: '1 day ago',
    commentsCount: 2,
    upvotes: 51,
    flair: 'proprietary anti-cheat',
    body: [
      'Reboot, verify, launch vanilla. Error gone. HWID cart closed.',
    ],
    comments: [
      { author: 'error_spam', age: '23 hours ago', score: 14, body: 'Security-error thread canon.' },
      { author: 'tower_only', age: '22 hours ago', score: 6, body: 'Still read HWID page if login fails after that.' },
    ],
  },
  {
    slug: 'creator-overlay-minimal',
    category: 'Community',
    categoryTone: 'green',
    title: 'Creators — minimal overlay still reads cleaner on cam',
    excerpt: 'Face cam corner needs less HUD chrome.',
    author: 'stream_jenna',
    age: '1 day ago',
    commentsCount: 2,
    upvotes: 19,
    body: [
      'Stream-proof hides capture, minimal preset hides my embarrassment when chat watches minimap.',
    ],
    comments: [
      { author: 'robrun-minimal-overlay', age: '23 hours ago', score: 5, body: 'Audio up, radar down — same vibe.' },
      { author: 'stream-proof-robrun-creators', age: '22 hours ago', score: 3, body: 'Guide Q&A links full checklist.' },
    ],
  },
];

const playerDiscussionThreads: ForumPost[] = [
  {
    slug: 'esp-vs-radar',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'ESP vs radar — which do you actually run?',
    excerpt: 'Lite bundles both but I keep turning one off. Curious what other stacks use nightly.',
    author: 'RogueHunter',
    age: '5 hours ago',
    commentsCount: 11,
    upvotes: 88,
    flair: 'Discussion',
    body: [
      'Lite gives you both and I keep toggling like an idiot.',
      'Boxes help in lane. The 2D radar pulls my eyes off crosshair every team fight. Maybe I just need practice.',
    ],
    comments: [
      { author: 'StreakHunter', age: '4 hours ago', score: 21, body: 'Radar on a second monitor for me. ESP only on main screen or I stop aiming.' },
      { author: 'solo_trio', age: '3 hours ago', score: 16, body: 'Friend calls rotates, I run minimal ESP. Comms beat another overlay line.' },
    ],
  },
  {
    slug: 'robrun-update-tool-compatibility',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'Banner says Updating — do I keep launching or sit out?',
    excerpt: 'Status banner flipped to Updating mid-session. Do you close the loader or wait it out?',
    author: 'NightRaid',
    age: 'Yesterday',
    commentsCount: 14,
    upvotes: 72,
    body: [
      'Patch dropped, status still yellow, and my duo is already in casual.',
      'Last season I ran a stale loader and spent all night reinstalling. Trying not to be that guy again.',
    ],
    comments: [
      { author: 'patch_veteran', age: 'Yesterday', score: 19, body: 'Wait for the stable note, not the first green dot. Learned that twice.' },
      { author: 'WildMain', age: 'Yesterday', score: 14, body: 'Use the downtime to export presets. Beats scrolling Twitter angry.' },
    ],
  },
  {
    slug: 'best-robrun-stages-for-beginners',
    category: 'Community',
    categoryTone: 'green',
    title: 'Which map should a new player learn first?',
    excerpt: 'Three lanes, six heroes, I am lost. One map to grind routes?',
    author: 'NewRecruit',
    age: 'Yesterday',
    commentsCount: 10,
    upvotes: 55,
    flair: 'New players',
    body: [
      'Lanes, coins, six enemies I cannot name yet. Brain full.',
      'Fine grinding casual until one map makes sense. Ranked can wait until I stop face-checking alone.',
    ],
    comments: [
      { author: 'map_owl', age: 'Yesterday', score: 18, body: 'Pick whichever map you queue most and walk it in customs. Muscle memory beats guide essays.' },
      { author: 'OldWild', age: 'Yesterday', score: 12, body: 'Learn soul timing on one map before you chase rank. Boring advice that works.' },
    ],
  },
  {
    slug: 'robrun-account-security',
    category: 'General',
    categoryTone: 'purple',
    title: 'How do you keep your Steam account safe with tools?',
    excerpt: 'Saw a buddy lose access after a random exe. What habits actually help?',
    author: 'LootRunner',
    age: '2 days ago',
    commentsCount: 9,
    upvotes: 63,
    body: [
      'Friend ran a random loader from a Discord link and lost Steam access. Shook me.',
      'I only download from the buyer portal now. Still paranoid about guard codes and shared passwords.',
    ],
    comments: [
      { author: 'SafeExtract', age: '2 days ago', score: 22, body: 'Unique email for checkout, 2FA on Rob Run, never share portal login. Basic but people skip it.' },
      { author: 'bank_dispute', age: '2 days ago', score: 15, body: 'Chargebacks lock portals. Ticket billing issues before the bank.' },
    ],
  },
  {
    slug: 'robrun-tool-features-discussion',
    category: 'General',
    categoryTone: 'purple',
    title: 'What do you compare first when shopping tools?',
    excerpt: 'Feature lists all look the same. What do you actually verify?',
    author: 'NightRaid',
    age: '2 days ago',
    commentsCount: 13,
    upvotes: 49,
    flair: 'Discussion',
    body: [
      'Every shop page has ESP, aim, “undetected.” Hard to tell who is real.',
      'I stopped caring about color sliders. I want a status page that moves after ROB RUN patches and support that answers when it is yellow.',
    ],
    comments: [
      { author: 'compare_buyer', age: '2 days ago', score: 17, body: 'Dated changelog beats “updated 2026” badges. Screenshots lie.' },
      { author: 'RaidReady', age: '2 days ago', score: 13, body: 'Support reply time when status is yellow. That is when you need them.' },
    ],
  },
  {
    slug: 'favorite-map',
    category: 'General',
    categoryTone: 'purple',
    title: 'Favorite map / queue combo right now?',
    excerpt: 'Casual for chill, ranked when trio is on. What is your default?',
    author: 'RaidRunner',
    age: '2 hours ago',
    commentsCount: 18,
    upvotes: 94,
    flair: 'Active',
    body: [
      'Casual when solo, ranked when the trio is voice comms. That is the whole strategy.',
      'I know one map cold and fake it on the others. Working on that before I blame randos.',
    ],
    comments: [
      { author: 'StreakHunter', age: '1 hour ago', score: 22, body: 'Ranked when friends online, casual solo. Less voice yelling.' },
      { author: 'gpu_old', age: '55 min. ago', score: 15, body: 'FPS dips on one night map. I dodge it, not proud.' },
      { author: 'SoloQueue', age: '40 min. ago', score: 11, body: 'Casual all day. Ranked stress not worth it after work.' },
    ],
  },
  {
    slug: 'budget-weapons',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Budget avatar builds that still win lanes?',
    excerpt: 'Trying not to full greed every soul. Cheap builds that work?',
    author: 'build_scout',
    age: '5 hours ago',
    commentsCount: 12,
    upvotes: 67,
    flair: 'Discussion',
    body: [
      'I keep buying luxury items and losing lane at ten minutes.',
      'Looking for marksman routes that spike off two items so early fights are not charity.',
    ],
    comments: [
      { author: 'BudgetHunter', age: '4 hours ago', score: 19, body: 'Two-item spike into utility. Boring but wins pubs.' },
      { author: 'RunVeteran', age: '3 hours ago', score: 14, body: 'Starter kits underrated first week of a patch.' },
      { author: 'NewRecruit', age: '2 hours ago', score: 8, body: 'Saving thread. Broke until payday.' },
    ],
  },
  {
    slug: 'esp-radar-basics',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'ESP / radar basics for someone new to overlays',
    excerpt: 'Not asking for a sermon — what should a first-timer expect?',
    author: 'CuriousRunner',
    age: 'Yesterday',
    commentsCount: 9,
    upvotes: 52,
    flair: 'Discussion',
    body: [
      'Never used an overlay on Rob Run before. What does Lite actually put on my monitor?',
      'I read the ban risk stuff. Still curious what boxes and radar look like in a real queue.',
    ],
    comments: [
      { author: 'box_check', age: 'Yesterday', score: 16, body: 'Boxes show who is where. Radar is top-down dots. Neither aims for you on Lite.' },
      { author: 'ban_realist', age: 'Yesterday', score: 12, body: 'Read ban risk post once. Sobering and honest.' },
      { author: 'RaidReady', age: 'Yesterday', score: 9, body: 'ESP explained blog is short. Start there.' },
    ],
  },
  {
    slug: 'fps-drops-patch',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'FPS tanked after latest patch — you too?',
    excerpt: 'Stutters when chase segments stack. Drivers reinstalled already.',
    author: 'FPSHunter',
    age: 'Yesterday',
    commentsCount: 15,
    upvotes: 78,
    body: [
      'Stutters when chase segments stack. Drivers reinstalled already.',
      'Overlay on conservative preset still dips after 90 minutes. Might be me, might be patch.',
    ],
    comments: [
      { author: 'PixelPlays', age: 'Yesterday', score: 18, body: 'Discord hardware accel off helped random stutters for me.' },
      { author: 'long_raid', age: 'Yesterday', score: 11, body: 'Restart loader + game hour three. Old habit from other titles.' },
      { author: 'OneTap', age: 'Yesterday', score: 10, body: 'Clean install of GPU driver, not “update on top”.' },
    ],
  },
  {
    slug: 'beginner-mistakes',
    category: 'Community',
    categoryTone: 'green',
    title: 'Biggest mistakes you see from new ROB RUN players?',
    excerpt: 'Week two and I still feed coins. What should I fix first?',
    author: 'NewSeason',
    age: '2 days ago',
    commentsCount: 11,
    upvotes: 61,
    flair: 'New players',
    body: [
      'Two weeks in and I am still donating coins like it is a charity.',
      'Too many heroes, too many items, chat yelling “rotate.” What do I fix first?',
    ],
    comments: [
      { author: 'OldWild', age: '2 days ago', score: 20, body: 'One hero pool first. Three heroes poorly beats one well.' },
      { author: 'igl_main', age: '2 days ago', score: 15, body: 'Map awareness before flashy builds. Minimap is free.' },
      { author: 'LootAndRun', age: '2 days ago', score: 13, body: 'Soul timing wins low elo more than crack aim.' },
    ],
  },
];

const communityThreads: ForumPost[] = [
  {
    slug: 'overlay-too-busy',
    category: 'Community',
    categoryTone: 'green',
    title: 'Overlay feels crowded — what do you turn off first?',
    excerpt: 'Day-one me turned on every checkbox. Screen looked like a flight deck.',
    author: 'quiet_solo',
    age: '3 hours ago',
    commentsCount: 3,
    upvotes: 41,
    flair: 'Setup',
    body: [
      'First night I maxed ESP distance and every pickup ping. Could not see the fight.',
      'Cut distance in half, killed distant weapon markers, kept boxes for heroes I might actually shoot. Readable again.',
      'Teammates got a cool blue; enemies stayed warm orange so my eyes knew who to track.',
    ],
    comments: [
      { author: 'loot_rat_91', age: '2 hours ago', score: 14, body: 'I run “casual chill” and “ranked serious” presets. Swap before queue, not mid-fight.' },
      { author: 'mod_riley', age: '1 hour ago', score: 9, body: 'ESP blog has a sane starter layout. One slider per session beats panic toggling.' },
      { author: 'night_owl', age: '45 min. ago', score: 6, body: 'Night maps? Dim boxes before you touch distance. Neon hurts.' },
    ],
  },
  {
    slug: 'smartscreen-loader',
    category: 'General',
    categoryTone: 'purple',
    title: 'SmartScreen blocked the loader on first download',
    excerpt: 'Big scary blue screen. Almost deleted the file.',
    author: 'fresh_install',
    age: '5 hours ago',
    commentsCount: 2,
    upvotes: 36,
    flair: 'Support',
    body: [
      'Windows yelled about an unknown publisher. I compared the hash on the portal page to my download, then More info → Run anyway.',
      'If it still bricks, copy the exact error into a ticket. Nobody needs twelve monitor screenshots.',
    ],
    comments: [
      { author: 'portal_ace', age: '4 hours ago', score: 11, body: 'Hash first. Sometimes a fresh build just dropped and forums lag.' },
      { author: 'dual_boot', age: '3 hours ago', score: 4, body: 'Whitelisted the loader folder. Prompts stopped nagging.' },
    ],
  },
  {
    slug: 'patch-wait-time',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'How long do you wait after a big patch?',
    excerpt: 'Yellow banner and itchy hands. Trying to learn patience.',
    author: 'patient_wild',
    age: '8 hours ago',
    commentsCount: 3,
    upvotes: 52,
    flair: 'Patch day',
    body: [
      'Tiny hotfixes sometimes show up in a few hours. Big proprietary anti-cheat-adjacent bumps can eat the whole afternoon.',
      'I do not load combat modules into ranked until there is a green build note with words, not just a dot on the banner.',
      'Patch days are for exporting JSON and walking the dog, not YOLO queue.',
    ],
    comments: [
      { author: 'ops_watcher', age: '7 hours ago', score: 16, body: 'I keep last-good settings in a txt file. Paste after every update.' },
      { author: 'vet_queue', age: '6 hours ago', score: 12, body: 'Security-patch blog is literally my checklist. Boring saves accounts.' },
      { author: 'duo_queue', age: '5 hours ago', score: 5, body: 'Me and duo ping each other in Support before either queues. Peer pressure helps.' },
    ],
  },
  {
    slug: 'share-presets',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Sharing configs with a friend — safe way?',
    excerpt: 'He asked for my portal password. Hard no.',
    author: 'duo_icarus',
    age: '11 hours ago',
    commentsCount: 2,
    upvotes: 28,
    body: [
      'License stays on your account. We export JSON from the portal and he imports on his PC.',
      'Strip Pro-only rows if he is on Lite or his menu fills with grayed toggles and confusion.',
    ],
    comments: [
      { author: 'buyer_echo', age: '10 hours ago', score: 8, body: 'Never share login. Support exists for license weirdness.' },
      { author: 'rr_lead', age: '9 hours ago', score: 5, body: 'We drop versioned exports in Support pins after patches. Flex team lifesaver.' },
    ],
  },
  {
    slug: 'cave-preset',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Separate preset for lane brawls vs late objective fights?',
    excerpt: 'Tight ESP in alleys, wider radar when coins get noisy.',
    author: 'key_legend',
    age: '14 hours ago',
    commentsCount: 2,
    upvotes: 33,
    flair: 'Presets',
    body: [
      'Lane preset: short player distance, barely any pickup spam. Late-game preset: wider radar, soul timers on, still no Christmas-tree HUD.',
      'Name them like adults. “preset_final_v3” caused a panic swap in ranked once.',
    ],
    comments: [
      { author: 'map_owl', age: '12 hours ago', score: 9, body: 'Bind swap before fight. Menu mid-teamfight is how you die.' },
      { author: 'status_watcher', age: '11 hours ago', score: 6, body: 'Compare-cheats post lists which modules each tier even unlocks.' },
    ],
  },
  {
    slug: 'discord-ticket-speed',
    category: 'Community',
    categoryTone: 'green',
    title: 'What gets tickets answered faster?',
    excerpt: 'My novel got ignored. Three lines got a same-day reply.',
    author: 'ticket_newbie',
    age: '1 day ago',
    commentsCount: 2,
    upvotes: 22,
    body: [
      'First ticket was screenshots and vibes. No order ID.',
      'Second ticket: checkout email, Windows build, exact loader error paste. Answered that night.',
    ],
    comments: [
      { author: 'preset_guy', age: '22 hours ago', score: 10, body: 'Support page literally lists the fields. Wild concept.' },
      { author: 'returning_buyer', age: '20 hours ago', score: 4, body: 'One problem per ticket. Megathreads slow everyone down.' },
    ],
  },
  {
    slug: 'robrun-radar-tip',
    category: 'Community',
    categoryTone: 'green',
    title: 'Radar settings that do not fry your brain in ranked',
    excerpt: 'Shrunk the widget, turned footsteps back up.',
    author: 'wild_life',
    age: '1 day ago',
    commentsCount: 2,
    upvotes: 19,
    body: [
      'Casual queue: tiny radar, slower refresh, ears doing real work. Ally dots on, soul phase spam off so mid lane stays readable.',
    ],
    comments: [
      { author: 'solo_main', age: '18 hours ago', score: 7, body: 'Streamers: OBS test still mandatory. Wrong capture leaks boxes.' },
      { author: 'support_ping', age: '16 hours ago', score: 5, body: 'Stream-proof blog has capture modes that actually matter.' },
    ],
  },
  {
    slug: 'aim-smoothing-start',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Starter smoothing that still looks natural',
    excerpt: 'Looked like a aimbot clip day one. Toned it down.',
    author: 'pro_day_one',
    age: '2 days ago',
    commentsCount: 3,
    upvotes: 37,
    flair: 'Pro tier',
    body: [
      'High smoothing, tiny FOV, one hero in practice lobby until flicks stopped snapping on replay.',
      'Chest bone only until recoil felt mine, not the script fighting my mouse.',
    ],
    comments: [
      { author: 'recoil control_nerd', age: '1 day ago', score: 12, body: 'Notebook doc of each tweak. Brain forgets after a weekend off.' },
      { author: 'lane_mod', age: '1 day ago', score: 8, body: 'Script blog defaults are conservative for a reason. Start there.' },
      { author: 'cave_hunter', age: '20 hours ago', score: 4, body: 'Mobility hero profile ≠ sniper profile. Different JSON files.' },
    ],
  },
  {
    slug: 'dual-monitor-overlay',
    category: 'General',
    categoryTone: 'purple',
    title: 'Overlay offset on dual monitors',
    excerpt: 'ESP boxes lived in the wallpaper. Fun.',
    author: 'two_screen',
    age: '2 days ago',
    commentsCount: 2,
    upvotes: 26,
    body: [
      'Game on 1440p, Windows scaling 125%. Boxes drifted half a screen right.',
      'Borderless, 100% scaling on the gaming panel, recalibrate in practice lobby. Fixed.',
    ],
    comments: [
      { author: 'dpi_fixer', age: '36 hours ago', score: 9, body: 'Check which GPU drives which cable. Dumb until it is not.' },
      { author: 'patch_mod', age: '30 hours ago', score: 5, body: 'Any res change = rerun alignment. Non-negotiable.' },
    ],
  },
  {
    slug: 'backup-before-update',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'Back up presets before Windows updates',
    excerpt: 'Patch Tuesday ate my profile folder.',
    author: 'sysadmin_pc',
    age: '2 days ago',
    commentsCount: 2,
    upvotes: 31,
    flair: 'Tip',
    body: [
      'Cumulative update reset a custom path I had been tuning for weeks.',
      'Now I export from portal into Documents with the date in the filename before Microsoft does Microsoft things.',
    ],
    comments: [
      { author: 'cloud_sync', age: '40 hours ago', score: 8, body: 'Cloud sync helps. Local zip is my panic button.' },
      { author: 'mod_riley', age: '38 hours ago', score: 4, body: 'Ticket with OS build number saves back-and-forth.' },
    ],
  },
  {
    slug: 'lite-upgrade-path',
    category: 'Community',
    categoryTone: 'green',
    title: 'Upgrading Lite to Pro mid-season',
    excerpt: 'Month on Lite, caved for aim tab.',
    author: 'awareness_only',
    age: '3 days ago',
    commentsCount: 2,
    upvotes: 34,
    body: [
      'Started Lite for boxes and radar. Upgraded through portal a month later.',
      'ESP presets survived. New script panel did not magically configure itself. Another weekend of tuning.',
    ],
    comments: [
      { author: 'portal_ace', age: '2 days ago', score: 11, body: 'Pricing weird? Ticket before you pay twice.' },
      { author: 'mid_season', age: '2 days ago', score: 6, body: 'Export JSON anyway. Trust issues justified.' },
    ],
  },
  {
    slug: 'ugc-timeline',
    category: 'General',
    categoryTone: 'purple',
    title: 'How long does UGC paperwork usually take?',
    excerpt: 'Eleven days for first reply. Not a same-day undo.',
    author: 'appeal_wait',
    age: '3 days ago',
    commentsCount: 3,
    upvotes: 29,
    flair: 'UGC',
    body: [
      'Filed through the UGC workspace, watched the dashboard like a hawk.',
      'First platform response at day eleven. End state was partial lift, not a shiny fresh account.',
      'Tool helped organize mail threads. Still not a teleport unban button.',
    ],
    comments: [
      { author: 'vet_queue', age: '3 days ago', score: 9, body: 'Read limits on the product page. Sets expectations.' },
      { author: 'new_account', age: '2 days ago', score: 5, body: 'Sometimes new account + HWID path beats months of appeal.' },
      { author: 'paper_trail', age: '2 days ago', score: 4, body: 'PDF receipts with dates. Boring wins.' },
    ],
  },
  {
    slug: 'camo-local-only',
    category: 'Community',
    categoryTone: 'green',
    title: 'Skin preview utility — do friends see it?',
    excerpt: 'Looked god tier to me. Duo saw defaults.',
    author: 'dress_up',
    age: '3 days ago',
    commentsCount: 2,
    upvotes: 21,
    body: [
      'Cosmetic preview for clip b-roll. Gorgeous on my client.',
      'Friend in party said I still wore stock skins. Local mirror only. Skins blog spells it out if you skim.',
    ],
    comments: [
      { author: 'stream_clip', age: '2 days ago', score: 7, body: 'Great for thumbnails. Useless for lobby flex.' },
      { author: 'buyer_echo', age: '2 days ago', score: 5, body: 'Utility product page has a limits block. Read it once.' },
    ],
  },
  {
    slug: 'cloud-dma-question',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Cloud DMA — anyone running without a physical DMA card?',
    excerpt: 'Assumed DMA cart included ESP. Nope.',
    author: 'hardware_curious',
    age: '4 days ago',
    commentsCount: 2,
    upvotes: 27,
    flair: 'Cloud DMA',
    body: [
      'I thought Cloud DMA checkout meant full combat stack. Onboarding is the hardware path only.',
      'Still bought Pro for live-match modules. Read both pages or wallet cries.',
    ],
    comments: [
      { author: 'status_watcher', age: '3 days ago', score: 10, body: 'DMA page scope ≠ Lite/Pro page scope. Intentional split.' },
      { author: 'build_planner', age: '3 days ago', score: 5, body: 'Screenshot what you think you are buying. Prevents double cart rage.' },
    ],
  },
  {
    slug: 'fps-drop-long-session',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'FPS dips after three-hour sessions',
    excerpt: 'Restart loader and game; check overlay logging.',
    author: 'long_raid',
    age: '4 days ago',
    commentsCount: 2,
    upvotes: 23,
    body: [
      'Third hour stutters. Full restart of loader + game fixes it temporarily. Disabled verbose debug logging in portal and it helped a bit.',
    ],
    comments: [
      { author: 'vram_watch', age: '3 days ago', score: 8, body: 'Also lower texture settings if you run HD packs.' },
      { author: 'preset_guy', age: '3 days ago', score: 4, body: 'Ticket with approximate session length if it keeps happening.' },
    ],
  },
  {
    slug: 'keybind-clash',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Menu key stole my dash bind',
    excerpt: 'Opened loader menu instead of sliding. Died twice.',
    author: 'bind_chaos',
    age: '4 days ago',
    commentsCount: 2,
    upvotes: 18,
    body: [
      'Default loader hotkey sat on the same key as my mobility ability.',
      'Moved menu to Home, left ROB RUN binds alone. Tiny fix, two throws before I noticed.',
    ],
    comments: [
      { author: 'lefty', age: '3 days ago', score: 6, body: 'Lefty mice: side buttons love to collide too.' },
      { author: 'support_ping', age: '3 days ago', score: 3, body: 'Export binds once happy. Future you says thanks.' },
    ],
  },
  {
    slug: 'spawn-overlay-timing',
    category: 'Community',
    categoryTone: 'green',
    title: 'When do you enable radar after respawn?',
    excerpt: 'Full overlay on hero pick screen was chaos.',
    author: 'spawn_main',
    age: '5 days ago',
    commentsCount: 2,
    upvotes: 16,
    body: [
      'Old habit: toggle everything during hero select. Screen cluttered while I read power-ups.',
      'Now I wait until I spawn in lane, then flip the full preset. Cleaner load-in.',
    ],
    comments: [
      { author: 'vault_rat', age: '4 days ago', score: 5, body: 'Draft preset vs in-match preset. Two files.' },
      { author: 'lane_mod', age: '4 days ago', score: 3, body: 'Name them obvious in portal. Future panic avoided.' },
    ],
  },
  {
    slug: 'wrong-tier-refund',
    category: 'General',
    categoryTone: 'purple',
    title: 'Bought Pro but only needed Lite: options?',
    excerpt: 'Support ticket with order email; do not chargeback blindly.',
    author: 'buyer_regret',
    age: '5 days ago',
    commentsCount: 2,
    upvotes: 20,
    body: [
      'Misread comparison table. Support asked for order ID and explained downgrade policy. Took a few days but we moved to Lite instead of eating Pro cost.',
    ],
    comments: [
      { author: 'patch_mod', age: '4 days ago', score: 8, body: 'Read comparison and FAQ before paying when unsure.' },
      { author: 'patient_buyer', age: '4 days ago', score: 4, body: 'Chargebacks burn portal access—ticket first.' },
    ],
  },
  {
    slug: 'cave-night-colors',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Color palette for low-light ROB RUN maps',
    excerpt: 'Neon greens blow out on dark map lighting.',
    author: 'cqb_eyes',
    age: '5 days ago',
    commentsCount: 2,
    upvotes: 24,
    flair: 'ESP',
    body: [
      'Switched player boxes to soft cyan, distance text to off-white, objective pings to amber under 40m. Readable without blooming in low-light games.',
    ],
    comments: [
      { author: 'color_blind', age: '4 days ago', score: 7, body: 'Protanopia-friendly palettes exist in the ESP guide.' },
      { author: 'mod_riley', age: '4 days ago', score: 4, body: 'Save a night preset; do not tweak mid-fight.' },
    ],
  },
  {
    slug: 'mac-parallels-no',
    category: 'General',
    categoryTone: 'purple',
    title: 'Anyone run this on Mac via Parallels?',
    excerpt: 'Official requirements are Windows native.',
    author: 'mac_try',
    age: '6 days ago',
    commentsCount: 2,
    upvotes: 15,
    body: [
      'Tried anyway—loader errors and Steam proprietary anti-cheat never stabilized. Built a small Windows box instead. Compatibility page matches what I saw.',
    ],
    comments: [
      { author: 'portal_ace', age: '5 days ago', score: 6, body: 'Windows 10/11 only per product requirements.' },
      { author: 'linux_dual', age: '5 days ago', score: 3, body: 'Dual boot is the cheaper fix if you already have the license.' },
    ],
  },
  {
    slug: 'audio-vs-esp',
    category: 'Community',
    categoryTone: 'green',
    title: 'Relying on ESP instead of sound — bad habit?',
    excerpt: 'I turned footsteps up again and played better.',
    author: 'ear_training',
    age: '6 days ago',
    commentsCount: 3,
    upvotes: 38,
    body: [
      'Stopped wearing good headphones for a month, leaned on radar only. Deaths up. Back to proper audio, radar as backup—not replacement.',
    ],
    comments: [
      { author: 'audio_nerd', age: '5 days ago', score: 11, body: 'EQ profile for footsteps helped more than another ESP line.' },
      { author: 'vet_queue', age: '5 days ago', score: 5, body: 'Awareness tier shines when it adds to info you already use.' },
      { author: 'solo_trio', age: '5 days ago', score: 4, body: 'Comms > extra name ESP for our trio.' },
    ],
  },
  {
    slug: 'wifi-vs-ethernet',
    category: 'Community',
    categoryTone: 'green',
    title: 'Loader downloads fine on Wi‑Fi but feels laggy in matches',
    excerpt: 'Switched to ethernet for the gaming PC only.',
    author: 'wifi_life',
    age: '6 days ago',
    commentsCount: 2,
    upvotes: 22,
    body: [
      'Portal downloads were slow but okay. In-session micro-stutter on wireless. Cable to the router fixed latency jitter—not magic, just stable ping.',
    ],
    comments: [
      { author: 'mesh_hater', age: '5 days ago', score: 6, body: 'Mesh extenders added lag for me too.' },
      { author: 'buyer_echo', age: '5 days ago', score: 3, body: 'Mention connection type in tickets if status is green but play feels off.' },
    ],
  },
  {
    slug: 'mission-loot-filters',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Pickup ESP filters — what stays on in busy casual?',
    excerpt: 'Every soul icon on screen. Could not shoot.',
    author: 'mission_legend',
    age: '7 days ago',
    commentsCount: 2,
    upvotes: 19,
    body: [
      'Turned on all objective markers in a packed casual match. HUD melted.',
      'Muted far coins, kept ability telegraphs and lane pickups I actually contest. Radar still showed heroes without fireworks.',
      'Pickup ESP blog has filter ideas if you want a starting point.',
    ],
    comments: [
      { author: 'minimal_esp', age: '6 days ago', score: 5, body: 'Saved mine as “event week” because Rob Run loves chaos weeks.' },
      { author: 'status_watcher', age: '6 days ago', score: 4, body: 'ESP explained post has sane filter screenshots.' },
    ],
  },
  {
    slug: 'duo-comms-overlay',
    category: 'Community',
    categoryTone: 'green',
    title: 'Do callouts match your radar colors?',
    excerpt: 'He said north red. My key said north blue.',
    author: 'duo_calls',
    age: '7 days ago',
    commentsCount: 2,
    upvotes: 27,
    body: [
      'Voice comms fried us because radar colors did not match mouth words.',
      'We pinned a ugly legend in Support. Problem gone.',
    ],
    comments: [
      { author: 'igl_main', age: '6 days ago', score: 8, body: 'IGL writes callouts on paper once per season.' },
      { author: 'random_solo', age: '6 days ago', score: 3, body: 'Solo players can ignore this drama.' },
    ],
  },
  {
    slug: 'patch-day-status',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'Patch day — loader status flipped three times',
    excerpt: 'Wait for a stable green note, not the first green.',
    author: 'patch_veteran',
    age: '8 days ago',
    commentsCount: 2,
    upvotes: 44,
    flair: 'Patch',
    body: [
      'Banner went green, then yellow, then green again within an hour. Staff posted a “stable build” message after—learned to wait for that second note.',
    ],
    comments: [
      { author: 'preset_guy', age: '7 days ago', score: 12, body: 'Pin #status during patch weekends.' },
      { author: 'loot_rush', age: '7 days ago', score: 6, body: 'I lost LP rushing the first green status dot without reading the build note.' },
    ],
  },
  {
    slug: 'thermal-map-colors',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'ESP colors when ranked chase segments get messy',
    excerpt: 'Fat boxes vanished into ability VFX.',
    author: 'thermal_maps',
    age: '8 days ago',
    commentsCount: 2,
    upvotes: 21,
    body: [
      'Thick outlines disappeared in bloom and particle spam.',
      'Thin outline plus distance text near crosshair. Still see targets without painting the map.',
    ],
    comments: [
      { author: 'cave_rat', age: '7 days ago', score: 5, body: 'Same fix on night maps when fights glow.' },
      { author: 'support_ping', age: '7 days ago', score: 3, body: 'Per-map presets if you rotate a lot.' },
    ],
  },
  {
    slug: 'shared-family-pc',
    category: 'General',
    categoryTone: 'purple',
    title: 'Family PC — separate Windows user for playing?',
    excerpt: 'Second account keeps profiles isolated.',
    author: 'family_gamer',
    age: '9 days ago',
    commentsCount: 2,
    upvotes: 17,
    body: [
      'Kid uses same tower for homework. Made a Windows user just for gaming, portal login only there. Fewer random shutdowns mid-download.',
    ],
    comments: [
      { author: 'lane_mod', age: '8 days ago', score: 6, body: 'Do not share portal email across people.' },
      { author: 'dad_raid', age: '8 days ago', score: 4, body: 'Password manager entry for order email helps.' },
    ],
  },
  {
    slug: 'chargeback-warning',
    category: 'General',
    categoryTone: 'purple',
    title: 'Chargeback locked portal — how to fix?',
    excerpt: 'Ticket with payment proof beats disputing with bank.',
    author: 'bank_dispute',
    age: '9 days ago',
    commentsCount: 2,
    upvotes: 31,
    flair: 'Billing',
    body: [
      'Disputed with card issuer before emailing support. Portal locked until support verified the sale manually. Took a week and patience.',
    ],
    comments: [
      { author: 'patch_mod', age: '8 days ago', score: 14, body: 'Always ticket first for billing issues.' },
      { author: 'patient_buyer', age: '8 days ago', score: 5, body: 'Learned the hard way.' },
    ],
  },
  {
    slug: 'robrun-minimal-overlay',
    category: 'Community',
    categoryTone: 'green',
    title: 'Short casual sessions — radar off, audio up?',
    excerpt: 'Twenty-minute queue before bed. Lighter HUD.',
    author: 'quickplay_main',
    age: '10 days ago',
    commentsCount: 2,
    upvotes: 18,
    body: [
      'Full radar on quick ranked nights meant I ignored footsteps. Bad trade.',
      'Minimal preset: player ESP only, no weapon spam. Ears back online.',
    ],
    comments: [
      { author: 'rr_stack', age: '9 days ago', score: 4, body: 'Our four-stack still runs fat radar in ranked. De gustibus.' },
      { author: 'mod_riley', age: '9 days ago', score: 3, body: 'Named presets beat flipping fifteen checkboxes half asleep.' },
    ],
  },
  {
    slug: 'second-monitor-map',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Wiki map on second monitor — legal enough?',
    excerpt: 'Community maps alongside overlay are fine; trust your comfort level.',
    author: 'map_notes',
    age: '10 days ago',
    commentsCount: 2,
    upvotes: 25,
    body: [
      'Browser map on iPad beside monitor. Overlay on game screen only. No conflict, just personal workflow.',
    ],
    comments: [
      { author: 'old_school', age: '9 days ago', score: 6, body: 'Paper map era nostalgia.' },
      { author: 'portal_ace', age: '9 days ago', score: 3, body: 'Workflow tips are personal—focus on what you can read mid-fight.' },
    ],
  },
  {
    slug: 'vpn-portal-login',
    category: 'General',
    categoryTone: 'purple',
    title: 'VPN on when opening the portal?',
    excerpt: 'Some buyers toggle VPN off for downloads.',
    author: 'vpn_user',
    age: '11 days ago',
    commentsCount: 3,
    upvotes: 20,
    body: [
      'Corporate VPN blocked portal CDN. Paused VPN for download, re-enabled after. Home users say split tunneling works too.',
    ],
    comments: [
      { author: 'corp_laptop', age: '10 days ago', score: 7, body: 'IT whitelist might be needed on work machines.' },
      { author: 'vet_queue', age: '10 days ago', score: 5, body: 'Paste VPN provider in ticket if downloads fail intermittently.' },
      { author: 'no_vpn', age: '10 days ago', score: 2, body: 'Never needed VPN here.' },
    ],
  },
  {
    slug: 'objective-radar-timing',
    category: 'Community',
    categoryTone: 'green',
    title: 'Timing spawn wave rotations with radar distance ticks',
    excerpt: 'Countdown plus player dots reduced third-party surprises.',
    author: 'upload_timer',
    age: '11 days ago',
    commentsCount: 2,
    upvotes: 23,
    body: [
      'Watch dots inside 150m when the next wave spawns. If empty for twenty seconds, I push. Saved me from sliding into a third party at the edge.',
    ],
    comments: [
      { author: 'late_spawn', age: '10 days ago', score: 6, body: 'Still check corners—dots are not wall hacks.' },
      { author: 'buyer_echo', age: '10 days ago', score: 3, body: 'Pair awareness tools with normal rotation habits.' },
    ],
  },
];

/** Buyer Q&A — pinned topics (deduped from other thread arrays by slug). */
const buyerPriorityThreads: ForumPost[] = [
  {
    slug: 'cloud-dma-question',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Cloud DMA — anyone running without a physical DMA card?',
    excerpt: 'Thought checkout shipped ESP on its own. Learning what Cloud DMA actually covers.',
    author: 'hardware_curious',
    age: '2 hours ago',
    commentsCount: 0,
    upvotes: 44,
    flair: 'Cloud DMA',
    body: [
      'I grabbed Cloud DMA thinking it was a software-only radar pack. Turns out the product page is about provisioning a DMA setup — card, firmware notes, second-PC workflow.',
      'You still need Lite or Pro if you want our external loader on the gaming PC. I run Pro for ESP and keep DMA as a separate hardware lane. Not everyone needs both.',
    ],
    comments: [
      {
        author: 'status_watcher',
        age: '1 hour ago',
        score: 12,
        body: 'No physical card = you are not on the DMA path. Read the Cloud DMA page limits block before you expect combat modules from that SKU.',
      },
      {
        author: 'build_planner',
        age: '45 min. ago',
        score: 6,
        body: 'Screenshot the checkout title before you pay. Web radar scams love vague “DMA” wording.',
      },
    ],
  },
  {
    slug: 'vac-errors-vs-ugc-hwid-help',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'UGC appeal — what screenshots actually helped?',
    excerpt: 'Support asked for proof. Which captures moved appeals forward vs wasted time?',
    author: 'appeal_newbie',
    age: '3 hours ago',
    commentsCount: 0,
    upvotes: 38,
    flair: 'UGC',
    body: [
      'I attached random gameplay clips. Support wanted clean stills: the exact ban dialog, account email on the same screen, and purchase receipt from the portal.',
      'Timestamped Windows version + ROB RUN build string in one image beat ten minutes of “look I am innocent” video.',
    ],
    comments: [
      {
        author: 'ugc_timeline_fan',
        age: '2 hours ago',
        score: 9,
        body: 'Redact card numbers. Full order email + error text is enough.',
      },
      {
        author: 'patch_mod',
        age: '2 hours ago',
        score: 5,
        body: 'Init errors ≠ UGC. Security-error blog decision tree saved me from buying the wrong utility.',
      },
    ],
  },
  {
    slug: 'duo-lite-pro-split',
    category: 'General',
    categoryTone: 'purple',
    title: 'Can one license cover my desktop and a laptop?',
    excerpt: 'Travel with a laptop, main rig at home. One sub or two checkouts?',
    author: 'travel_buyer',
    age: '4 hours ago',
    commentsCount: 0,
    upvotes: 52,
    body: [
      'Same portal login worked on both machines once I exported presets from the tower and imported on the laptop.',
      'Support said use one account, not shared passwords with friends. HWID locks can trip if you hop between PCs every hour — I wait until I am settled on one box for the night.',
    ],
    comments: [
      {
        author: 'patient_buyer',
        age: '3 hours ago',
        score: 11,
        body: 'Ticket with both PC names if login acts weird. Faster than guessing.',
      },
      {
        author: 'buyer_echo',
        age: '3 hours ago',
        score: 7,
        body: 'Never share portal login. License is yours, not the whole Discord.',
      },
    ],
  },
  {
    slug: 'free-roam-smoke-test-online',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'After Online returns, do you smoke-test Free Roam first?',
    excerpt: 'Status flips green and my duo wants ranked instantly. I am still nervous.',
    author: 'careful_queue',
    age: '5 hours ago',
    commentsCount: 0,
    upvotes: 31,
    flair: 'Patch',
    body: [
      'When servers come back after maintenance I join a quiet Free Roam lobby first — toggle ESP, check radar scale, make sure overlays attach cleanly.',
      'Takes five minutes. Caught a stale loader twice because boxes never drew, even though the banner looked fine.',
    ],
    comments: [
      {
        author: 'patch_veteran',
        age: '4 hours ago',
        score: 10,
        body: 'Free Roam or a private test server beats learning in a full public queue.',
      },
      {
        author: 'WildMain',
        age: '4 hours ago',
        score: 6,
        body: 'Export presets while you wait on status. Patch nights are boring anyway.',
      },
    ],
  },
  {
    slug: 'robrun-update-tool-compatibility',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'Banner says Updating — do I keep launching or sit out?',
    excerpt: 'Yellow status mid-session. Close Rob Run or ride it out?',
    author: 'NightRaid',
    age: '6 hours ago',
    commentsCount: 0,
    upvotes: 67,
    body: [
      'If the site banner says Updating I close the loader and finish the match vanilla. Patched loaders that are not posted yet waste support time.',
      'Last season I forced a queue on yellow and spent the night reinstalling. Not again.',
    ],
    comments: [
      {
        author: 'patch_veteran',
        age: '5 hours ago',
        score: 14,
        body: 'Wait for the stable note, not the first flicker of green.',
      },
      {
        author: 'status_watcher',
        age: '5 hours ago',
        score: 8,
        body: '/status/ with build hash beats Discord rumors.',
      },
    ],
  },
  {
    slug: 'utility-checkout-surprise',
    category: 'Community',
    categoryTone: 'green',
    title: 'Skin Changer — friends still see default skins, right?',
    excerpt: 'Mirror looks sick on my screen. Squad says I am still default in-game.',
    author: 'dress_up',
    age: '7 hours ago',
    commentsCount: 0,
    upvotes: 29,
    flair: 'Skin Changer',
    body: [
      'Skin Changer is client-side preview for you and recordings. Other players still see your real inventory on the server.',
      'Great for thumbnails and stream b-roll. Bad if you expected the whole lobby to notice.',
    ],
    comments: [
      {
        author: 'skin_flex',
        age: '6 hours ago',
        score: 8,
        body: 'Product page says mirror only. Read the limits once.',
      },
      {
        author: 'stream_clip',
        age: '6 hours ago',
        score: 4,
        body: 'Pair with stream-proof testing so VODs match what you see live.',
      },
    ],
  },
  {
    slug: 'portal-incognito-trick',
    category: 'General',
    categoryTone: 'purple',
    title: 'Does anyone run a VPN alongside the loader?',
    excerpt: 'Portal download fails until I pause VPN. Game PC always on WireGuard.',
    author: 'vpn_user',
    age: '8 hours ago',
    commentsCount: 0,
    upvotes: 36,
    body: [
      'Home VPN split-tunnel works if the portal CDN is excluded. Corporate VPN blocked downloads entirely until I disconnected for five minutes.',
      'Loader injection on my setup runs fine with VPN on after files are local. Your mileage depends on provider — paste provider name in support if it flakes.',
    ],
    comments: [
      {
        author: 'corp_laptop',
        age: '7 hours ago',
        score: 9,
        body: 'IT whitelist beats fighting full-tunnel every patch day.',
      },
      {
        author: 'no_vpn',
        age: '7 hours ago',
        score: 3,
        body: 'Never ran VPN here. Fresh ISP, no issues.',
      },
    ],
  },
  {
    slug: 'esp-vs-radar',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'ESP vs the Rob Run map: what is the actual difference?',
    excerpt: 'Wiki map on iPad, ESP on monitor — feels like double info. What is each for?',
    author: 'map_notes',
    age: '9 hours ago',
    commentsCount: 0,
    upvotes: 58,
    flair: 'ESP',
    body: [
      'The in-game map shows static layout and your teammates. ESP draws live player positions, distances, and optional coin or roulette markers on top of your actual view.',
      'Community maps help learn routes. Overlays help mid-fight reads. I keep the wiki on a second screen and ESP tuned short-range on the game monitor.',
    ],
    comments: [
      {
        author: 'box_check',
        age: '8 hours ago',
        score: 13,
        body: 'Radar is a minimap-style dot layer. Map is geography. Both together only if you can process it.',
      },
      {
        author: 'quiet_solo',
        age: '8 hours ago',
        score: 7,
        body: 'Turn off half the markers first week. Flight deck HUD is real.',
      },
    ],
  },
  {
    slug: 'aimbot-crew-friendly-fire',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Will the aimbot lock onto my own crew members?',
    excerpt: 'Pro script snapped toward a friend during a heal beam. Panicked and toggled off.',
    author: 'stack_irl',
    age: '10 hours ago',
    commentsCount: 0,
    upvotes: 41,
    flair: 'Pro',
    body: [
      'Team filters and FOV circles exist so you are not tracking allies in voice stacks. I widened smoothing and tightened FOV after one embarrassing casual match.',
      'Read the script guide section on target priority. Friendly tags should win over random body in bubble.',
    ],
    comments: [
      {
        author: 'lite_to_pro',
        age: '9 hours ago',
        score: 10,
        body: 'Test in Free Roam with a friend before ranked. Less ego, more sliders.',
      },
      {
        author: 'patient_buyer',
        age: '9 hours ago',
        score: 6,
        body: 'If it snaps like a clip, it is too hot. Neighbors report that stuff.',
      },
    ],
  },
  {
    slug: 'esp-unloads-mid-match',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'What should I do when the ESP unloads in the middle of a match?',
    excerpt: 'Boxes vanished round three. Loader still said running.',
    author: 'mid_match_panic',
    age: '11 hours ago',
    commentsCount: 0,
    upvotes: 33,
    body: [
      'I finish the round without reopening menus in combat, then alt-tab once safe, restart loader, and reattach before the next queue.',
      'Usually stale build or overlay hook lost focus after Alt-Tab to Discord. Status yellow that day meant I should have updated first.',
    ],
    comments: [
      {
        author: 'support_ping',
        age: '10 hours ago',
        score: 8,
        body: 'Note Windows build + loader hash in ticket. Faster than “it broke”.',
      },
      {
        author: 'long_raid',
        age: '10 hours ago',
        score: 5,
        body: 'Hour-three restart habit from MMO days still applies.',
      },
    ],
  },
  {
    slug: 'streamproof-obs-discord',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Does StreamProof hide the menu from OBS and Discord?',
    excerpt: 'Stream-proof on but friends saw boxes in Discord screen share.',
    author: 'stream_jenna',
    age: '12 hours ago',
    commentsCount: 0,
    upvotes: 48,
    flair: 'Streaming',
    body: [
      'Stream-proof targets capture paths — OBS Game Capture, some recorders — not every share method. Discord share can still pick up the game framebuffer depending on mode.',
      'I record-to-file, watch the VOD, and run the OBS checklist blog before going live. Menu overlay and ESP use the same toggle family in portal.',
    ],
    comments: [
      {
        author: 'obs_tinker',
        age: '11 hours ago',
        score: 11,
        body: 'Retest after Windows updates. February patch broke my clean VOD once.',
      },
      {
        author: 'clip_safe',
        age: '11 hours ago',
        score: 6,
        body: 'Never trust preview pane only. File or it did not happen.',
      },
    ],
  },
  {
    slug: 'robrun-patch-new-loader',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'Rob Run updated again today. Do I need a new loader every time?',
    excerpt: 'Steam patch notes daily. Not sure when portal zip actually matters.',
    author: 'patch_veteran',
    age: '13 hours ago',
    commentsCount: 0,
    upvotes: 55,
    flair: 'Patch',
    body: [
      'Small balance patches sometimes need no download. Anti-cheat or networking rows on the changelog mean wait for our status note and grab the matching zip.',
      'I Ctrl+F “anti-cheat” in ROB RUN notes, then open /status/. Green with today’s build = same loader. Yellow = sit out.',
    ],
    comments: [
      {
        author: 'robrun-update-tool-compatibility',
        age: '12 hours ago',
        score: 9,
        body: 'Export presets before you replace the folder. Learned that twice.',
      },
      {
        author: 'status_watcher',
        age: '12 hours ago',
        score: 7,
        body: 'Discord “works for me” ≠ your hash matches.',
      },
    ],
  },
  {
    slug: 'esp-flicker-stutter-debug',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'The ESP flickers or the game stutters with overlays running. How do I narrow down the cause?',
    excerpt: 'Not sure if GPU, loader, or in-game settings. Where do you start?',
    author: 'FPSHunter',
    age: '14 hours ago',
    commentsCount: 0,
    upvotes: 42,
    body: [
      'Turn one module off per night — player boxes, then radar, then extras. If stutter stops, you found the heavy row.',
      'Discord hardware acceleration off, fullscreen borderless vs exclusive, and a clean GPU driver install fixed half my flicker. Overlay debug logging off in portal helped the rest.',
    ],
    comments: [
      {
        author: 'PixelPlays',
        age: '13 hours ago',
        score: 10,
        body: 'MSI Afterburner overlay plus our overlay = pain. Pick one.',
      },
      {
        author: 'vram_watch',
        age: '13 hours ago',
        score: 6,
        body: 'Thermal throttle feels like “ESP broken” when FPS dips. Check temps.',
      },
    ],
  },
];

const buyerPrioritySlugs = new Set(buyerPriorityThreads.map((post) => post.slug));

const forumPostsSource: ForumPost[] = [
  ...buyerPriorityThreads.map(attachReplyCount),
  ...playerDiscussionThreads.filter((post) => !buyerPrioritySlugs.has(post.slug)),
  ...communityThreads.filter((post) => !buyerPrioritySlugs.has(post.slug)),
  ...extraForumPageThreads.filter((post) => !buyerPrioritySlugs.has(post.slug)),
  ...(forumBlogGuidePosts as ForumPost[]).filter((post) => !buyerPrioritySlugs.has(post.slug)),
];

export const forumPosts: ForumPost[] = forumPostsSource.map(attachReplyCount);

export function getForumPost(slug: string): ForumPost | undefined {
  return forumPosts.find((post) => post.slug === slug);
}
