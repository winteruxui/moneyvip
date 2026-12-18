# MoneyVIP — Project Summary & Progress

**Last updated:** 2026-08-11
**Scope of this document:** Seller-side redesign, interactive prototype build

---

## 1. What this project is

MoneyVIP is a **sale-and-repurchase (ขายฝาก) real estate platform** — property owners ("Seller")
put up property as collateral for cash, investors bid to fund it, and the seller repurchases
under a fixed-term contract. Two user roles exist: **Seller** (list property, manage the
auction, pay installments, sign contracts) and **Investor** (search assets, bid, manage
security deposits). This phase of work covers the **Seller** side only.

The task: take the existing production app ("Old Design" — a mobile web app) and a set of
new native-app mockups the user had started ("My Design"), reconcile them into one coherent,
better-organized design system, and ship it as a working interactive prototype — **without
cutting any feature**, only improving layout, visual hierarchy, and copy.

---

## 2. Source materials (in this repo)

| Path | What it is |
|---|---|
| `Old Design/` | ~70 screenshots of the current production app (Seller + Investor), the source of truth for what the app *does* |
| `My Design/` | ~50 screenshots of a native-app redesign attempt already in progress, source for structure + some new screens (bank accounts, referral, notifications) |
| `20260730_MNV_BrandBook.pdf` | Official brand guideline — logo usage, color palette (Pantone/HEX), typography, photography style |
| `MoneyVIP Visual UI Direction*.pdf`, `UI Question*.pptx` | Supporting visual direction decks |
| `Logo/` | Brand logomark source SVGs (white + dark versions) |
| Figma file `CCWz7GqItJmr2yQLohpQCJ` (Mood & Tone) | The approved visual direction — champagne-gold CTAs, forest-green surfaces, serif display type |
| Figma file `nt5fBRawSo3toTUrk3ulRN` (Money VIP Design System) | Source of the Untitled UI icon set used throughout the prototype |
| `docs/specs/2026-08-10-moneyvip-seller-redesign.md` | **The full design spec** — tokens, visual hierarchy doctrine, UX copy rules, full 56-screen inventory, phased build plan |
| `Prototype/` | **The deliverable** — a working, click-through HTML/CSS/JS prototype |

---

## 3. Key decisions made (so future work doesn't re-litigate them)

| Decision | Answer |
|---|---|
| Bottom nav structure | Old Design's exactly: หน้าหลัก · ขายฝาก · ชำระเงิน · สัญญา · โปรไฟล์ |
| Change-password flow | OTP-based (no "enter old password" step) |
| Login | Phone + password (min 6 chars) — not a 6-digit PIN like the old app |
| Seller member tier | Single tier only — no Silver/Gold/Platinum ladder (that's Investor-only). The member card in Profile is kept per the user's approved mockup, always shows "REGULAR" |
| Primary accent color | Champagne gold (`#F1CD91` family), not the lime green from an earlier draft |
| Typography | **Helvetica Neue World** (Latin, all weights/roles) + **Noto Sans Thai** — corrected after initially assuming a serif display font; Figma tokens confirmed one sans family for both display and UI |
| Icons | Untitled UI set, pulled live from the client's own Figma Design System file (52 of 53 needed icons matched exactly; "gavel/auction" kept hand-drawn since Figma's version was a filled illustration, inconsistent with the stroke-icon set) |
| Delivery format | Static HTML/CSS/JS, no build step, no dependencies — opens directly in a browser |
| Device chrome | Fixed 390×844 frame with a real iOS-style status bar (9:41 + signal/wifi/battery) and floating home indicator, matching the client's mood board screenshots exactly |
| Scope order | Seller role fully, then Investor role as a separate follow-on phase |

Full rationale for each is in the spec: `docs/specs/2026-08-10-moneyvip-seller-redesign.md` §1.2.

---

## 4. Design system (condensed — full version in `Prototype/DESIGN_SYSTEM.md`)

