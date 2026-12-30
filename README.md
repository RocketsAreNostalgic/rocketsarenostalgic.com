# Rockets Are Nostalgic Website

**Overview** · Rockets Are Nostalgic

---

Static Astro 7 source for [rocketsarenostalgic.com](https://rocketsarenostalgic.com) — the public
studio home, product catalogue, security/support reference, and release feed for Rockets Are
Nostalgic.

## Stack

- **Framework:** Astro 7 (static output) + `@astrojs/sitemap` + `@astrojs/rss`
- **Language:** TypeScript (strict Astro config)
- **Typography:** Self-hosted `Public Sans` (`@fontsource/public-sans`, SIL OFL 1.1)
- **Design tokens:** `RAN-DS · 1.0` (`src/styles/ran-tokens.css`)
- **Quality gates:** Prettier, ESLint (`eslint-plugin-astro` + `jsx-a11y`), Stylelint,
  `astro check`, `tsc --noEmit`, production build, and automated output hygiene tests

## Requirements

- Node `24.21.0` (see `.node-version`)
- `pnpm@11.7.0` (pinned by `packageManager`)

## Commands

```sh
pnpm install --frozen-lockfile
pnpm dev        # Start local dev server
pnpm build      # Build static site into dist/
pnpm preview    # Preview built output locally
pnpm check      # Run full formatting, lint, typecheck, build, and hygiene suite
```

## Architecture

- `src/pages/` — Studio landing page (`/`), security (`/security/`), support (`/support/`),
  about (`/about/`), and RSS 2.0 release feed (`/releases.xml`).
- `src/styles/` — Canonical `RAN-DS · 1.0` CSS tokens (`ran-tokens.css`) and site base layout
  (`base.css`).
- `src/data/` — Typed product catalogue and studio metadata (`catalogue.ts`).
- `public/_headers` — Strict Cloudflare Pages security headers and CSP.
- `tests/` — Automated hygiene checks verifying built routes, accessibility landmarks, zero
  third-party script/font leaks, and zero local-machine path leaks.
- **Wave 1 reserved routes:** `/docs/booster/` and `/docs/plugins/<slug>/` are reserved for
  single-authority product documentation ingestion in Wave 1. In Wave 0, product links point
  directly to each repository and its GitHub README.

## License

Website source code is licensed under the [MIT License](LICENSE). Rockets Are Nostalgic brand
marks, logos, and product names remain the property of Rockets Are Nostalgic.
