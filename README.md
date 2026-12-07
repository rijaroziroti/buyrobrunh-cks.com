# buyrobrunhacks.com (Rob Run)

Astro static site for **Rob Run on Windows PC**: Lite/Pro hack storefront, 24 blog pillars, forum (noindex threads), SEO tooling, and Cloudflare Worker deploy.

## Quick start

```bash
npm ci
npm run build:lean
npm run preview
```

## Submission (≤100 MB upload)

Exclude `node_modules/`, `dist/`, and `.git/`. Verify:

```bash
npm run submission:size
npm run seo:full
```

See [docs/SUBMISSION.md](docs/SUBMISSION.md).

## SEO & deploy

- `npm run seo:meta` — titles/descriptions
- `npm run seo:audit` — canonicals, links, schema prices
- `npm run deploy` — Wrangler Worker + static assets

Production verification env: copy `config/seo.local.env.example` → `config/seo.local.env` (`npm run seo:init-env`).