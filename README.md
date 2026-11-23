# Nagi Seiji (凪青磁) website

Online shop for celadon porcelain. Static site built with Eleventy, published to GitHub Pages by GitHub Actions, with member accounts on Firebase. Japanese and English.

Full handover documentation: [HANDOFF.md](HANDOFF.md) (Japanese first, then Chinese, then English; same section numbers in all three).

## Stack

- **Eleventy 3** (Nunjucks templates) builds static HTML into `_site/`.
- **Plain browser JavaScript** (ES modules, no framework, no bundler) for the cart, search, gallery, language switch and member pages.
- **sharp** processes product photos at build time.
- **Firebase** (Authentication + Cloud Firestore), loaded from Google's CDN only on member pages.
- **GitHub Actions → GitHub Pages** on every push to `main`.

## Layout

```
content/            Shop content, edited by the shop
  images/<code>/    Product photos; folder name = product code
  products.csv      Product sheet (Excel-friendly; see HANDOFF.md 2.6)
  settings.csv      Shop-wide settings (defaults, contact details, home photo)
  journal/          Journal entries, Markdown (+ optional .en.md)
  pages/            About and policy pages, Markdown (+ optional .en.md)
src/                Templates and browser code
  _includes/        Layout, header, footer, shared partials
  assets/css/       Styles
  assets/js/        Browser modules; pages/ has one entry script per page
scripts/            Build steps (images, products, journal, pages, asset versions)
firestore.rules     Database security rules (published in the Firebase console)
tests/              Rule tests against the Firestore emulator
```

## Commands

```
npm install
npm run dev          # http://localhost:8080, rebuilds on change
npm run build        # build into _site/
npm run test:rules   # Firestore rule tests (needs Java)
npm run emulators    # local Auth + Firestore emulators
```

## How it fits together

- The build (`eleventy.config.js`, `eleventy.before`) processes photos into `.cache/img/`, then reads `products.csv` and `settings.csv` into `.cache/data/products.json`. Both are copied into the site. Sheet errors stop the build; the live site stays as it was.
- Product, works, cart and member pages are filled in by the browser from `products.json`. Everything else is complete HTML at build time.
- Photos are content-hashed WebP in several widths with recorded dimensions and an edge colour; frames show them whole (`object-fit: contain`) on that colour.
- All fixed text, in Japanese and English, is in `src/assets/js/i18n.js`, used by templates through `{% t "key" %}` and by browser code through `t()`. Both languages are in the page; CSS shows the selected one.
- The site can be served from a subfolder (`PATH_PREFIX`, set automatically by the deploy). Templates use root-relative links that the build prefixes; browser code derives the base from `src/assets/js/config.js`.
- Stylesheets and scripts carry content-hash version tags; an import map in the page head maps module imports to their versioned addresses (`scripts/asset-versions.js`).

## Conventions

- `@@PLACEHOLDER@@` in a nearby comment marks every piece of placeholder content or unfinished connection. Search for it to list what is still to be supplied.
- Member data shape is defined twice and must match: `PROFILE_FIELDS` / `toProfile` in `src/assets/js/members.js` and `isValidMember` in `firestore.rules`. Rule changes are covered by `tests/rules.test.mjs`.
- The `区分` value for a whole-set row (`セット`) appears in both `scripts/products.js` and `src/assets/js/data.js`.
- A product's code, its photo folder name and its page address (`product.html?id=<code>`) are the same string.
- The payment provider connects in one file: `src/assets/js/checkout.js`.
- Firebase project settings: `src/assets/js/firebase-config.js` (public by design; access is controlled by `firestore.rules`). `null` turns member pages off. A `projectId` starting with `demo-` uses the local emulators.
- Settings that live outside the code (GitHub Pages source, Firebase sign-in method, authorized domains, published rules) are listed in HANDOFF.md 8.5.
