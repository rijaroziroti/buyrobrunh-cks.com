/** Extra h2 sections for robrun-features-esp-loot-aimbot (~2700 words). */

export const FEATURES_MODULE_DEPTH = [
  {
    h2: 'Player ESP rows in chase order',
    paragraphs: [
      'Enable boxes and distance before skeletons. Rob Run desert chases punish thick bones on mid GPUs, and you still learn spacing from corner brackets.',
      'Role colors should differ between police blues, robber crew, and muted civilians. Swap presets when you change sides instead of re-tuning mid round.',
      'Snaplines belong on the shortest practical length. A line from feet to target reads calmer than a laser from screen center that screams spectator clips.',
    ],
  },
  {
    h2: 'Loot ESP and heist tempo',
    paragraphs: [
      'Weapon class filters keep vault stairs readable. Show rifles and armor first, then add ammo icons once you memorize kit locations.',
      'Ground loot distance should stay shorter than player ESP during bank interiors. Icons stacked three high hide foot audio you still need for cop pushes.',
      'Loot ESP does not spawn items server side. It only tags what already dropped, so sprinting to a marker on an empty floor means someone grabbed it first.',
    ],
  },
  {
    h2: 'Vehicle ESP for intercepts',
    paragraphs: [
      'Owner tags separate stolen getaway cars from ambient traffic. Pair with speed readouts on highway playlists where merge timing wins pursuits.',
      'Empty car markers help robbers, but cops use them to predict swap routes. Lower vehicle distance in city lots so labels do not wallpaper the block.',
      'Motorcycle chases need tighter caps than trucks. A speed number that jumps forty in a second is useful; a row of identical sedans is noise.',
    ],
  },
  {
    h2: 'Camera ESP on vault nights',
    paragraphs: [
      'Idle, broken, and alarm states map to portal color pairs. Broken markers reward silent routes; alarm text should stay loud even when civilians are muted.',
      'Filter alarm cameras during loud roulette side trips so HUD clutter does not hide siren direction. Re-enable filters before serious vault attempts.',
      'Camera ESP reads world state, it does not disable security. Broken still means the room is hot if cops rotate early.',
    ],
  },
  {
    h2: 'Banks markers and roulette HUD',
    paragraphs: [
      'Bank markers orient cash routes and interior doors. They are navigation aids, not instant payouts or rigged ATMs.',
      'Roulette phase HUD shows timers and recent results where your hash lists them. Treat betting helpers as optional rows with tooltips, not guaranteed wins.',
      'Casino floors split attention. Mute combat tabs while betting if you cannot multitask, then restore chase presets before re-entering pursuit.',
    ],
  },
  {
    h2: 'Radar pairing and spawn timers',
    paragraphs: [
      'Radar zoom should match playlist scale: wide on desert highways, tight in bank corridors. Pair with spawn timers when matchmaking queues turn busy.',
      'Objective timers text upcoming waves on some builds. Rotate when wave labels tick instead of staring at player boxes alone.',
      'If timer text overlaps player labels, lower snapline opacity or shrink player distance before you blame performance on radar itself.',
    ],
  },
  {
    h2: 'Soft aim and trigger discipline',
    paragraphs: [
      'Soft aim lives on Pro with FOV and smoothing sliders. Conservative FOV sells longer than widescreen rage that randoms report after one clip.',
      'Trigger tools respect role filters. Pair with team checks so friends leaning out of getaway cars do not eat accidental shots.',
      'Combat rows smooth input; they do not rewrite in-game fire rate on tap weapons. Expect cleaner follow-through, not infinite server ammo.',
    ],
  },
  {
    h2: 'Weapon tab quick reference',
    paragraphs: [
      'No recoil pulls view toward your aim point between shots. Tune on a Free Roam wall until spray stays in one lane, then back off one notch if crosshair feels glued.',
      'No spread tightens shotgun and burst cones. Pistols still honor tap fire; you are reducing jitter, not inventing new fire modes.',
      'Full-auto helpers only matter on guns that already support sustained fire. Export per-weapon JSON after tests so patch week is not guesswork.',
    ],
  },
  {
    h2: 'Stream-proof and creator paths',
    paragraphs: [
      'Stream-proof hides many capture paths, not every Discord screen share mode. Record a local VOD and scrub frames after toggling portal rows.',
      'Menu overlay and world ESP sometimes use different checkboxes. Test both before you promise chat a clean broadcast.',
      'Creators still carry report risk if gameplay looks inhuman. Stream-proof solves leakage, not snap behavior.',
    ],
  },
  {
    h2: 'Target filters across sides',
    paragraphs: [
      'Police nights highlight robber crew and mute civilian props. Robber nights invert priorities when uniform stacks arrive.',
      'NPC event spam is a filter problem during holidays. Hide ambient walkers before you drop player distance to zero.',
      'Filters should match between ESP and aim rows. Soft aim locking police because ESP colors were wrong is a preset bug, not a module mystery.',
    ],
  },
  {
    h2: 'Lite versus Pro decision matrix',
    paragraphs: [
      'Lite covers awareness: player ESP, loot, vehicles, cameras, markers, radar, stream-proof, and timers on listed hashes. You can disable every combat idea and still win time on heists.',
      'Pro adds soft aim, trigger tools, and weapon tab rows on top of Lite. Buy Pro only when you accept combat report risk above awareness.',
      'Utilities bill separately: HWID, UGC, Skin Changer, Cloud DMA. None of them upgrade Lite to Pro through a hidden checkbox.',
    ],
  },
  {
    h2: 'JSON export workflow',
    paragraphs: [
      'Name exports with date and playlist: casual_desert_2026-12-01 beats preset_final_copy(2).json when status flips yellow.',
      'One slider change per night. If three things move at once, you cannot tell which fix stopped ESP flicker.',
      'Share Discord presets as starting points. Verify hash on status before you load a friend file on patch day.',
    ],
  },
  {
    h2: 'Patch day module routine',
    paragraphs: [
      'Read status, verify Rob Run files, download portal zip when hash matches, inject once in Free Roam, test one module family, then join low-pop.',
      'Rob Run updates mid-session deserve desktop exit, verify, relaunch, single reinject. Spam inject on loading screens crashes clients.',
      'Yellow status means pause public queue even if yesterday felt fine. Green means test Free Roam, not instant max strength for clips.',
    ],
  },
  {
    h2: 'Support tickets that move',
    paragraphs: [
      'Paste full error string, portal build hash, and display mode into one ticket. Missing any piece slows answers across time zones.',
      'Screenshot footer hash after inject, not just menu title text. Labels rename between patches while function rows stay stable.',
      'Chargebacks freeze portal access. Fix billing through official email threads before you buy utilities on a second card.',
    ],
  },
  {
    h2: 'Search terms to portal rows',
    paragraphs: [
      'Aimbot searches map to soft aim and trigger on Pro. Wallhack language maps to player ESP plus optional spawn timers on listed builds.',
      'Money glitch queries belong on loot and HUD awareness, not wallet editors. Roulette cheat threads should land on markers, phase HUD, and optional betting helpers.',
      'HWID and security errors route to utility SKUs after verify files and reboot. ESP-only versus full modules is a Lite versus Pro table on the product hub.',
    ],
  },
  {
    h2: 'Duo and voice habits',
    paragraphs: [
      'Agree which player runs wider ESP distance before queue. Double callouts on the same cop read robotic in team voice.',
      'Modules show numbers; comms choose roulette pushes versus side exits. Overlays do not replace rotate timing on bank escapes.',
      'Friends can review your wall test clip for weapon tab before ranked-style caps. Human reactions beat silent laser beams.',
    ],
  },
  {
    h2: 'Performance hygiene',
    paragraphs: [
      'Skeletons cost more than boxes on older GPUs. Drop bones before you shrink player distance to help FPS.',
      'Loot icon storms tank frames in vault stairwells. Shorten loot distance before you disable player ESP entirely.',
      'Restart loader if hour three stutters. Sometimes hook order needs a clean session more than another slider tweak.',
    ],
  },
  {
    h2: 'Honest limits buyers forget',
    paragraphs: [
      'Nothing here edits server wallets or inventory for the room. Skin preview utilities stay client side; combat modules stay rule-breaking input helpers.',
      'Undetected labels track build tests, not account immunity. Reports stack when play looks inhuman even on green status nights.',
      'Casual meme lobbies forgive wide distance until voice chat complains. Ranked-style scrims on community servers still attract reports, so play human anyway.',
    ],
  },
];