# MoneyVIP Prototype — Design System Reference

Source of truth: [`docs/specs/2026-08-10-moneyvip-seller-redesign.md`](../docs/specs/2026-08-10-moneyvip-seller-redesign.md).
This file is the quick-reference for developers implementing screens — token names, component classes, and the hierarchy rules that govern every page.

---

## 1. Tokens

All tokens live in [`assets/css/tokens.css`](assets/css/tokens.css). Never hardcode a color, spacing, radius, or shadow value in a screen file — reference the CSS custom property.

### Color

| Token | Hex | Role |
|---|---|---|
| `--forest-900` | `#0D2A24` | Primary brand surface — header, hero, member card, L1 money blocks |
| `--forest-800` | `#0F2E28` | Hero gradient start |
| `--gold-400` | `#F1CD91` | Primary button flat color |
| `--gold-600` | `#BD9A5F` | Border / active underline / focus ring |
| `--gold-text` | `#FFDC9F` | Money figures on forest background |
| `--leaf-300` | `#C0DF88` | Brand light green — success accents (never white text on it) |
| `--bg-app` | `#F2EEE7` | App background |
| `--bg-raised` | `#FCFCFC` | Card background |
| `--ink-900` → `--ink-400` | — | Text scale, darkest to lightest |
| `--success` / `--pending` / `--danger` / `--info` | — | Status semantics — see §3 rule 6 |

Full palette + WCAG contrast table: spec §2.2.

### Typography

Font: **Helvetica Neue World** (Latin + fallback), **Noto Sans Thai** (Thai). One family for display and UI — no serif/sans split.

```css
--font-display: "Helvetica Neue World", "Helvetica Neue", "Noto Sans Thai", system-ui, sans-serif;
--font-ui:      "Helvetica Neue World", "Helvetica Neue", "Noto Sans Thai", system-ui, sans-serif;
```

Scale utility classes: `.type-display-lg/md/sm`, `.type-xl/lg/md/sm/xs`. Thai line-heights are ~15–20% taller than Latin — handled automatically via `html[lang="en"]` overrides in `base.css`. Money figures always get `.tabular` (`font-variant-numeric: tabular-nums`).

### Spacing / Radius / Shadow

- Spacing scale: `--sp-xxs` (2px) → `--sp-6xl` (56px) — use utility classes `.gap-*` or the scale directly.
- Radius: `--r-md` (8, inputs) · `--r-xl` (12, buttons) · `--r-2xl` (16, cards) · `--r-3xl` (20, hero/modal/nav) · `--r-full`.
- Shadow: `--shadow-md/lg/xl` — three-layer shadows lifted directly from Figma tokens.

---

## 2. Components

17 core components live in [`assets/css/components.css`](assets/css/components.css), all visible live at **`index.html#/styleguide`**. Reference that page before building any screen — copy markup patterns from there rather than re-deriving them.

| # | Component | Key classes |
|---|---|---|
| 1 | App shell | `.app-shell` `.app-content` `.page-container` |
| 2 | Header | `.header` `.header--sub` `.header--transparent` `.header__back` `.header__title` |
| 3 | Bottom nav | `.bottom-nav` `.nav-item.is-active` — rendered by `ROUTER._renderBottomNav`, do not hand-author |
| 4 | Hero card | `.hero-card` `.hero-card__stepper` `.hero-card__lang` |
| 5 | Stepper (dots) | `.step-header` `.step-dot.is-active/.is-done` |
| 6 | Button | `.btn-primary/.btn-secondary/.btn-ghost/.btn-danger/.btn-text` |
| 7 | Field | `.field` `.input/.select/.textarea` `.field.has-error/.has-value` `.segment-group` `.choice-row` `.toggle` |
| 8 | OTP input | `.otp-group` `.otp-cell.is-filled` |
| 9 | Upload | `.dropzone` `.file-row` `.image-grid` `.image-tile` |
| 10 | Card | `.card` `.card-summary` (L1 forest block) `.card-asset` `.list-row` `.member-card` |
| 11 | Status chip | `.chip-success/.chip-pending/.chip-danger/.chip-info/.chip-gold` |
| 12 | Tabs | `.tabs-pill` (main tabs w/ count) `.tabs-underline` (sub-tabs) |
| 13 | Data table | `.data-table` (≥768px) + `.plan-list/.plan-item` (mobile card fallback) — both render, CSS toggles visibility |
| 14 | Modal | `UI.openModal(html)` |
| 15 | Action sheet | `UI.openSheet(html)` |
| 16 | Toast | `UI.toast(message, { kind })` |
| 17 | Empty state | `.empty-state` |

