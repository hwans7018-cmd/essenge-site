# ESSENGE PROFESSIONAL — official brand site

Static site for `(주)에센지프로페셔널 / ESSENGE PROFESSIONAL CO., LTD.`, hosted on GitHub Pages.

- One page, 10 languages (EN · KR · 简体 · 繁體 · 日本語 · TH · VI · MS · ES · PT), switched in the browser and remembered in `localStorage`.
- No external CDN or web font: local CSS/JS and local images only.
- `assets/` holds optimised web images derived from the brand's own product photography.

Planned domain: `www.essenge.net` (no `CNAME` file until the domain is registered).

## Structure

| File | Purpose |
| --- | --- |
| `index.html` | Page markup; text elements carry `data-i18n` keys |
| `styles.css` | All styling (responsive, reduced-motion aware) |
| `i18n.js`, `i18n-2.js`, `i18n-3.js` | Translation dictionaries, merged into `window.I18N` |
| `app.js` | Language switcher, welcome modal, channel hub data, reveal animation |
| `assets/` | Logo, product cut-outs, ingredient tiles, before/after photos, favicon, OG image |

## Adding a channel

Append an entry to the `CHANNELS` array in `app.js` with `name`, `ico`, `roleKey`, `descKey`
and `url` (`null` renders a card without a link), then add `descKey` to every language in the
`i18n` files.

## Language behaviour

- The language picked by a visitor is stored in `localStorage` (`essenge.lang`).
- On a first visit (nothing stored) the welcome selector opens automatically.
- `?welcome=1` re-opens the selector at any time, e.g. `<site>/?welcome=1`.
- Local CSS/JS URLs carry a `?v=` stamp — bump it in `index.html` when a file changes, so that
  returning visitors are not served a cached copy.

## Flags

Flags in `assets/flags/` are small PNGs (flagcdn, w80) kept locally: Windows has no flag
emoji, so emoji would show as "US / KR" letters.

## Deploy

Push to `main`; GitHub Pages serves the repository root.