- **Color**: forest green (`#0D2A24`) = "real numbers" surfaces (money blocks, headers), gold
  gradient = the one primary action per screen, warm ivory (`#F2EEE7`) app background. Brand's
  light green (`#C0DF88`) is reserved for success states only, always with dark text on top
  (white-on-light-green fails contrast).
- **Type**: Helvetica Neue World / Noto Sans Thai, one family for everything. Money figures
  always tabular-nums.
- **Visual hierarchy doctrine** (governs every screen): L1 = the one thing to see in 2 seconds
  (max one forest-surface block + one gold button per screen), L2 = 3–5 decision-support facts,
  L3 = unlimited reference detail. Six hard rules documented in the spec §3.
- **17 core components**, all viewable live at `Prototype/index.html#/styleguide`.
- **Responsive**: mobile-first; tablet/desktop breakpoints are a later phase (P8) — see §7 open
  question about how that interacts with the fixed device-frame added in this session.

---

## 5. Progress status

**Total scope:** 56 screens + 14 modals/sheets = 110 states across 8 phases (P0–P8).

| Phase | Content | Status |
|---|---|---|
| **P0** | Design tokens, 17 components, app shell, hash router, `flowmap.html` index | ✅ Done |
| **P1** | Auth — login, OTP, 5-step register wizard, forgot password (3 steps), Terms/Privacy | ✅ Done (13 screens, 24 states) |
| P2 | หน้าหลัก — home, notifications, loan info, credit calculator | ⬜ Not started |
| P3 | ฟอร์มขายฝาก — 5-step sell wizard | ⬜ Not started |
| P4 | My Asset — asset list (draft/pending/rejected/auction) + auction detail | ⬜ Not started |
| P5 | ชำระเงิน — payment, repayment plan, history, documents | ⬜ Not started |
| P6 | สัญญา — contracts (draft/scheduled/done/cancelled) | ⬜ Not started |
| P7 | โปรไฟล์ — profile, bank accounts, referral, Service VIP (8 sub-forms) | ⬜ Not started |
| P8 | Responsive polish (≥768px / ≥1024px) + accessibility pass | ⬜ Not started |

**Also fixed this session:**
- Post-build design audit on P1 found and fixed 2 real bugs: an OTP countdown that skipped a
  second on first paint, and a register-success screen where CTAs floated ~430px away from the
  content instead of sitting close under the hero (per the approved mood board reference).
- Added the iOS device-frame chrome (390×844, status bar, home indicator) requested after
  initial P1 delivery — this required making all `position:fixed` UI (bottom nav, modals,
  toasts) contain itself within the phone frame instead of the full browser window, and fixing
  a latent bug where `.app-content` had no internal scroll (`overflow-y`) at all.

---

## 6. How to view the prototype

```
Prototype/index.html      → the working app, opens straight to the login screen
Prototype/flowmap.html    → a hub page — every built and not-yet-built screen as a clickable
                             card, so you can jump to any screen directly without playing
                             through the login → register → ... flow
Prototype/index.html#/styleguide → all 17 components rendered live in one place
```

No server or build step needed — double-click `index.html` or `flowmap.html`.

---

## 7. Open questions for the next session

1. **Device-frame vs. responsive breakpoints (P8):** the prototype now lives inside a fixed
   390×844 phone frame always. The original spec plans a left-sidebar nav + master-detail
   layout at ≥1024px (§7 of the spec). These two ideas conflict — a decision is needed on
   whether the phone-frame is a "preview mode" that gets bypassed at wider viewports, or
   whether it's kept permanently and the tablet/desktop plan is dropped.
2. **Arrow icon on primary CTAs:** discussed in-session — recommendation is `chevron-right`
   (already what's implemented) over a straight arrow or circled arrow, on brand-fit grounds
   (quiet/confident vs. urgent or playful). No action needed unless this gets revisited.
3. **Investor role:** completely unscoped so far beyond the Old Design screenshots already in
   this repo. Will need its own brainstorming pass once Seller (P2–P8) is complete.
