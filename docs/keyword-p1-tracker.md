# P1 keyword gaps — validation tracker (global English)

ROB RUN PC primary intent (proprietary anti-cheat + proprietary anti-cheat). “Rob Run hacks” on-site means **ROB RUN (2025)**, not Roblox’s other PC shooters / proprietary anti-cheat titles.

Use after `buyrobrunhacks.com` is live in Google Search Console and Bing Webmaster.

## P1 terms (on-site targets)

| Keyword / phrase | Target URL | SEO updated | GSC impressions (week 4) | Notes |
|------------------|------------|-------------|--------------------------|-------|
| Steam cheats | `/products/robrun-hacks/lite/` | yes | | ROB RUNx community servers |
| robrun ranked esp | `/blog/robrun-esp-explained/` | yes | | Competitive / ranked angle |
| proprietary anti-cheat robrun cheats | `/status/` | yes | | Honest PB status, not “undetected forever” |
| vac robrun | `/faq/` | yes | | Steam proprietary anti-cheat scope |
| steam robrun cheats | `/` | yes | | Brand + home FAQ |
| robrun 2d radar | `/products/robrun-hacks/lite/` | yes | | Lite tier |
| robrun triggerbot settings | `/blog/script/` | yes | | Pro module |
| robrun dma vs external | `/products/robrun-hacks/cloud-dma/` | yes | | Separate checkout |
| cheap robrun cheats | `/products/robrun-hacks/` | yes | | Honest pricing copy |

## Directional demand (not volume data)

Validate volume in Semrush/Ahrefs (US + UK + CA, English). This repo does not store paid volume numbers.

## How to validate volume (manual)

1. Semrush or Ahrefs: export volume + KD for P1 table + `docs/keyword-matrix.csv`.
2. GSC: Performance → Queries — filter `/products/`, `/blog/`, `/status/`.
3. Low CTR + impressions → tweak title/description in `pageSeo*.ts` (≤60 / ≤150 chars).
4. `npm run seo:inventory` → `docs/seo-inventory.csv`.

## P2 (next pass)

- aimbot vs esp vs wallhack (`/faq/`)
- robrun wallhack chams (comparison-only if not a shipped module)
- robrun cheats / robrun steam pc cheats

## P3 (avoid as primary)

- undetected forever / ban-proof guarantees
- eac bypass robrun (wrong AC for classic ROB RUN)
- kd boost / guaranteed rank

## Machine-readable lists

- [`scripts/keyword-p1-gaps.json`](../scripts/keyword-p1-gaps.json)
- [`docs/keyword-matrix.csv`](keyword-matrix.csv) — `node scripts/export-keyword-matrix.mjs`