Supporting: `.countdown`, `.fab`, `.skeleton`, `.accordion`, `.bank-row`, `.cta-bar` (sticky bottom actions), `.overlay` (shared modal/sheet backdrop).

---

## 3. Visual Hierarchy Doctrine

Every screen must be classified into exactly these three levels — see spec §3 for the full rationale.

| Level | What | How | Budget per screen |
|---|---|---|---|
| **L1** | The one thing to see in 2 seconds | `.card-summary` (forest surface) + `.type-display-lg/md` + `--gold-text` | **Exactly one** |
| **L2** | Decision-support info | `.type-lg` 600 weight, tabular numerals, `.card` with `--line` border | 3–5 items |
| **L3** | Reference detail | `.type-sm/.type-xs`, `--ink-600/500`, no border | unlimited |

**Six hard rules** (do not violate without flagging it in the PR/commit):

1. Gold = "do this" — max **one** `.btn-primary` per screen (plus one gold money figure allowed).
2. Forest surface = "real numbers zone" — max **one** `.card-summary` per screen.
3. One card answers one question — if it answers two, split it.
4. Don't add a divider line where spacing (`--sp-3xl`+) already separates groups.
5. Icons aid scanning, not decoration — if the label alone is already clear, drop the icon.
6. Red/orange (`--danger`) reserved for "you lose money or lose a right" — never for generic emphasis.

---

## 4. i18n

TH is the source of truth. All strings go through `I18N.t("key")` — see [`assets/js/i18n.js`](assets/js/i18n.js). Add new keys to both `th` and `en` dictionaries in the same commit; if `en` is genuinely not ready, the lookup falls back to `th` automatically (never renders blank).

Rules:
- No `text-transform: uppercase` on Thai text.
- Buttons must tolerate 2-line wrap — English strings run ~30% longer.
- Money always `.tabular` + Arabic numerals.

---

## 5. Responsive

Mobile-first. Breakpoints in [`assets/css/responsive.css`](assets/css/responsive.css):

| Range | Layout |
|---|---|
| `< 768px` | Full mobile — bottom nav, single column, `.plan-list` instead of `.data-table` |
| `768–1023px` | Centered column `max-width: 560px`, bottom nav stays |
| `≥ 1024px` | `.bottom-nav` becomes a left sidebar; list screens (My Asset, Contracts, Payment history) use `.master-detail` two-column layout |

Hard rules: touch targets ≥ 44×44px (`--touch-min`), input `font-size: 16px` minimum, every table wrapped in `.scroll-x`, body never scrolls horizontally.

---

## 6. Adding a new screen

1. Create `assets/js/screens/<name>.js`.
2. Call `ROUTER.register("/your/path", { render(root, params) {...}, nav: "home"|"sell"|"payment"|"contract"|"profile"|null, title: "..." })`.
3. Add `<script src="assets/js/screens/<name>.js"></script>` to `index.html`, after `router.js`.
4. Flip the matching entry in `flowmap.html`'s `READY` set so the index card turns green.
5. Use only classes from §2 — if a screen needs a pattern that doesn't exist yet, add it to `components.css` and document it here, don't invent inline styles.
