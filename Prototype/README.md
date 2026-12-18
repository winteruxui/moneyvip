# MoneyVIP — Seller Interactive Prototype

Static HTML/CSS/JS prototype, no build step, no dependencies. Part of the redesign described in
[`docs/specs/2026-08-10-moneyvip-seller-redesign.md`](../docs/specs/2026-08-10-moneyvip-seller-redesign.md).

## Open it

Just open the file — no server required:

```
Prototype/index.html      → the app (hash-routed, mobile-first, resize the window to test breakpoints)
Prototype/flowmap.html    → index of all 56 pages / 14 modals, shows what's built vs. pending
```

Or start a local server if your browser blocks `file://` module-ish behavior (this prototype has no ES modules, so plain `file://` works fine):

```bash
npx serve Prototype
```

## Status

**P0 complete** — design tokens, 17 components, app shell, hash router, and `flowmap.html` are live.
Open `index.html#/styleguide` (or click through from `flowmap.html`) to see every component rendered.

Screens for P1–P7 (Auth, Home, Sell form, My Asset, Payment, Contracts, Profile) are being built next —
`flowmap.html` marks each destination green once it's registered.

## Structure

```
Prototype/
├── index.html              app shell + router mount
├── flowmap.html             screen index / progress tracker
├── DESIGN_SYSTEM.md          token + component quick reference for devs
├── assets/
│   ├── css/
│   │   ├── tokens.css        design tokens (source: Brand Book + Figma)
│   │   ├── base.css          reset, typography scale, layout primitives
│   │   ├── components.css    17 components + supporting patterns
│   │   └── responsive.css    3 breakpoints
│   ├── js/
│   │   ├── icons.js          inline SVG icon library
│   │   ├── i18n.js           TH/EN dictionary
│   │   ├── store.js          localStorage-backed mock state
│   │   ├── ui.js             modal/sheet/toast/format/validate helpers
│   │   ├── router.js         hash router + bottom nav renderer
│   │   └── screens/          one file per feature area, registers routes
│   ├── img/                  brand logo (from ../Logo/) + illustrations
│   └── font/                 self-hosted webfonts (once licensed)
└── data/mock.json            Thai sample data (added as screens need it)
```

## How routing works

Hash-based (`#/path`). Each screen file calls:

```js
ROUTER.register("/profile/banks", {
  render(root, params) { root.innerHTML = `...`; },
  nav: "profile",   // which bottom-nav tab highlights; null hides the nav bar entirely
  title: "บัญชีธนาคาร",
});
```

Any route not yet registered falls back to a "กำลังพัฒนา" (coming soon) screen automatically — the app never 404s blank. See `DESIGN_SYSTEM.md` §6 for the full checklist when adding a screen.

## Design ground rules (see spec + DESIGN_SYSTEM.md)

- One `.btn-primary` (gold) per screen, one `.card-summary` (forest L1 block) per screen.
- All copy in Thai first via `I18N.t()`; add English at the same time.
- No feature was cut in this redesign — only layout, hierarchy, and copy changed. If a page here is missing something the old design had, that's a bug, not an intentional simplification.
