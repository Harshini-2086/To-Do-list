# Machined UI — Generic Design System Requirements

**Version 2.0 · 2026-11-18**

- **2.0** makes this file **self-contained**. Everything from the four source documents is folded in: the visual-language brief, the instruction manual and checklist, the token reference and the UI/UX guide. You need no other file to adopt the system. 2.0 also adds **Part A**, a bootstrap interview: ask for the primary colour, suggest a secondary and an accent, let the person choose, and then write the new project's design document (Appendix C).
- **1.1** added section 16: fonts, icon sets, D2 Studio, design skills and plugins.

This is a product-agnostic design system specification, taken from the D2 Studio system as built and run in production. Everything specific to one product (its brand colour, roles, routes and features) is replaced by **slots** such as `‹BRAND›` and `‹SCOPE›`. You fill them in when you adopt the system.

The words **MUST**, **MUST NOT**, **SHOULD** and **MAY** are used as in RFC 2119. A MUST is enforced by a test or an audit (section 13). A SHOULD needs a written reason before you depart from it.

> **If you are an AI agent and someone has given you this file for a new project:** start with Part A. Do not write tokens, components or screens until the interview is finished and the project design document (Appendix C) exists in the new repository.

---

## Contents

- **Part A** Bootstrap: colour interview and project design document
- **0** How to adopt this system · **1** Principles · **2** Governance
- **3** Foundations (colour, surfaces, lines, focus, type, spacing, sizes, radius, icons, motion)
- **4** Theming and scope · **5** Components · **6** Layout, navigation and page anatomy
- **7** Stability and loading · **8** Content and copy · **9** Accessibility · **10** Internationalization
- **11** Data visualization · **12** Process · **13** Verification · **14** Definitions of done · **15** Anti-slop rules
- **16** Toolchain · **17** Presentations and marketing artefacts · **18** Element coverage checklist
- **Appendices:** A token file · B decision register · C project design document template · D open issues and sign-off · E worked example

---

## Part A — Bootstrap: colour interview and project design document

The colour choice decides every other value, so the interview comes first. Ask a few short questions, **suggest** the answers you can work out, and let the person choose. Then write one document for the new project.

### A.1 The flow

```
1. Ask: product name, and one line about what it is and who uses it
2. Ask: the PRIMARY colour  ─────────────► normalise to oklch (A.3)
3. Suggest 3 SECONDARY options  ────────► the person picks one (or types their own)
4. Suggest 3 ACCENT options  ───────────► the person picks one (or "none")
5. Confirm the remaining slots  ────────► defaults offered, one question for the lot
6. Derive the palette, measure contrast  ► fix what fails, report what changed
7. Write the project design document (Appendix C) + token file (Appendix A)
8. Record every answer in the decision register (Appendix B)
```

- Ask **one question at a time** for steps 2–4. If your environment has a multiple-choice question tool, use it, with the options below as choices. Otherwise number the options and accept a number or free text.
- Never pick for the person in steps 2–4. A suggestion is marked "(Recommended)" only when the rules in A.4 make one option clearly better.
- If the person says "you choose" or "skip", use the recommended option and say so in the decision register.

### A.2 Step 2: ask for the primary colour

Ask: *"What is the primary brand colour? A hex code, an `oklch()` value or a name is fine. Or pick one of these."* Offer these starting points (Tailwind v4 palette values, each one dark enough to carry white text):

| Option | oklch | Hex (approx.) | Character |
| --- | --- | --- | --- |
| Blue | `oklch(48.8% 0.243 264.4)` | `#1d4ed8` | Trust, institutions, education (the source system's choice) |
| Indigo | `oklch(51.1% 0.262 277)` | `#4f46e5` | Software, productivity |
| Violet | `oklch(54.1% 0.281 293)` | `#7c3aed` | Creative tools, premium |
| Sky | `oklch(50% 0.134 242.7)` | `#0369a1` | Calm, health, public services |
| Teal | `oklch(51.1% 0.096 186.4)` | `#0f766e` | Finance, sustainability |
| Emerald | `oklch(50.8% 0.118 165.6)` | `#047857` | Growth, environment |
| Rose | `oklch(51.4% 0.222 16.9)` | `#be123c` | Consumer, fashion, media |
| Orange | `oklch(55.3% 0.195 38.4)` | `#c2410c` | Energy, food, logistics |

Before you go on:

1. **Normalise** the answer to `oklch(L C H)` (A.3).
2. **Check it can carry white text** (4.5:1). If not, lower L in steps of 2% until it passes, keeping C and H. Tell the person: *"Your colour is slightly darkened to `…` so white text on it is readable."*
3. **Check it is not a status colour.** If H is inside a status band (A.4), warn the person: *"Red, amber, green and cyan mean status in this system. A primary of this hue will be confused with errors or success. Keep it anyway, or shift it?"* If they keep it, record the exception (D1) and move that status hue away (for example a red brand moves `--destructive` towards H 15 and labels status with an icon as well as colour).

### A.3 Normalising a colour

- **Hex or rgb:** convert sRGB → OKLab → OKLCH (the CSS Color 4 formulas). Round L to 0.1%, C to 0.001 and H to 0.1°.
- **A name** ("navy", "forest green"): choose the closest preset above, or a standard CSS colour, and show the oklch value back for confirmation.
- **Very low chroma** (C < 0.04, near grey): ask whether they really mean a neutral brand. A grey primary cannot show "interactive". Offer the nearest saturated version at the same hue.
- **Out of gamut** for sRGB: reduce C until it is inside sRGB, and say so.

### A.4 Steps 3 and 4: suggest a secondary and an accent

**What they are for.** This system has **one** brand colour for actions (principle 3). The secondary and the accent never become a second primary button. They have narrow, written uses:

| Token | Allowed uses | Never |
| --- | --- | --- |
| `--brand-2` (**secondary**) | `--chart-2`, illustrations and empty-state art, marketing and slides, avatar fills, a second series in data, selected state inside data visualizations | Filled buttons, links, focus, status, large backgrounds |
| `--highlight` (**accent**) | Decoration: a highlight in marketing headings, an illustration detail, a "new" sparkle, `--chart-3` | Behind body text (unless measured), status meaning, buttons |

**Status bands** (hue ranges already taken by meaning; keep secondary and accent out of them where possible):

| Band | Hue range (oklch H) |
| --- | --- |
| Destructive (red) | 15–35 |
| Warning (amber) | 40–90 |
| Success (green) | 135–160 |
| Info (cyan) | 195–230 |

The free hue bands are therefore roughly **0–15, 90–135, 160–195 and 230–360**.

**How to generate the options.** Let the primary be `L₀ C₀ H₀`.

| Option | Hue rule | Lightness / chroma | Feel |
| --- | --- | --- | --- |
| **Analogous** | H₀ ± 25–40° (pick the side that lands in a free band) | L 50–56%, C = min(C₀, 0.16) | Calm, related; the safest choice |
| **Complementary** | H₀ + 180° | L 55–62%, C = min(C₀ × 0.7, 0.14) | Strong contrast; marketing-friendly |
| **Split-complementary** | H₀ + 150° or H₀ + 210° (the one in a free band) | L 52–60%, C = min(C₀ × 0.8, 0.15) | Lively, still balanced |
| **Triadic** (fallback) | H₀ ± 120° | L 52–60%, C = min(C₀ × 0.8, 0.15) | Playful; use when the others fall in status bands |

For the **accent**, use the same hue rules, but lighter and warmer in tone: L 70–80%, C 0.12–0.18. Bright, because it decorates and is never text.

Rules for the list you show:

1. Generate all four harmonies and drop any that land inside a status band. If one lands within 10° of a band edge, **nudge** it out and say "nudged from H … to …".
2. Show **three** options for each step. Each option gets its oklch value, an approximate hex, the harmony name and one line of feel. Also offer "type your own" and, for the accent, "no accent".
3. The secondary and the accent MUST differ from each other by at least 40° in hue, and each from the primary by at least 25°, so they read as separate colours.
4. Mark as "(Recommended)" the analogous option for the secondary, unless the person described a playful or consumer product in step 1. Then recommend the split-complementary.
5. If the person types their own colour, normalise it (A.3), run rules 1 and 3, and warn rather than refuse.

**Example** (primary Blue `oklch(48.8% 0.243 264.4)`):

| Step | Option | oklch | Hex (approx.) | Note |
| --- | --- | --- | --- | --- |
| Secondary | Analogous (Recommended) | `oklch(54% 0.16 292)` | `#7a4fd6` | Violet; calm and related |
| Secondary | Split-complementary | `oklch(56% 0.12 114)` | `#7a7d17` | Olive; H 54 was in the warning band, so H 114 was used |
| Secondary | Complementary, nudged | `oklch(58% 0.13 96)` | `#8b7a1a` | Ochre; nudged from H 84 (warning) to H 96 |
| Accent | Triadic, nudged | `oklch(74% 0.15 8)` | `#f07a92` | Coral-pink; nudged from H 24 (destructive) to H 8 |
| Accent | Analogous | `oklch(76% 0.14 300)` | `#b59af4` | Soft lilac |
| Accent | Warm gold, decoration only | `oklch(80% 0.15 92)` | `#e0b84a` | Just outside the warning band; decoration only |

The hex values are approximate. The agent computes the real ones from the oklch values.

### A.5 Step 5: the remaining slots

Ask once, showing the defaults, and accept "defaults are fine":

| Slot | Default | Ask only if |
| --- | --- | --- |
| `‹DEFAULT-THEME›` | Light (dark as a `.dark` variant) | Always show it |
| `‹LOCALES›` | `en` | Always show it. If any RTL locale (ar, he, fa, ur) is listed, RTL rules apply |
| `‹LATIN-FONT›` / `‹SCRIPT-FONT›` | Inter / one per script from section 16.1 | The person has brand fonts |
| `‹ICON-SET›` | Lucide (`lucide-react`), or Reicon on D2 Studio projects | The person has a preference (section 16.2) |
| `‹COMPONENT-BASE›` | shadcn/ui + individual Radix packages | A different stack (Vue, Svelte, native) |
| `‹SCOPE›` | `ds-‹product-slug›` (for example `ds-acme`) | Never; derive it |
| Accessibility font | Lexend, opt-in | Never; it is offered to readers, not chosen here |
| Roles and areas | One signed-in area | The product has several roles (they shape the bottom bar, section 6.3) |

### A.6 Step 6: derive the palette and measure it

1. Fill the token file from Appendix A, replacing `‹H›` with the primary hue so the neutrals carry a slight tint of the brand.
2. Derive the dark-theme brand values: `--brand-foreground` L 74–78% and C × 0.55; `--focus` L 70–73% and C × 0.6, same hue. Do the same for `--brand-2` when it is used as text on dark.
3. Set `--chart-1 = --brand`, `--chart-2 = --brand-2`, `--chart-3 = --highlight` (or the next free harmony when there is no accent). Fill `--chart-4/5` from the free bands. Check the five for colour-blind distinctness (deuteranopia and protanopia simulation, ΔE ≥ 15 between neighbours). Replace any that fail and report it.
4. Measure every pair in section 3.1.4, on its real surface, in both themes. Fix a failure by moving **L only** (keep the hue the person chose), and list each change in the document's "Adjusted for contrast" note.

### A.7 Step 7: write the project design document

- Create `docs/design/design-system.md` in the **new** project from Appendix C. Fill every `‹slot›`. Do not leave a placeholder in the result.
- Copy **this file** next to it as `docs/design/machined-ui.md` (the rules the project inherits). The project document holds only the project's choices and points to this file for the rules.
- Create the token file (Appendix A, filled) at the path given in the project document.
- Add the agent snippet (section 16.7) to the project's `CLAUDE.md` or equivalent.
- Fill the decision register: D1 primary, D9 secondary, D10 accent, plus every slot from A.5 that differs from the default.
- Finish by showing the person a short summary: the three colours (oklch + hex), any contrast adjustments, and the list of files written.

---

## 0. How to adopt this system in a new project

1. Run the bootstrap interview (Part A). It produces the project design document, the filled token file and the decision register.
2. Keep this file in the new repository as `docs/design/machined-ui.md`. The project's own `docs/design/design-system.md` (Appendix C) records its choices and points here for the rules.
3. Measure contrast (section 3.1.4) before writing any component.
4. Install the component base (section 5.1) and bring every part up to standard (section 12.3).
5. Build the live reference page (section 2.3) before the first product screen.
6. Add the automated checks (section 13.1) to CI on day one. A rule without a check will drift.
7. Set up the toolchain (section 16): fonts, the icon set, the D2 Studio registry if licensed, and the skills and plugins check. Install anything that is missing only after the person agrees (section 16.6).

| Slot | Meaning | Example |
| --- | --- | --- |
| `‹PRODUCT›` | The product name, used in the scope class and the docs | Acme Learn |
| `‹BRAND›` | The one brand hue: the primary action, links and focus | School blue `oklch(48.8% 0.217 264.4)` |
| `‹BRAND-2›` | The secondary hue (Part A.4): charts, illustration, marketing | Violet `oklch(54% 0.16 292)` |
| `‹HIGHLIGHT›` | The accent hue (Part A.4): decoration only. Optional | Amber `oklch(80% 0.15 92)` |
| `‹DEFAULT-THEME›` | Light or dark by default. The other theme is a `.dark` / `.light` variant | Light |
| `‹SCOPE›` | The CSS class that turns the system on (put it on `<body>`) | `we-d2` |
| `‹LATIN-FONT›` / `‹SCRIPT-FONT›` | The UI typeface, plus one for each non-Latin script you support | Inter / IBM Plex Sans Arabic |
| `‹ICON-SET›` | Exactly one icon library | `reicon-react` |
| `‹COMPONENT-BASE›` | The headless component source | shadcn/ui + individual Radix packages |
| `‹LOCALES›` | Supported languages. List RTL ones explicitly | en, ar (RTL) |
| `‹EXTRA-ACCENTS›` | Further non-status accents, each with a single allowed use | `reward` (pupil rewards only) |

---

## 1. Principles

These principles decide every case the rules below do not cover.

1. **Machined, lit from above.** Surfaces read as precise physical hardware: raised keys, sunken wells and engraved lines. Depth comes from light, never from strokes, glass or neon.
2. **Tray and plate.** Content stands on a raised *plate* that sits in a sunken *tray*. Headers, labels and footers ride the tray, and content goes on the plate. One frame concept is used everywhere.
3. **One brand colour, used once.** The brand hue means "interactive" or "brand". A view has at most one filled primary action. The secondary and accent hues never act.
4. **Status is status.** Green, amber, cyan and red mean *state* and nothing else.
5. **Calm and compact.** Product UI is dense: 32px controls are the default. Whitespace belongs around groups, not inside controls.
6. **Nothing moves after it appears.** Every region has its final size before its data arrives.
7. **One place for each kind of thing.** Navigation goes in the sidebar, location in the breadcrumb, page actions at the top end, and screen context in the screen panel. Nothing is reachable only through a control inside another screen.
8. **Words before icons.** Show labels by default. An icon may stand alone only where a tooltip carries the same words.
9. **Motion only where it explains.** Motion is short and eased, and nothing bounces. Never animate what people see tens of times a day.
10. **Everything is a token.** Colour, size, radius, shadow, duration and easing are each written once. Components refer to them by name.

**Brand essence** (the feel every artefact aims at):

| Attribute | Expression |
| --- | --- |
| Personality | Calm, precise, crafted, quietly premium |
| Feel | Machined hardware: raised keys, sunken wells, engraved lines |
| Accent | The brand hue, used sparingly: once per view |
| Density | Compact UI. Slides and marketing get generous whitespace around compact components |
| Motion | Short and eased. Nothing bounces |

---

## 2. Governance

### 2.1 Document set

Every adopting project MUST keep these artefacts:

| Artefact | Owns |
| --- | --- |
| **This file** (`docs/design/machined-ui.md`, unchanged) | The generic rules |
| **Project design document** (`docs/design/design-system.md`, Appendix C) | The project's slots, palette with measured contrast, decision register, shells and navigation |
| **Token file** (one CSS file) | Every colour and elevation value, for both themes |
| **Live reference page** | Every token and component in every variant, size, tone and state, in both themes and every script direction |

A project MAY split the project document into a design-system doc (tokens, components) and a UI/UX guide (shells, navigation, page anatomy, loading, motion per element), as the source system did. It then names both in its `CLAUDE.md`.

### 2.2 Precedence

When two sources disagree, the higher one wins. Record the resolution in the decision register.

1. Owner decisions recorded in the decision register.
2. This document's MUST rules.
3. The token file's values.
4. Shared class-string modules (section 5.4).
5. The visual-language guidance (sections 1, 3 and 17 of this document).
6. Legacy components and adapters.

### 2.3 Live reference page

- It MUST render every token (with its measured contrast), every component and every state. It MUST show both themes, and both LTR and RTL if an RTL locale is supported.
- It MUST compose the same production components the screens use. It MUST NOT use showcase-only copies.
- Sample content MUST be neutral and realistic, such as "Welcome series" or "Open rate 48.2%". It MUST NOT use real customer, company or person names.
- It lives in its own route group, so no other layout's theme wrapper overwrites its theme.

---

## 3. Foundations

### 3.1 Colour

#### 3.1.1 Authoring

- Every colour MUST be defined **once**, in `oklch()`, in the token file, inside the `‹SCOPE›` selector. The global stylesheet holds no colour: only radius, type sizes, motion and utility name mappings (`--color-x: var(--x)`).
- The light and dark blocks MUST define **the same token set**. The theme switches by a class on an ancestor only. Individual tokens MUST NOT use `prefers-color-scheme` rules.
- Gradients MUST interpolate `in oklab`. Derived tints use `color-mix(in oklab, var(--x) N%, var(--background))`.
- Components MUST use semantic tokens only: no hex, `rgb()`, `hsl()`, palette classes (`zinc-*`, `slate-*`, `gray-*`) or `white`/`black`.
- Component-scoped variables MUST carry a prefix (`--‹component›-*`) and MUST NOT reuse a global name.
- Scope-only tokens (`--canvas`, `--brand-foreground`, `--text-heading`) are read with arbitrary-value utilities (`bg-(--canvas)`, `text-(length:--text-heading)`). Do not add a new theme utility for each one.
- Legacy token names MAY be kept during a migration, but only as **aliases derived from** the new tokens, so they follow both themes. Example: `--tint-green: color-mix(in oklab, var(--success) 13%, var(--background))`. New code uses the new names.

#### 3.1.2 Required token roles

| Token | Role |
| --- | --- |
| `--canvas` | The page behind everything |
| `--muted` | The **tray**: a sunken surface |
| `--background` | The raised **plate** |
| `--popover` | The floating card (toast, popover body) |
| `--secondary`, `--secondary-highlight` | The raised-control fill and the top stop of its gradient |
| `--foreground` | Primary ink |
| `--muted-foreground` | Secondary ink: descriptions, body copy |
| `--faint-foreground` | Placeholders, hints and decoration **only**. Never meaningful text |
| `--brand` / `--primary` | `‹BRAND›`: the one filled action |
| `--brand-foreground` | Brand-coloured text and links. It MAY differ from `--brand` per theme so it keeps contrast |
| `--primary-foreground` | Text on the primary fill |
| `--brand-2` | `‹BRAND-2›`: the secondary hue (uses in Part A.4) |
| `--highlight` | `‹HIGHLIGHT›`: the accent hue, decoration only (optional) |
| `--success`, `--warning`, `--info` | State only |
| `--destructive` | Danger as a tint or text |
| `--destructive-solid` | Danger as a fill that carries white text |
| `--focus` (`--ring` aliases it) | The only focus colour |
| `--divider-shade`, `--divider-light` | The two halves of the engraved line |
| `--overlay` | Modal scrim |
| `--chart-1 … --chart-5` | Data series, in fixed order |

Further accents (`‹EXTRA-ACCENTS›`) MAY be added. Each MUST state its single allowed use, and none may sit behind text unless it is measured for that. Example: a `--reward` coral used only for rewards in one area.

#### 3.1.3 Usage rules

- **One filled `primary` per view.** Every other action is `secondary`, `ghost` or `link`. A toggled-on control is a *sunken key* (`aria-pressed`), not a second filled button.
- The brand hue MUST NOT fill large areas, backgrounds or gradients. Neither may `--brand-2` or `--highlight`.
- `--brand` is never used as **text** in the dark theme. Brand-coloured text uses `--brand-foreground`.
- The destructive button fills with `--destructive-solid`, not `--destructive`.
- **Status text sits on a plate.** On a tray, status is shown as a **dot plus a word** in `--foreground`. Colour alone MUST NOT carry meaning.
- No more than two status hues in one compact view (a card, a slide, a toast).
- A destructive action is never the primary action of a page.

#### 3.1.4 Contrast (MUST be measured, not assumed)

| Pair | Minimum (WCAG 2.1 AA) |
| --- | --- |
| Body and label text on its real surface | 4.5:1 |
| Large text (≥ 24px, or ≥ 18.66px at weight ≥ 550) | 3:1 |
| Placeholders, icons, control boundaries, focus indicator | 3:1 |
| Text on the primary fill and the destructive fill | 4.5:1 |

- Measure each pair **on the surface it actually renders on** (plate, tray, popover) and **in both themes**.
- An automated test MUST resolve the token values (including alpha and `color-mix`) and check every declared text pair.
- The project document's palette table lists each token with its measured contrast in both themes. Reference figures from the source system (light / dark): ink on the tray 12.2 / 16.7, ink on the plate 14.6 / 14.9, muted ink on the plate 5.9 / 7.2, faint ink 3.1 / 3.7, white on the brand 6.7, brand text 6.7 / 7.5, status text ≥ 5.0 / ≥ 9.0, white on destructive-solid 6.5, focus 6.7 / 6.4.

### 3.2 Surfaces and elevation

Depth is built from stacked shadows. **Every recipe has three parts:**

1. A **1px outer ring** (dark, low alpha), which replaces the border.
2. A **soft drop** below the surface.
3. A **light inner top edge** (`inset 0 1px 0 …`), the lit-from-above highlight.

| Recipe | Use |
| --- | --- |
| `shadow-control` | Secondary buttons, small controls |
| `shadow-raised` | Raised buttons, key tiles, the active nav item, the inset app panel |
| `shadow-primary` | The primary button (a soft brand-tinted glow) |
| `shadow-destructive` | The destructive solid button |
| `shadow-card` | Cards and plates |
| `shadow-popover` | Menus, popovers, toasts |
| `shadow-dialog` | Dialogs and sheets |
| `shadow-well` | Sunken trays (tab lists, segmented controls) |
| `shadow-sink` | Fields: inputs, textareas, selects |
| `shadow-inset` | Rows inside a card |
| `shadow-tag` | Badges and tags |
| `shadow-thumb` | Switch and slider thumbs |
| `shadow-focus` | The focus indicator (section 3.4) |

- Depth MUST come from these tokens (or scope recipes such as `--‹prefix›-raise`, `--‹prefix›-sink`). Hand-written `shadow-[…]` strings and overlay `<div>`s that draw an edge MUST NOT be used.
- **Raised gradient:** raised surfaces MAY use a vertical gradient: `--secondary` at the bottom and middle, `--secondary-highlight` at the top.
- **Primary sheen:** the primary button MAY add `linear-gradient(0deg, transparent, oklch(100% 0 0 / 0.1))` over the brand fill, with a dark text-shadow `0 -1px 0.25px oklch(0% 0 0 / 0.32)`.
- **Emboss:** titles on raised surfaces MAY carry a 1px text-shadow. Dark theme: `0 -1px 0.25px oklch(0% 0 0 / 0.32)` (a shadow above). Light theme: `0 1px 0 oklch(100% 0 0 / 0.6)` (a highlight below).
- **Icon tile:** a 40px tile, radius 12, with the raised gradient and `shadow-raised`, holding a 22px icon. In dark mode the icon MAY carry a small drop shadow.
- Floating surfaces (popovers, menus, toasts) SHOULD be **opaque** trays holding a plate. Translucent glass with backdrop blur is not part of the language. A light scrim blur (≤ 3px) behind a dialog MAY be used.

### 3.3 Lines

- The **only** separator is the **engraved line**: a shade line in `--divider-shade` with a 1px highlight in `--divider-light` directly below it (to the end side when vertical).
- Prefer a **plate seam**, the gap between two plates on a tray. Use an engraved line second. Provide utilities for the common cases: a `Separator` component, an engraved divider under a bar or header, and an engraved top edge.
- Use it under card headers, between the page bar and content, and between table columns.
- Flat grey borders MUST NOT be used as separators or surface edges. `border` is reserved for **real outlines**: dashed drop zones and node outlines in diagrams.

### 3.4 Focus

- Focus MUST be the scope's focus shadow: `0 0 0 2px var(--background), 0 0 0 4px var(--focus)`. That is a gap in the plate colour, then a focus-coloured ring.
- `outline`, `ring-*` utilities and per-component focus colours MUST NOT be used.
- An invalid control (`aria-invalid`) swaps the focus colour to `--destructive`.
- The focus indicator MUST NOT be clipped. Remove `overflow-hidden` from ancestors that would clip it, or use `overflow-clip` with a margin.

### 3.5 Typography

#### 3.5.1 Families

- One UI family for Latin (`‹LATIN-FONT›`), with its optical-size axis where available, and one per supported script (`‹SCRIPT-FONT›`). Large numbers MAY use the display cut (for example Inter Display Medium), always with tabular figures.
- Fonts MUST be self-hosted with metric-matched fallbacks, so a late font never reflows text.
- An **accessibility font** (for example Lexend for readers with dyslexia) MAY be offered as an opt-in reading preference (section 6.7). It is the only approved exception and is never the default. It is loaded only when the person has chosen it.
- Choose fonts from the approved list in section 16.1. A family that is not on the list needs an entry in the decision register.

#### 3.5.2 Scale (product UI)

| Token | Size / line height | Weight | Use |
| --- | --- | --- | --- |
| `text-caption` | 12 / 16 | 500 | Metadata, eyebrows, table headers, badge text |
| `text-body-sm` | 13 / 20 | 400 | Descriptions, secondary rows, code (mono) |
| `text-body` | 14 / 20 | 500 | Default UI text, controls, menu items |
| `text-title` | 16 / 24 | 550 | Card, panel and dialog titles |
| `text-heading` | 24 / 32 | 550 | Page titles, headline metrics |
| `text-display` | 40 / 48 | 550, tabular | Hero numbers |

- Only these tokens. No `text-sm`, `text-xs` or `text-[13px]`.
- **Weights: 400, 500 and 550 (`font-strong`) only.** 550 is the signature weight. `font-semibold`/`font-bold` MUST NOT appear in product UI. Inside the scope, map them to 550 as a safety net.
- Line height comes from the token. Controls centre their label with height and `items-center`, not padding. Remove forced line heights (`leading-6`) that generated components add.
- Text that can wrap to three or more lines has line height ≥ 1.4.
- Inputs use `text-base sm:text-body` (16px on small screens) so iOS does not zoom.
- New `text-*`/`font-*` tokens MUST be registered with the class-merge utility (for example tailwind-merge) in the same change.

#### 3.5.3 Typographic rules

- **Sentence case** everywhere. Uppercase only on table and chart column headers, at `text-caption` with `tracking-[0.04em]`.
- **Eyebrow:** `text-caption font-strong text-muted-foreground`, sentence case.
- **Description:** `text-body-sm text-muted-foreground text-pretty max-w-[60ch]`.
- **Headings:** real `<h1>`–`<h3>`, with `text-balance`, and sizes that descend with level. One `<h1>` per page.
- **`tabular-nums` on every changing number:** counts, timers, relative times, prices, percentages and numeric table columns.
- An optional **Easy read** preference MAY move every text role one step up the scale and widen line height. It is defined as token overrides on the root (for example `html[data-easy-read]`), never per component.

#### 3.5.4 Marketing and slide scale (optional)

For marketing pages and decks, keep the same tight tracking:

| Role | Mobile → desktop | Style |
| --- | --- | --- |
| h1 / hero | 40 → 70px (slides 96–120px) | Bold or Display Medium, line height 0.92, tracking −0.03em |
| h2 | 36 → 56px (slide title 56–64px) | Same |
| h3 | 17.5 → 20px | Same |
| Paragraph | 14 → 16px | Line height 1.2, tracking −0.01em |
| Lead | 16 → 18px | 500, line height 1.5, tracking −0.01em |
| Big number (slide) | 140–200px | Display, tabular; the unit at 40% size in `--muted-foreground` |

Weight 700 is allowed **only** in marketing headings. The slide scale is in section 17.2.

### 3.6 Spacing and layout grid

- **4px grid.** Layout uses whole steps: 4, 8, 12, 16, 20, 24, 32, 40, 56.
- Half steps (6, 10, 14) are allowed **only** inside a primitive's own size definition.
- Fixed insets:

| Context | Inset |
| --- | --- |
| Panel, card and dialog: header, body **and** footer | 20px (`px-5`/`p-5`) |
| Table cells, header and body alike | 16px (`px-4`) |
| Inset rows inside a card | `px-4 py-3` |
| Toolbar gap | 12px. The gap between groups is at least 2× the gap inside a group |
| Card grid gap | 24px |
| Page container | `px-4 sm:px-8`, top 32px, bottom 56px; sections 32–40px apart |

- Content widths are chosen once per page and never change after load: **reading** (720px: settings, forms, articles), **content** (1080px: most pages), **full** (wide tables, chat, editors).
- Public and marketing pages: a maximum content width of about 1220px, documentation about 960px; gutters 16px on mobile, 32px from `sm`, 40px from `md`, `max(4vw, 40px)` on wide screens; section padding grows from 24px to 128px with the breakpoint.
- Directional spacing MUST use logical properties (`ms/me/ps/pe/start/end`), never `ml/mr/pl/pr/left/right`.

### 3.7 Control sizes

| Size | Height | Button padding | Field padding | Use |
| --- | --- | --- | --- | --- |
| `xs` | 24 | `px-2` | — | Inline row actions, chips with an action |
| `sm` | **32 (default)** | `px-2.5` | `px-2.5` | Default everywhere |
| `md` | 36 | `px-3` | `px-3` | Dialog and settings forms |
| `lg` | 40 | `px-4` | `px-3` | The one primary action of a page or dialog; sign-in forms |

- **28px MUST NOT exist.**
- A field and the button beside it MUST share a size.
- A 24px control MUST extend its hit area to at least 32px (with a pseudo-element). Touch targets on phones SHOULD reach 44px.

### 3.8 Radius (by role)

| Step | px | Elements |
| --- | --- | --- |
| `xs` | 4 | Checkbox, kbd, colour swatch |
| `sm` | 6 | `xs` buttons, chips, tab triggers inside an 8px list |
| `md` | 8 | `sm`/`md` buttons, **every field**, tags, tooltip, popup items |
| `lg` | 10 | `lg` buttons, the app frame |
| `xl` | 12 | Menus, popovers, inset rows, table containers, nodes, toasts, icon tiles |
| `2xl` | 16 | Cards, dialogs, trays, floating panels |
| `3xl` | 20 | Sheet top corners, hero containers, slide panels |
| `full` | — | Pills, counts, status dots, avatars, switches |

- Nested corners follow **inner = outer − padding**. For example, a 16px tray with 4px padding holds a 12px plate.
- No off-scale radii (`7px`, `9px`, `14px`, `21px`).

### 3.9 Iconography

- **One icon library** (`‹ICON-SET›`), chosen from section 16.2. Mixing libraries, or using emoji as icons, MUST NOT happen. Configure the component generator so new parts do not import a different set.
- Sizes: **16** in `xs`/`sm` controls and inline text, **18** in menu items, toasts and `md` field buttons, **20** in navigation and `lg` controls, **22** in an icon tile, and **12** only for checkbox and radio marks. Never 10, 14 or 15.
- Icons are sized **by the primitive** (`[&_svg]:size-4` per size), not at the call site.
- Colour comes through `currentColor` and text tokens: `--faint-foreground` in fields, `--muted-foreground` in secondary buttons, `--foreground` in badges and tiles. Never an alpha of white.
- **One glyph per meaning**: a real close icon, not a rotated plus. Directional glyphs (arrows, chevrons, "back") MUST mirror in RTL.
- An icon-only control MUST have an `aria-label`, plus a tooltip with the same words.
- **Logo mark** (when the product has none yet): a 32px rounded square (radius 8) with an 8% `currentColor` fill and a 16% `currentColor` stroke, holding a simple line mark at 1.75px stroke. The wordmark is the Latin font at 550, 15px, tracking −0.01em. Brand logos live in the one registered raw-SVG file (section 11).

### 3.10 Motion

#### 3.10.1 Tokens (the only place motion values are written)

| Token | Value | Use |
| --- | --- | --- |
| `--duration-micro` | 80ms | Tooltip delay, shake segments |
| `--duration-quick` | 150ms | Hover, colour, press, close of small popups |
| `--duration-fast` | 250ms | Menus, dialogs opening, tab indicator |
| `--duration-medium` | 350ms | Sheet close |
| `--duration-slow` | 400ms | Sheet open, in-page content reveal |
| `--duration-very-slow` | 500ms | Success moments, chart draw (first paint only) |
| `--duration-stagger` | 40ms | List stagger offset |
| `--ease-out` / `--ease-smooth-out` (`cubic-bezier(0.22, 1, 0.36, 1)`) | — | Entrances, exits, press, popups, sliding indicators, switch thumb |
| `--ease-in-out` | — | In-place moves |
| `--ease-linear` | — | Spinners, shimmer, skeleton pulse |
| `--distance-micro … --distance-large` | 4 / 6 / 8 / 12 / 30px | Translate distances |
| `--scale-large … --scale-tiny` | 0.96 / 0.97 / 0.98 / 0.99 | Entrance start scales and press |
| `--blur-small … --blur-large` | 2 / 3 / 8px | Cross-fade softening |

- The tokens MUST be mirrored in one JS module for scripted motion, and a test MUST keep the two equal.
- New durations or curves MUST NOT be written in components. No 600ms durations.

#### 3.10.2 Rules

- **Should it animate?** Not if people see it tens of times a day or trigger it from the keyboard. Route changes, sidebar entry changes, tab panel content, list navigation, menu highlight and persistent bars get **no motion**. Occasional surfaces (dialogs, sheets, menus, toasts) animate briefly. Rare moments (a finished import, a first goal reached) MAY delight.
- UI motion stays under 300ms. Exits are faster than entrances.
- Use the `ease-out` family. Never `ease-in` for UI.
- Popovers scale from their trigger and dialogs from their centre. Never from `scale(0)`.
- Animate `transform`, `opacity` and `filter` only. **No layout animation** (width or height): sidebars and accordions snap, or use the grid-rows technique.
- Name transitioned properties (`transition-[background-color,box-shadow]`). `transition-all` and bare `transition` MUST NOT be used.
- **Every translate, scale, blur and spin MUST have a `prefers-reduced-motion` opt-out.** Colour and opacity fades may stay. Spinners show one still frame.
- Nothing bounces in product UI. Springs are critically damped.

#### 3.10.3 Motion per element

The recipe numbers refer to the transitions-dev skill (section 16.4.1).

| Element | Motion | transitions-dev recipe |
| --- | --- | --- |
| Menu, select, popover | Origin-aware scale from 0.97 plus fade: open `fast`, close `quick` | 05 menu dropdown |
| Dialog | Centred scale from 0.96 plus fade, with the scrim fading in step: open `fast`, close `quick` | 06 modal |
| Sheet / drawer | Slide from its edge: open `slow`, close `medium` | 07 panel reveal |
| Sidebar collapse | None (snap) | — |
| Segmented control / tabs indicator | Sliding pill, `fast`; no transition on first paint | 16 tabs sliding |
| Tooltip | `quick` fade after a `micro` delay; instant on the next trigger | 17 tooltip |
| Toast | Rises from the bottom, above any bottom bar; in slower than out | 22 toast |
| Status text swap ("Saved") | Cross-fade with a `micro` distance and a `small` blur | 04 text states swap |
| Field error | One shake, `micro` segments | 12 error state shake |
| Success | Check draw, `very-slow` | 10 success check |
| Accordion | Grid-rows height with a chevron flip, `fast` | 21 accordion |
| Pressable | `scale(0.97)` on `:active`, `quick` | — |
| Content loaded inside a page | Skeleton pulse (linear), then cross-fade with a `small` blur over `slow` | 14 skeleton reveal |

**Signature micro-interactions** (optional, for rare moments and marketing):

- Icon swap: opacity plus scale to 0.25 plus a 4px blur, over 200ms.
- A "live" ping: a ring scales out slightly and fades, every 1.2s. Stops under reduced motion.
- Dashed connector lines flowing in diagrams: 12px per 0.5s, linear. Stops under reduced motion.

---

## 4. Theming and scope

- The system is switched on by one class, `‹SCOPE›`, on `<body>`, plus one import of the token file at the root.
- **Every portalled element** (menus, selects, dialogs, sheets, tooltips, toasts, popovers, command palettes, date pickers, drawers) MUST carry `‹SCOPE›` itself, because portals leave the DOM subtree. A popup that looks unthemed is missing the class. Ways to give it:
  - Menu and select: on the frame they render `asChild`.
  - Dialog: on both overlay and content.
  - Drawer and tooltip: on content.
  - Vendored items that take a prop: `contentClassName="‹SCOPE›"` or `themeClass="‹SCOPE›"`.
- Mount the toaster once, and at most one command palette per page (one ⌘K listener).
- The theme is `‹DEFAULT-THEME›` by default. The other theme is toggled by a class on an ancestor. A person's theme choice (light, dark or system) is stored on their account and applied **before paint**, from a cookie, so the page does not flash (section 6.7).
- Inside the scope, reset `h1`–`h6` and `p` to inherit size and weight in the base layer, so type comes only from tokens.
- **Out-of-app surfaces** (identity-provider login pages, transactional email) MUST use the same look:
  - Login themes copy the default-theme token values: self-hosted fonts, a raised plate on the canvas, sunken 40px fields, the focus shadow (never an outline), one primary button, inset alerts with a status dot, engraved dividers.
  - Email uses the same look in **plain hex**, because mail clients read neither `oklch` nor CSS variables. Keep a small documented hex mirror: canvas, plate, brand, ink, muted ink, hairline. Example from the source system: `#eef3f9` canvas, `#ffffff` plate, `#1d4ed8` brand, `#1e293b` ink, `#475569` muted, `#e2e8f0` hairline.
  - A test SHOULD keep shared values (brand, motion) in step.

---

## 5. Components

### 5.1 Library policy

- **Every control comes from one component directory**, built from `‹COMPONENT-BASE›` and brought up to this standard (section 12.3).
- A screen MUST NOT hand-build a button, field, select, textarea, checkbox, radio, switch, slider, menu, dialog, sheet, popover, tooltip, tab set, badge, table, toast or breadcrumb. It MUST NOT declare a local helper component that re-draws one. Add or extend the shared part instead.
- A convention test MUST fail on raw `<button>`, `<select>`, `<textarea>`, text `<input>`, checkbox, radio or range inputs outside the component directory. File and hidden inputs may stay native.
- Use individual headless packages (for example `@radix-ui/react-dialog`), not meta packages. Components contain no comments, and use the project's class-merge helper. Files are kebab-case with named PascalCase exports.
- **Required props for emphasis:** a part with emphasis takes a required `variant`, and a part with status takes a required `tone`. Emphasis never has a silent default.
- Forms that post, or that tests drive with native selection, SHOULD use a **native select** styled as a field. Rich listboxes use the headless select.
- During a migration, legacy components MAY become **thin adapters** over the new parts, keeping old props. New code never imports or extends an adapter.

### 5.2 Required catalogue

Accordion/Collapsible · Alert · Avatar · Badge (tag, pill, count) · Status label (dot + word) · Breadcrumb · Button · Card (+ header, + inset row) · Checkbox · Code block · Command palette · Date / date-range picker · Dialog · Dropdown menu (items, label, shortcut, checkbox item, radio item, submenu, destructive item) · Empty state · Field (label, hint, error) · Icon tile · Input (incl. search with prefix, password) · Kbd · Label · Native select · Pagination · Popover · Progress · Radio group · Scroll area · Select · Separator (engraved) · Sheet · Sidebar · Skeleton · Slider · Spinner · Switch · Table / data table · Tabs / segmented control · Textarea · Toast · Tooltip.

Section 18 turns this list into a coverage checklist.

### 5.3 Component specifications

**Button**

| Variant | Look |
| --- | --- |
| `primary` | Brand fill, `--primary-foreground` text, `shadow-primary`, optional top sheen. **Once per view** |
| `secondary` | Plate or secondary fill (optionally the raised gradient), `shadow-control`, embossed text |
| `destructive` | `--destructive-solid` fill with white text (or a tint plus `--destructive` text for a quieter level), `shadow-destructive` |
| `ghost` | No fill; muted text; a tint on hover |
| `link` | `--brand-foreground` text, underline on hover, with a pressed state |

- Sizes `xs`/`sm`/`md`/`lg`, plus square icon sizes 24/32/36/40. `pill` shape is optional.
- `loading` keeps the button's width, swaps the label for a spinner and sets `aria-busy`.
- `aria-pressed` renders as a sunken key.

**Badge**

- One tone variable drives fill, text and glow.
- **Tag:** 24px, radius 8, tone at about 8% fill, `text-caption` 550, `shadow-tag`. In dark mode the text MAY carry a soft glow of its tone.
- **Pill:** 20px, fully round, tone at about 20% fill, used for changes such as `+12.4%`.
- **Count:** 20px circle, solid fill, tabular numbers.
- Tones: brand, success, warning, info, destructive, neutral. Typical labels: Draft (brand), Running (success), Scheduled (warning), Synced (info), Paused (destructive), Archived (neutral).
- A *resolving* or animated badge is only for work in flight, never for static status.

**Card / frame**

- A tray (`bg-muted`, radius 16, `p-1`) holds plates (`bg-background`, radius 12, `shadow-card`).
- An optional header rides the tray, with the same 20px inset as the body.
- The plate itself is not a flex or grid container: put layout on an inner element.
- **Stat card:** icon tile and muted title on the top row; a display number with a smaller muted unit; a "from X" caption; and a change pill aligned to the end.
- **Inset row:** a sunken or inset row inside a card (radius 12, `shadow-inset`), with label and description at the start and a control at the end.

**Fields**

- Fields are sunken: field fill, `shadow-sink`, radius 8, 32px by default (36px in dialog forms).
- On focus they show `shadow-focus`. Placeholder text is `--faint-foreground`.
- A field error sets `aria-invalid` and is linked with `aria-describedby` to a hint line that **already exists** (empty when there is no error).
- A search field has a 16px prefix icon.

**Tabs / segmented control**

- A tray list (`shadow-well`, radius 8, 2px padding) with raised active triggers (radius 6).
- Arrow-key navigation. The sliding indicator uses `--ease-smooth-out`. The focus indicator is not clipped.

**Switch**

- A `full` radius track: `--muted` when off, `--primary` when on.
- A 16px thumb with `shadow-thumb` slides on `--ease-smooth-out`. Uses `aria-checked`.

**Checkbox and radio**

- Radius `xs` (checkbox) and `full` (radio), with a 12px mark. Radio groups use arrow keys.
- In tile or chip radio groups, the native radio stays the hit target (invisible full-tile or `sr-only`), so role, name and keyboard stay native.

**Slider**

- A native range underneath, `tabular-nums` on the value, a visible focus shadow (not only a brighter fill), and a reduced-motion path.

**Popups (menu, select, popover)**

- An opaque tray (radius 12–16) holding one plate. Items are radius 8, with a 6px inner gap.
- Labels ride the tray. Separators are engraved.
- A destructive item uses `--destructive` text. A disabled item is 50% opacity.

**Dialog**

- A tray and plate, radius 16, `shadow-dialog`, over the `--overlay` scrim.
- `title` is required. The description is at most one line (about 45 characters at 390px).
- Focus trap, Escape, overlay click and focus return are required. A form dialog focuses its first field.
- The close button is an `icon-sm` (32px) ghost button.
- All dialog headers in the product have the same height.

**Sheet**

- A dialog anchored to an edge. Phones use bottom sheets with `3xl` top corners.

**Tooltip**

- Radius 8, `text-caption`, high contrast, with a delay.
- It never holds the only copy of essential information.

**Toast**

- A single elevated card (`--popover`, radius 12, `shadow-popover`, about 25rem wide) with a fixed 20px icon slot and 18px glyphs.
- Toasts with an action, and error toasts, persist until dismissed.
- A polite live region. In a promise toast the title must not move when the loader swaps to the result glyph.

**Table**

- A container with radius 12, a ring and a top-edge highlight.
- The header row is 44px, with `text-caption` uppercase labels in `--muted-foreground`.
- Rows are separated by a 2px plate seam or an engraved line, with a hover tint. Column dividers, where used, are engraved.
- Numbers are end-aligned and `tabular-nums`. The same `px-4` inset applies to header and body.
- Long lists are **paged server-side** and searchable (section 6.6).

**Breadcrumb**

- `<nav aria-label="Breadcrumb">`; `aria-current="page"` on the last crumb; `text-body`; a pressed state; logical properties.

**Empty state**

- A `text-title` heading, one line of description, and **exactly one** action.

**Code block**

- `text-body-sm font-mono` on a sunken `--muted` well, with a copy button.

**Skeleton**

- `--muted` bars with a linear pulse. The pulse stops under reduced motion.

**Spinner**

- Only for a single control's work in flight. **Never for a page.** It takes `--brand` as its colour and shows one still frame under reduced motion.

**Avatar**

- Radius `full`. Initials fallback on a neutral fill (or `--brand-2` at a low tint).

### 5.4 Shared class strings

When two parts need the same class list, define it **once** in a shared module and import it. Do not duplicate it across files. The source system's module holds:

| Name | What it is |
| --- | --- |
| `popupTray` | The opaque tray around a menu, select or popover |
| `popupItem` | A popup item: radius 8, hover tint, disabled 50% |
| `popupLabel` | A label that rides the popup tray |
| `popupSeparator` | The engraved separator inside a popup |
| `pressable` | `active:scale-[0.97]` with its reduced-motion opt-out and `quick` timing |
| `iconButton` | The 32px square icon button: radius 8, focus shadow |

### 5.5 State contract (every interactive element)

| State | Requirement |
| --- | --- |
| Hover | Token background or colour shift, `quick` |
| Pressed | `active:scale-[0.97]` with a reduced-motion opt-out (`pressable`). Vendored items may keep their own 0.94–0.98 |
| Focus | `focus-visible` focus shadow, never clipped |
| Disabled | 50% opacity and `pointer-events-none`; `aria-disabled` when it must stay focusable |
| Invalid | `aria-invalid` turns the focus colour destructive; error text linked by `aria-describedby` |
| Selected / on | Expressed by `data-state`, `aria-pressed`, `aria-checked` or `aria-selected`. Never a class toggle alone |
| Loading | Keeps width, shows a spinner, sets `aria-busy` |

States change **colour, shadow or a 0.97 scale only**. They never change padding, border width, height, or a font weight that changes width.

---

## 6. Layout, navigation and page anatomy

### 6.1 Shells

A product has a **small fixed set of shells**, and a page never builds its own frame:

| Shell | For | Regions |
| --- | --- | --- |
| **App shell** | Every signed-in work page | Sidebar · inset panel (page bar + work area) · optional screen panel · bottom bar on phones |
| **Site shell** | Public pages (landing, legal, guide, pricing, the design-system reference) | Header · content · footer |
| **Session shell** | Signed-in steps before a workspace exists (choose account, onboarding, join) | Logo bar · one centred plate |
| **Print shell** | Printable documents | Only the document |

Shells live in **layouts**, never in pages, so navigating swaps only the work area and the shell stays mounted.

### 6.2 App shell anatomy

```
>= 1024px
┌──────────────┬──────────────────────────────────────────────────────────┐
│ ◈ Product  « │ Page bar (56px): Home › Group › Page            [Action] │
│              │ ─────────────────────── engraved ──────────────────────── │
│ Home         │ ┌ Screen panel ┐┌──────────── Work area ────────────────┐ │
│ GROUP        │ │ (optional)   ││ trays and plates, tables, forms       │ │
│  Entry       │ └──────────────┘└───────────────────────────────────────┘ │
│ ──────────   │                                                          │
│ Help · user  │              (inset panel: plate, shadow-raised, radius 12) │
└──────────────┴──────────────────────────────────────────────────────────┘
 sidebar on --canvas
```

- **Sidebar.** Logo and collapse toggle at the top. Groups are **headed sections**, never dropdowns, and one level only. The active entry is a raised plate **and** a brand bar. The foot holds secondary items: a usage or credits line where the product has one, help, locale, the user menu (name, role, account switcher, sign out).
- Widths: expanded about 15rem, collapsed rail about 3.5rem (icons with tooltips). The collapsed state is read from a **cookie on the server**, so the first paint is right. `Ctrl/⌘ B` toggles it. The sidebar does not scroll with the page.
- **Inset panel.** One raised plate filling the rest of the window (a small margin, radius 12). It scrolls, with `scrollbar-gutter: stable`.
- **Page bar.** A fixed-height row (56px), pinned while the page scrolls, with an engraved line below. The breadcrumb is at the start and the page's actions at the end. It MAY take a `below` slot for rows that stay pinned with it (a settings summary bar, a stage strip).
- **Screen panel.** Context for the current screen (history, filters, rules). It is a sunken tray at the start of the inset panel, with its own collapse toggle. Below 1024px it opens as a sheet from a button in the page bar. The sidebar does not collapse by itself when a screen panel is present; the person collapses it, and the choice is remembered.
- Sub-sections of a large area are **sidebar groups**. There is no second navigation column.

### 6.3 Breakpoints

| Width | Sidebar | Screen panel | Bottom bar |
| --- | --- | --- | --- |
| ≥ 1536px | Expanded, or the person's choice | Inline | — |
| 768–1535px | The person's choice (cookie; expanded by default) | Inline from 1024px, sheet below | — |
| < 768px | Hidden; opens as a sheet from "Menu" | Sheet | **Shown**, 64px plus safe area |

**Phone bottom bar:**

- Up to five **labelled** entries in a fixed order per role. The last one is **Menu**, which opens the sidebar as a start-side sheet, with the account switcher and help at its top.
- It never hides on scroll and never animates.
- It sets `--shell-bottom-inset` (`calc(4rem + env(safe-area-inset-bottom))`). Every bottom-pinned element (composer, toasts, floating buttons) MUST honour it.
- No second bar.
- Define the entries per role in the project document. Pattern: `Home · <most-used task> · <second task> · <third task> · Menu`. Example from the source system: a pupil gets `Home · Chat · Create · Library · Menu`, an administrator `Home · People · Monitoring · Chat · Menu`.
- A full-screen task view (a chat or an editor) MAY replace the bottom bar on a phone with a menu button in its top bar. Record that as a decision.

### 6.4 Page anatomy: breadcrumbs, not headers

- There is **no page title block and no subtitle.** A page's location is its **breadcrumb**: `Area home › Group › Page › detail…`.
- The **last crumb is the page's only `<h1>`**. Earlier crumbs are links that keep the query that brought the person there, so **the breadcrumb is the back control** and pages carry no separate Back links.
- Guidance a subtitle would have given goes where it is needed: an empty state, a field hint or an alert.
- **Actions sit at the top end of the page bar** (top right in LTR, top left in RTL): at most one `primary`, then `secondary`/`ghost`, then a `⋯` overflow menu. Form submits stay at the end of the form's own footer.
- Page-level tabs sit at the top of the work area, directly under the page bar, as link-tabs with the URL as the source of truth.

### 6.5 Navigation registry

- **One menu registry** drives the sidebar, bottom bar, menu sheet, breadcrumbs and section groups. A new screen is a registry entry, a label in every locale and an icon name. It is never a shell edit.
- An entry that needs a feature, permission or mode carries that requirement, and the menu builder drops it when the person lacks it, everywhere at once (sidebar, bottom bar, breadcrumb). If the permission source cannot be reached, the entry **shows**: navigation never depends on a remote check.
- **Navigation never grants anything.** Every page and every server data function MUST enforce its own authorization. Layouts are not an authorization boundary. A page reached by a direct link to a disabled feature shows a calm "turned off" page with one action.
- Links between areas use the target area's own path, never a hard-coded one from another area.
- **Help lives inside the app.** Each area's menu ends with Help, which shows that area's guide inside the app shell. A public guide MAY exist as well.

### 6.6 Lists and data screens

- Lists are **compact, searchable, filterable and consistent**: a data table, a search field (find by typing), filters as controls in a toolbar, and server-side paging (`?page=`, `?q=`). **The URL is the single source of truth** for filter state.
- Long lists of people, events or records MUST be paged on the server. They are never rendered in full. People are found by **typing**, never by scrolling a list of everyone.
- Create, edit, details and list screens of one object share layout, field order, labels and actions.
- Details pages put everything about one object on one page (tabs if needed). Lists do not carry inline editing controls in rows.
- Save feedback uses a reserved inline status slot beside the button, with a double-submit guard. A destructive action asks for confirmation through a dialog component, never `window.confirm`.

### 6.7 Personal preferences (optional patterns)

- **Reading options**, stored on the person's account and applied before paint from a cookie: theme (light, dark, system), Easy read (section 3.5.3) and the accessibility font (section 3.5.1). The account value is copied back into the cookie when they differ.
- **First-steps checklist** on a home page: at most four steps, each a link, each tick read from data that already exists (never a stored count). It has a fixed height before its data arrives, hides once complete, and dismissing it is stored on the account, so it stays dismissed on every device.

---

## 7. Stability: no layout shift and loading

### 7.1 No-layout-shift rules (MUST)

1. **Fixed chrome.** Sidebar and rail widths, page bar height, bottom bar height and panel margins are constants. The sidebar state comes from the server.
2. **Reserve before you fill.** Every region that loads later has its final size first: fixed row heights, `min-h` equal to the skeleton's, `aspect-*` on every image and chart, `tabular-nums` on changing numbers, fixed-width count badges.
3. **Messages never push.** Save confirmations use a reserved slot. Transient results use a toast. Field errors appear in a hint line that already exists.
4. **Nothing appears above content after load.** Data-dependent banners render on the server or in a reserved slot.
5. **Stable scroll.** `scrollbar-gutter: stable`; shells live in layouts.
6. **Fonts** are metric-matched, so a late font never reflows text.
7. **Interaction never resizes** (section 5.5).

### 7.2 Loading

- Every route segment that fetches data has a loading state that **renders the page's own layout**. That means the same page bar (real breadcrumb text where known, a skeleton crumb where not, the action slot reserved at the button's width), the same grid, and the same number of cards, rows and columns at the same heights.
- Skeletons are built **from the components**. Each data component exports a skeleton twin drawn from the same layout code (`PeopleTable` / `PeopleTableSkeleton`). A skeleton is never a generic grey block.
- A shared page skeleton MAY pick its body from a small set of **page kinds** (home, chat, table, dashboard, form, cards, detail) and the page's width. A page that fits none adds a kind or its own twin.
- A route's skeleton is replaced **without a fade**. Content loaded *inside* an already-shown page uses the skeleton-reveal motion.
- **Never a spinner for a page.**

### 7.3 Empty, error and edge states

- Every empty state has a heading, one line and **exactly one** action.
- Every failure says **what to do next**, in plain words. Never "Something went wrong" alone. Never raw codes or SDK messages.
- Errors that need a person's fix (expired key, no credit, permission off) say so plainly and name who can fix it.

---

## 8. Content and copy

- **Sentence case**, short labels, plain words. Avoid jargon a non-specialist would not use.
- Verbs on buttons ("Save changes", "Invite people"). Never "OK" or "Submit" alone.
- One term per concept across the product, and a glossary in the project document for ambiguous terms.
- No verbose helper paragraphs. One line, placed where it is needed.
- Numbers, dates and currency use **named locale formats** defined in one place. Never ad-hoc formatting.
- Sample and demo data is neutral and realistic ("Welcome series", "Re-engagement", "Head of Growth"). No real names.

---

## 9. Accessibility (WCAG 2.1 AA minimum)

- **Landmarks:** a skip link first in the document; `nav[aria-label="Main"]`; `nav[aria-label="Breadcrumb"]`; `main#main`.
- **One `<h1>` per page.** Headings in the work area start at `<h2>` and never skip levels.
- **Semantic elements:** clickable things are `<button>` or `<a>`. Never `div onClick` or `li role="button"`.
- **Keyboard:** every pointer interaction has a keyboard path. Tab order follows reading order. Escape closes every popup, and focus returns to its trigger. Composite widgets (tabs, radio groups, menus, trees) follow the ARIA Authoring Practices key patterns.
- **Names:** every control has a visible label or an `aria-label` that matches its visible words.
- **Colour:** never the only carrier of meaning (dot plus word, icon plus label). Contrast is measured (section 3.1.4).
- **Reflow:** at 320px width and 200% zoom, content reflows with no horizontal scroll and nothing clipped.
- **Reduced motion** is honoured everywhere (section 3.10.2).
- **Live regions:** toasts and inline status are polite. Errors that block are assertive.
- **Hidden content is inert:** a collapsed panel or drop zone sets `inert`, so Tab cannot reach controls inside it.
- **Automated a11y sweep:** every page MUST be listed in an automated accessibility test (for example axe via the end-to-end runner), and a test MUST fail when a new page is not listed.

---

## 10. Internationalization and direction

- **Every user-facing string** lives in the message catalogue for **every** locale in `‹LOCALES›`, added in the same change. A test SHOULD fail on a key that is missing in any locale.
- **Logical properties only** (`ms/me/ps/pe/start/end`, `text-start`). The sidebar sits on the **start** side and actions on the **end** side, so both mirror in RTL.
- Directional icons mirror in RTL. Keyboard arrows follow the visual direction.
- Per-script font families are set at the root. User-generated text uses `dir="auto"`.
- End-to-end tests read labels from the catalogue, never hard-coded in one language.
- Screenshots for review are taken in **at least one LTR and one RTL locale** when RTL is supported.

---

## 11. Data visualization

- Series colours come from `--chart-1 … --chart-5` **in fixed order**, derived in Part A.6 (`--chart-1` = brand, `--chart-2` = secondary, `--chart-3` = accent) and checked for colour-blind distinctness. Never reorder them for looks.
- Thin lines (1.5–2px, rounded caps). No 3D, no gradient bars, no drop shadows on marks.
- Gridlines use the hairline token. Axis labels use `text-caption` in `--muted-foreground` with `tabular-nums`. The legend sits at the top end in caption size.
- Every chart has an accessible equivalent (a table or list view, or descriptive text) and a fixed aspect ratio.
- Raw SVG is allowed only in **named, registered chart and diagram files**, listed in a convention test. Every decorative `<svg>` is `aria-hidden`, and words are HTML beside it, not SVG text.
- Charts draw on (≥ 400ms) only on first paint, with a reduced-motion path. Data drawings are deterministic: the same data always draws the same picture (no force simulation).

---

## 12. Process

### 12.1 Adding or changing a token

1. Author it in `oklch()`.
2. Add it to **both** theme blocks.
3. Measure every text pair it can form, on its real surface, in both themes.
4. Register any new utility (`text-*`, `font-*`, `shadow-*`) with the class-merge config in the same change.
5. Update the live reference page and the token test.

### 12.2 Adding a component

1. Check the catalogue and the shared directory first. **Extend before you add.**
2. Take the anatomy from the headless base. Rebuild it with scope tokens only; do not import the unstyled original.
3. Reuse shared class strings (section 5.4). Make `variant`/`tone` required where they apply.
4. Popups use the frame look: the popup tray around one plate. Labels and titles ride the tray; content stands on the plate.
5. Implement the full state contract (section 5.5) and keyboard behaviour.
6. Add a section to the live reference page showing every variant, size, tone and state in both themes and both directions.
7. Complete the component definition of done (section 14.1).

### 12.3 Bringing a generated or third-party component up to standard

Run this after every `add` or update of a generated component, before you commit:

1. **Icons:** swap to `‹ICON-SET›` and size them in the primitive.
2. **Packages:** use individual headless packages, and the project's class-merge helper.
3. **Comments:** remove them.
4. **Focus:** replace `ring-*`/`outline-*` with the focus shadow. Remove clipping `overflow-hidden`.
5. **Colour:** replace raw values and palette classes with semantic tokens.
6. **Type:** replace with the type tokens. Remove forced line heights. Map weights to 400/500/550.
7. **Sizes:** map to xs/sm/md/lg. Remove 28px (`h-7`, `size-7`).
8. **Radius:** map by role.
9. **States:** add the full contract.
10. **Motion:** name the properties, use token easing, add reduced-motion opt-outs to every `animate-in`, `zoom-in`, `slide-in`, translate, scale, blur and spin.
11. **Spacing:** 20px panel insets; `px-4` table cells.
12. **Direction:** logical properties.
13. **Merge config:** register any new tokens.
14. **Generator config:** set `components.json` → `iconLibrary` so the next `add` does not import the wrong set.

### 12.4 Copied (vendored) upstream items

If you vendor components from an upstream kit (for example D2 Studio, section 16.3):

1. Copy the item into a dedicated folder (for example `components/d2/<item>/`). Copy demo-only wrapper files only when they are the library itself.
2. Strip comments with an **AST**, not with regex, so JSX text and strings stay intact.
3. Rewrite imports to the vendored folder.
4. Swap icon imports to `‹ICON-SET›`, **aliased to the old name** so the markup does not move (for example `import { DocumentText as FileText } from "<icon-set>"`).
5. Check that the copy transpiles to the same output as the source with comments removed. The only allowed difference is icon imports.
6. Map every prefixed variable the item reads to host tokens in **both** theme blocks.
7. Exclude the folder from lint on purpose. **Do not fix it in place.** A local fix is a fork.

### 12.5 Upstream bug workflow

1. Fix the bug upstream.
2. Re-copy the item (section 12.4).
3. Run the transpile check.
4. Remove the bug from the open-issues log (Appendix D).

### 12.6 Before building any screen

- Inspect existing screens and components for the same pattern, and reuse it.
- Choose the shell, width, breadcrumb, primary action and loading kind before writing markup.
- Use the anti-slop review (section 15) on the plan, not only on the result.

---

## 13. Verification

### 13.1 Automated checks (in CI)

| Check | Fails when |
| --- | --- |
| Token contrast test | Any declared text pair is below its minimum in either theme |
| Token parity test | The light and dark blocks define different token sets; the JS motion mirror differs from the CSS |
| UI convention test | Raw controls outside the component dir; unregistered raw SVG; forbidden icon imports |
| Design token audit | Raw colours, palette classes, off-scale type, sizes, radii or weights in components |
| Locale completeness | A key is missing from any locale |
| A11y coverage | A page is not in the accessibility sweep |
| A11y sweep (e2e) | An axe violation, or a CSP or console violation, on any listed page |
| Lint and build | The project's lint or production build fails |

### 13.2 Static audits (each MUST return nothing in the component and screen directories)

```bash
D="src/components src/app"
grep -rnE "#[0-9a-fA-F]{3,8}\b|rgb\(|hsl\(|\b(bg|text|border)-(white|black)\b|\b(zinc|neutral|gray|slate)-[0-9]" $D
grep -rnE "font-(semibold|bold)|font-\[[0-9]+\]" $D
grep -rnE "text-\[[0-9.]+px\]|\btext-(xs|sm|lg|xl)\b" $D
grep -rnE "rounded-\[[0-9]+px\]|p[xy]?-\[[0-9]+px\]" $D
grep -rnE "transition-all|\btransition\b[^-]" $D
grep -rnE "focus-visible:ring|outline-ring|focus:ring" $D
grep -rnE "\b(pl|pr|ml|mr|left|right)-[0-9]" $D
grep -rnE "\b(h|size)-7\b" $D
grep -rnE "shadow-\[" $D
grep -rnE "duration-600" $D
grep -rnE "from \"radix-ui\"" $D
grep -rnE "<(button|select|textarea)\b" $D --include=*.tsx | grep -v "components/<component-dir>"
# no comments inside the component directory
grep -rnE "//|/\*" src/components/<component-dir> --include=*.tsx --include=*.ts
# every motion class has a reduced-motion opt-out
grep -rnE "zoom-in|slide-in|translate-|scale-|animate-spin|animate-pulse" $D | grep -v "motion-reduce"
# no other icon library (replace the pattern with the sets you do not use)
grep -rnE "from \"(lucide-react|@heroicons/react|@tabler/icons-react)\"" $D
```

### 13.3 Browser checks (with screenshots inspected)

- [ ] 390, 1024 and 1440px, in light and dark, in LTR and RTL: no horizontal scroll, no overlap, nothing clipped.
- [ ] 320px and 200% zoom: content reflows.
- [ ] Keyboard only: Tab reaches every control in order; the focus shadow is visible on each; Escape closes every popup; focus returns to the trigger.
- [ ] Reduced motion on: no translate, scale, blur or spin; spinners are still.
- [ ] Every portalled popup renders with scope tokens.
- [ ] The skeleton-to-content swap moves nothing (screenshot overlay).
- [ ] Toast promise: the title does not move when the loader swaps to the result glyph.
- [ ] Dialog headers are the same height across every dialog.
- [ ] Contrast spot check with a picker: muted text on the plate, each badge tone, status text, toast description.
- [ ] Side by side with the live reference page at 1440 and 390px: same surface feel, same brand discipline, same density.

> **Visual validation is never claimed without screenshots that were actually inspected.**

### 13.4 Sign-off

Use the table in Appendix D before marking a release of the system, or a migration step, done.

---

## 14. Definitions of done

### 14.1 Per component (paste into the pull request)

```markdown
### <Component>
**Structure**
- [ ] In the shared component directory; named export; kebab-case file; no comments
- [ ] `variant` (and `tone` if status) required; shared class strings reused
**Aesthetic**
- [ ] Tray + plate (or one elevated card for toasts); depth from shadow tokens only
- [ ] No flat grey border; separators are seams or engraved lines
- [ ] At most one brand fill in the view; status hues only for status; brand-2 and highlight never act
**Tokens**
- [ ] Semantic tokens only; new tokens in oklch, both themes, contrast measured on the real surface
- [ ] Portalled content carries the scope class
**Type, spacing, size, radius**
- [ ] Type tokens; weights 400/500/550; tabular-nums on changing values
- [ ] 4px grid; 20px panel insets; size on the xs/sm/md/lg scale and matching adjacent field
- [ ] Radius by role; nested = outer − padding
**States and accessibility**
- [ ] Hover, pressed, focus, disabled, invalid, selected, loading
- [ ] Full keyboard path; correct element; aria-label on icon-only; focus not clipped
**Motion and icons**
- [ ] Named properties; token durations and easing; reduced-motion opt-outs
- [ ] One icon set; size from the icon scale; sized by the primitive; RTL mirroring
**Reference**
- [ ] On the live reference page: every variant, size, tone and state; both themes; LTR + RTL
- [ ] Sample content neutral; no real names
```

### 14.2 Per screen

```markdown
- [ ] Inside the correct shell; no page-level frame
- [ ] Breadcrumb complete; last crumb is the only <h1>; no title block or subtitle
- [ ] Actions in the page bar's end slot; at most one primary
- [ ] Only shared components; tokens only
- [ ] Authorization enforced by the page and every data function (not the layout)
- [ ] Loading state mirrors the page region by region; skeleton→content moves nothing
- [ ] No layout shift on load, save, error or hover
- [ ] Empty state with one action; failure states that say what to do
- [ ] Lists paged server-side, searchable, filters in the URL
- [ ] Motion only from the element table, with reduced-motion paths
- [ ] Every string in every locale; logical properties only
- [ ] Listed in the a11y sweep; e2e journeys pass
- [ ] Screenshots at 390 / 1024 / 1440, both themes, LTR + RTL — inspected
```

---

## 15. Anti-slop rules

Generated or hurried UI drifts toward a recognisable "AI look". These rules prevent it.

- **Inspect before you build.** Find the existing pattern for this kind of screen and follow it.
- Enterprise usability first (in the spirit of Microsoft Fluent 2): dense, legible, predictable and keyboard-friendly.
- **Do not add:**
  - card grids wrapping every piece of content, or cards inside cards with no reason;
  - gradients on backgrounds, glowing or neon effects, glassmorphism, decorative blobs;
  - oversized padding, hero sections inside the app, or giant headings on work screens;
  - repetitive identical sections, icon-in-a-circle feature rows, or emoji as icons;
  - verbose explanatory paragraphs, marketing tone in product UI, or exclamation marks;
  - random new colours, fonts, icon sets, component variants or one-off sizes;
  - multiple primary buttons, status colours used as decoration, or the secondary/accent hue used as a second brand;
  - all-caps headlines, or weight 700 in UI components.
- Keep create, edit, details and list screens of one object consistent.
- Preserve functional workflows, permissions, API contracts and navigation when you restyle. A redesign never drops a capability.
- Fix critical functional, accessibility and responsive issues before you declare completion.

---

## 16. Toolchain: fonts, icons, D2 Studio, skills and plugins

The design system is only as consistent as the tools that build it. This section lists the **approved** fonts, icon sets, component registries, and the AI design skills and plugins. It also defines how a project checks for them and installs what is missing.

### 16.1 Approved fonts

Every font MUST be self-hosted (for example through `next/font` or `@fontsource/*`) with metric-matched fallbacks, under an open licence (OFL or Apache-2.0). Fonts are never loaded from a third-party CDN at runtime, because of privacy, CSP and layout shift.

| Role | Default | Approved alternatives | Notes |
| --- | --- | --- | --- |
| UI, Latin | **Inter** (variable, `opsz` axis) | Geist, IBM Plex Sans, Source Sans 3 | One per product. Inter Display (the `opsz` axis) covers display numbers |
| Display numbers | Inter Display (Medium) | Geist (Medium) | Tabular figures are mandatory |
| Arabic | **IBM Plex Sans Arabic** | Noto Sans Arabic, Noto Kufi Arabic | Pair by x-height with the Latin font |
| Hebrew | Noto Sans Hebrew | IBM Plex Sans Hebrew | RTL |
| Devanagari (Hindi) | Noto Sans Devanagari | IBM Plex Sans Devanagari | |
| Tamil / Malayalam | Noto Sans Tamil / Noto Sans Malayalam | — | |
| Urdu | Noto Nastaliq Urdu | Noto Sans Arabic (Naskh style) | Nastaliq needs extra line height |
| Chinese / Japanese / Korean | Noto Sans SC / JP / KR | — | Subset by page; large files |
| Code, logs, keys | **JetBrains Mono** | Geist Mono, IBM Plex Mono | `text-body-sm font-mono` only |
| Accessibility (opt-in) | **Lexend** | Atkinson Hyperlegible | A reading preference, never the default; Latin only |
| Email | System stack: `-apple-system, Segoe UI, Roboto, Arial, sans-serif` | — | Mail clients do not load web fonts reliably |

Rules:

- **At most two UI families** (Latin plus one per script), plus one mono and one opt-in accessibility font.
- Load only the weights in use: 400, 500 and 550 (a variable font covers them all). Marketing headings may add 700.
- Each script's family is set at the root by `:lang()` or a locale class, never per component.

### 16.2 Approved icon sets

Choose **exactly one** and record it as decision D3. Every option here is open-source, tree-shakeable, and ships React components with `currentColor` support.

| Set | Package | Style | Choose when |
| --- | --- | --- | --- |
| **Reicon** (D2 default) | `reicon-react` | Rounded line and solid, consistent 24 grid | Projects on D2 Studio components. The source system's choice |
| Lucide | `lucide-react` | Line, 24 grid, 1,500+ glyphs | The shadcn default; the widest coverage |
| Phosphor | `@phosphor-icons/react` | Six weights, including duotone | You need weights to match a heavier type style |
| Tabler | `@tabler/icons-react` | Line, 24 grid, 5,000+ glyphs | Very broad coverage for admin tools |
| Fluent UI System Icons | `@fluentui/react-icons` | Regular and filled | Products aligned to Microsoft Fluent 2 or M365 |
| Material Symbols (Rounded) | `@material-symbols/svg-400` or `react-material-symbols` | Variable fill, weight and grade | Products aligned to Material |
| Heroicons | `@heroicons/react` | Outline, solid and mini (20) | Small sets; Tailwind UI projects |
| Radix Icons | `@radix-ui/react-icons` | 15 grid, minimal | Very dense tools. Too small for 20px navigation |

Rules:

- Set the component generator's icon library to the chosen set (`components.json` → `iconLibrary`). If the generator does not support your set, replace the icons on every `add` (section 12.3).
- A convention test MUST fail on imports from any other icon package. During a migration, the outgoing set MAY be allowed in listed folders only.
- Brand and social logos are not icons. Keep them in one registered file with the raw-SVG exception (section 11).
- When a glyph is missing, **do not mix in another set**. Draw it on the same grid and stroke, and add it to a local `icons/` module.

### 16.3 D2 Studio (component registry)

D2 Studio Pro is the source of the machined component kit (frames, machined fields and switches, data tables, date ranges, command palette, account navigation, spinners, slab buttons, scrub slider, progress bar, tiles). It is distributed as a **shadcn registry**.

**Connect it** (in `components.json`):

```json
{
  "registries": {
    "@d2": {
      "url": "https://pro.d2studio.dev/r/{name}.json",
      "headers": { "Authorization": "Bearer ${D2_TOKEN}" }
    }
  }
}
```

- `D2_TOKEN` is a **licence secret**. Keep it in the developer's environment or the CI secret store. It MUST NOT be committed, logged or put in `.env.example` with a value.
- Without a token the project still works. It uses the rebuilt parts in its own component directory, and nothing at runtime depends on the registry.

**Use it:**

1. Add an item: `pnpm dlx shadcn@latest add @d2/<item>` (or `npx shadcn@latest add @d2/<item>`).
2. Vendor it by section 12.4: its own folder, comments stripped with an AST, icons swapped and aliased, and every prefixed variable (`--d2an-*`, `--d2dr-*`, `--d2dt-*`, `--mf-*`, `--ms-*`) mapped to host tokens in **both** theme blocks.
3. Exclude the vendored folder from lint. **Never fix it in place**: fix upstream, then re-copy.
4. Screens never import vendored items directly. Wrap them in the shared component directory, so the shared part owns `variant`, `tone`, sizes and states.
5. Add the item to the live reference page in both themes.

**When to use D2 Studio, and when plain shadcn:**

| Need | Use |
| --- | --- |
| Standard controls (button, field, select, dialog, menu, tabs, table, toast) | shadcn base, brought to standard (section 12.3) |
| Signature machined pieces (tray/plate frame, machined fields and switch, slab button, scrub slider, pixel spinner, data table with status labels, date range, command palette, account navigation) | D2 Studio item, vendored |
| Charts | The project's chart registry or library (`pick-ui-library` skill), themed with `--chart-*` |

Other registries (for example a chart registry) follow the same rules: namespace them in `components.json`, vendor them, map their tokens, and record them in the decision register.

### 16.4 AI design skills and plugins

These Claude Code skills and plugins carry the craft rules this system is built on. Each one is **Required**, **Recommended** or **Optional** for UI work in an adopting project.

#### 16.4.1 Skills

| Skill | Tier | Use it for | Load it when |
| --- | --- | --- | --- |
| **transitions-dev** | Required | Production CSS transitions and the motion-token scale (section 3.10): menus, modals, panels, tabs, tooltips, toasts, skeleton reveal, success check | Before writing any motion |
| **emil-design-eng** | Required | Emil Kowalski's design-engineering judgement: should it animate, frequency rules, easing, origin-aware popovers, polish details | Before any UI work |
| **anti-ai-slop** | Required | Fluent 2-style enterprise restraint, and an audit checklist against AI-slop patterns (section 15) | Creating, redesigning or auditing any page |
| **transitions-polish** | Recommended | Tuning existing motion against the token scale: durations, open/close asymmetry, stagger | Reviewing or polishing motion |
| **review-animations** | Recommended | A strict review of motion code against Emil's bar | Reviewing a motion pull request |
| **improve-animations** | Recommended | A read-only motion audit of a whole codebase, with prioritised plans | Before a motion clean-up |
| **find-animation-opportunities** | Optional | Where motion would help, and where it must not be added | Making a flat UI feel alive |
| **animate** | Recommended | Building one animation from scratch, decision by decision | A new, non-standard motion |
| **animation-vocabulary** | Optional | The exact name of an effect you can only describe | Writing a motion brief |
| **apple-design** | Optional | Gesture, spring, sheet and momentum interactions; type optics | Touch-heavy or gesture UI |
| **mobile-native** | Recommended | Making a web app feel native on phones: safe areas, 100vh, tap highlight, input zoom | Any phone layout, PWA, bottom bar or sheet |
| **ask-sonner** | Optional | The Sonner toast library: wiring, promise toasts, theming, stacking | Toast work |
| **pick-ui-library** | Recommended | Choosing a library for a task (charts, OTP, command menu, virtualization) | Before adding a dependency |
| **dataviz** | Recommended | Chart form, colour formula and validator, accessible charts (section 11) | Any chart, KPI tile or dashboard; validating the chart palette in Part A.6 |
| **prototype** | Optional | Several genuinely different versions of a UI piece, behind a picker | Exploring options before you commit |
| **animate-expo** | Optional | Motion in React Native / Expo | Native apps only |
| **find-skills** | Required (bootstrap) | Discovering and installing skills (`npx skills find` / `add`) | When a skill on this list is missing |
| **skill-creator** | Optional | Writing a project skill (for example your own anti-slop or brand skill) | When no published skill fits |

#### 16.4.2 Plugins

| Plugin | Marketplace (GitHub) | Tier | Gives you |
| --- | --- | --- | --- |
| **impeccable** | `pbakaus/impeccable` | Recommended | Design, critique, audit, polish, harden and adapt commands; finish-review and documenter agents that record `DESIGN.md` from the shipped build |
| **ui-ux-pro-max** | `nextlevelbuilder/ui-ux-pro-max-skill` | Recommended | Searchable styles, palettes, font pairings, UX guidelines, chart types and stack guides; design-system, brand and UI-styling sub-skills. Useful for checking the secondary and accent suggestions in Part A.4 |
| **frontend-design** | `anthropics/claude-plugins-official` | Optional | Aesthetic direction for new UI, so it does not read as a templated default |

**Precedence.** Plugins and skills give advice; this document gives rules. When a skill's suggestion conflicts with a MUST here (for example a glassmorphism style from a style catalogue, a font outside section 16.1, a 600 weight, or a palette that uses the secondary hue for buttons), **this document wins**. Record a deliberate exception in the decision register.

#### 16.4.3 Visual verification tools

| Tool | Use |
| --- | --- |
| Claude in Chrome (browser automation) | Screenshots at the widths in section 13.3, console and CSP checks, keyboard walk-throughs |
| Playwright (e2e and axe) | The automated accessibility sweep and journey tests |
| impeccable finish-reviewer / audit | A structured review against the direction and the quality bar |

### 16.5 What to load, by task

| Task | Load before starting |
| --- | --- |
| Bootstrap interview (Part A) | dataviz (chart palette check), ui-ux-pro-max (palette sanity check) |
| New page or screen | emil-design-eng, transitions-dev, anti-ai-slop (plus impeccable for critique) |
| Redesign or visual audit | anti-ai-slop, impeccable (audit/critique), ui-ux-pro-max (guidelines) |
| New component | emil-design-eng, transitions-dev, ui-ux-pro-max (design-system) |
| Motion work | transitions-dev, then animate or transitions-polish; review-animations before merge |
| Codebase motion clean-up | improve-animations, then transitions-polish |
| Phone layout, bottom bar, sheets | mobile-native, transitions-dev |
| Charts and dashboards | dataviz, pick-ui-library |
| Toasts | ask-sonner, transitions-dev |
| New dependency | pick-ui-library |
| Exploring options | prototype, frontend-design |
| Slides and marketing (section 17) | anti-ai-slop, frontend-design |

### 16.6 Check, then install with consent

Agents and developers MUST run this check before UI work in a new project or on a new machine. **Nothing is installed without the person's explicit agreement.**

**1. Check what is present.** A skill is present when `SKILL.md` exists in `~/.claude/skills/<name>/` (user) or `.claude/skills/<name>/` (project). A plugin is present when it is listed in `~/.claude/plugins/installed_plugins.json` or shown by `/plugin`.

```bash
for s in transitions-dev emil-design-eng anti-ai-slop transitions-polish review-animations \
         improve-animations animate mobile-native pick-ui-library dataviz find-skills; do
  if [ -f "$HOME/.claude/skills/$s/SKILL.md" ] || [ -f ".claude/skills/$s/SKILL.md" ]; then
    echo "present  $s"; else echo "MISSING  $s"; fi
done
for p in impeccable ui-ux-pro-max frontend-design; do
  grep -q "\"$p@" "$HOME/.claude/plugins/installed_plugins.json" 2>/dev/null \
    && echo "present  plugin $p" || echo "MISSING  plugin $p"
done
```

**2. Decide, per missing item.** Ask the person, showing the tier and what the item gives:

| Tier | If missing |
| --- | --- |
| Required | Ask to install. If declined, continue **with the fallback rules in this document** (sections 3.10, 15 and 5.5 cover motion, slop and polish), and note "skill X not installed" in the pull request |
| Recommended | Offer to install once. If declined, do not ask again in this project; record the choice in the decision register |
| Optional | Mention it only when the task in section 16.5 needs it |

**3. Install (only after "yes").**

- **Plugins** (inside Claude Code):

  ```text
  /plugin marketplace add pbakaus/impeccable
  /plugin install impeccable@impeccable

  /plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
  /plugin install ui-ux-pro-max@ui-ux-pro-max-skill

  /plugin marketplace add anthropics/claude-plugins-official
  /plugin install frontend-design@claude-plugins-official
  ```

- **Skills** (open skills CLI): search first, check the source and its install count, then add.

  ```bash
  npx skills find transitions-dev
  npx skills add <owner/repo@skill>     # use the exact package the search returns
  npx skills update                     # keep installed skills current
  ```

  Prefer well-known publishers and skills with many installs. Read a skill's `SKILL.md` before first use: a skill is instructions the agent will follow.

- **No published skill fits** (for example a company anti-slop or brand skill): create one with `skill-creator` in `.claude/skills/<name>/SKILL.md`, starting from the relevant section of this document. A valid skill MUST start with YAML frontmatter (`name`, `description`). A file holding only the *request to create* a skill is not a skill.

**4. Share with the team.** Commit project skills under `.claude/skills/`. Declare the plugins in the project's `.claude/settings.json`, so every teammate is offered the same set:

```json
{
  "extraKnownMarketplaces": {
    "impeccable": { "source": { "source": "github", "repo": "pbakaus/impeccable" } },
    "ui-ux-pro-max-skill": { "source": { "source": "github", "repo": "nextlevelbuilder/ui-ux-pro-max-skill" } }
  },
  "enabledPlugins": {
    "impeccable@impeccable": true,
    "ui-ux-pro-max@ui-ux-pro-max-skill": true
  }
}
```

**5. Keep it current.** Review this toolchain list when the design system version changes. Pin plugin versions for release branches, and update them deliberately, not silently.

### 16.7 Project instructions snippet

Add this to the adopting project's `CLAUDE.md` (or equivalent agent instructions), so every session follows the system:

```markdown
## Design system
- Rules: docs/design/machined-ui.md (Machined UI v2.0, unchanged). Project choices: docs/design/design-system.md. Live reference: /design-system.
- Colours: ‹BRAND› is the only action colour (one filled primary per view). ‹BRAND-2› and ‹HIGHLIGHT› are for charts, illustration and decoration only.
- Before UI work load: emil-design-eng, transitions-dev, anti-ai-slop. Motion review: review-animations.
  If a required skill is missing, ask before installing (Machined UI §16.6); if declined, follow the doc's fallback rules.
- Components: shared directory only (shadcn base + D2 Studio items via the @d2 registry; D2_TOKEN never committed).
- Icons: ‹ICON-SET› only. Fonts: ‹LATIN-FONT› + ‹SCRIPT-FONT›, self-hosted.
- Do not claim visual validation without inspected screenshots (390 / 1024 / 1440, both themes, LTR + RTL).
```

---

## 17. Presentations and marketing artefacts

Decks, one-pagers and product visuals use the same system, so they look like the product.

### 17.1 Rules for every artefact

1. Use only the project's tokens. Do not invent colours, radii or shadows.
2. Default to the product's `‹DEFAULT-THEME›`. Use the other theme only for print, or when asked.
3. One brand fill per slide: the hero number or the main call to action. `--brand-2` and `--highlight` may decorate; they never fill large areas.
4. Status colours only for status. At most two on one slide.
5. Show depth with the elevation recipes. A visible border line is almost always wrong; the exception is the engraved divider.
6. Sentence case. No all-caps headlines. Neutral sample content; never real customer, company or person names.
7. Generous whitespace around compact, product-density components.

### 17.2 Slide format (1920×1080)

- 120px outer margin, a 12-column grid with 32px gutters, at least 64px between content groups.

| Role | Size | Style |
| --- | --- | --- |
| Hero title | 96–120px | Display Medium or Bold, tracking −0.03em, line height 0.92 |
| Slide title | 56–64px | Bold, tracking −0.03em |
| Eyebrow | 20px | 550, `--brand-foreground`, sentence case |
| Big number | 140–200px | Display Medium, tabular, `--foreground`; the unit at 40% size in `--muted-foreground` |
| Body | 28–32px | 500, `--muted-foreground`, line height 1.35, max about 40em |
| Caption / source | 18–20px | 550, `--faint-foreground` |

- Motion on slides: fade or rise-in (16px) entrances only, ease-out, 400–600ms, 60ms stagger. No spins, bounces or zooms.
- **Footer** on every slide: the logo mark at 24px, the deck title in caption style and the page number in `--faint-foreground`, separated by an engraved divider.

### 17.3 Slide templates

Build each in the default theme. Make an other-theme variant of the title, chart and closing slides only.

1. **Title:** canvas background; logo mark at the top start; hero title; a one-line lead in `--muted-foreground`; a small brand tag badge ("Product update").
2. **Section divider:** a large section number in `--faint-foreground`, a slide title, and a full-width engraved divider.
3. **Statement:** one sentence at 72px, one key phrase in `--foreground` and the rest in `--muted-foreground`.
4. **Big number / KPI:** one to three stat cards in a row: icon tile, label, display number, change pill.
5. **Chart:** a raised plate with a tray header (title + caption) and a line or bar chart in `--chart-1…5`; legend at the top end.
6. **Comparison:** two cards side by side, each with a tray header and inset rows with switches or badges.
7. **Product screenshot:** a screenshot inside an inset panel with `shadow-dialog` and radius 20, with up to three callout tooltips. A faint brand glow behind it (brand at about 12%, large blur) is the only glow allowed, and only on marketing slides.
8. **Process / workflow:** raised tiles (icon tile + title + tag) linked by 1.5px dashed connectors in the hairline token; the active path in `--brand-foreground`.
9. **Table:** the product table style; five columns at most; status badges; end-aligned numbers.
10. **Quote:** a 56px quote in `--foreground`, attribution in caption style, with a neutral role ("Head of Growth").
11. **Closing / call to action:** a centred title, one primary pill and one secondary pill.

---

## 18. Element coverage checklist

Tick **Built** when the element exists in the shared component directory, and **Meets rules** when it passes section 14.1. A migration counts as done only when every row is ticked twice.

| Built | Meets rules | Element | Acceptance check |
| --- | --- | --- | --- |
| [ ] | [ ] | Button | `variant` required; xs/sm/md/lg + icon sizes; `loading`; `aria-pressed` = sunken key |
| [ ] | [ ] | Icon button | 32px, radius 8, `aria-label` + tooltip, focus shadow |
| [ ] | [ ] | Text link | `<a>`, `--brand-foreground`, underline on hover, pressed state |
| [ ] | [ ] | Input (+ search, password) | 32/36px, radius 8, sink shadow, `aria-invalid` path, `text-base sm:text-body` |
| [ ] | [ ] | Textarea | Same as input |
| [ ] | [ ] | Native select / select | Listbox semantics; height matches the adjacent button; groups, labels, separators, disabled items |
| [ ] | [ ] | Checkbox / radio group | Radius xs / full; 12px mark; arrow keys; `aria-invalid` |
| [ ] | [ ] | Switch | Full radius; thumb on `--ease-smooth-out`; `aria-checked` |
| [ ] | [ ] | Slider | Native range; tabular value; visible focus shadow |
| [ ] | [ ] | Progress | Token colours only |
| [ ] | [ ] | Card / frame (+ header, inset row, stat card) | Tray + plate; plate not a flex/grid container; 20px insets |
| [ ] | [ ] | Icon tile | 40px, radius 12, 22px icon |
| [ ] | [ ] | Badge (tag, pill, count) + status label | `variant` and `tone` required; dot + word on trays |
| [ ] | [ ] | Tabs / segmented control | Well tray; arrow keys; sliding indicator; focus not clipped |
| [ ] | [ ] | Dropdown menu | Items, label, shortcut, checkbox, radio, submenu, destructive; popup tray + plate |
| [ ] | [ ] | Popover | Frame look; scope class on the portal |
| [ ] | [ ] | Dialog | `title` required; one-line description; focus trap, Escape, overlay close, focus return |
| [ ] | [ ] | Sheet | Edge-anchored; bottom sheet on phones |
| [ ] | [ ] | Tooltip | Delay; reduced-motion; never the only copy |
| [ ] | [ ] | Toast | One card; persistent action/error toasts; polite region |
| [ ] | [ ] | Table / data table | Server paging; tabular end-aligned numbers; same inset in header and body |
| [ ] | [ ] | Pagination | Keeps `?page=` in the URL |
| [ ] | [ ] | Date / date-range picker | No native date input; scope class on the portal |
| [ ] | [ ] | Command palette | One per page |
| [ ] | [ ] | Breadcrumb | `aria-current`; pressed state; logical properties |
| [ ] | [ ] | Sidebar + app shell | Cookie state; active = plate + brand bar; rail with tooltips; bottom bar on phones |
| [ ] | [ ] | Separator | Engraved only |
| [ ] | [ ] | Skeleton | Linear pulse; off under reduced motion; twins per data component |
| [ ] | [ ] | Spinner | Control-level only; still frame under reduced motion |
| [ ] | [ ] | Empty state | Heading, one line, one action |
| [ ] | [ ] | Alert | Inset, status dot + word |
| [ ] | [ ] | Accordion / collapsible | `aria-expanded`; grid-rows height; chevron flip |
| [ ] | [ ] | Scroll area | Keyboard scrollable; visible focus |
| [ ] | [ ] | Code block | Mono on a sunken well; copy button |
| [ ] | [ ] | Avatar | Full radius; initials fallback |
| [ ] | [ ] | Kbd | Radius xs; `text-caption` |
| [ ] | [ ] | Theme toggle / reading options | Toggles the theme class only; applied before paint |

**Migration parity** (when replacing an older system): compare the old reference page and the new one side by side at 1440px and 390px in both themes. Every variant, size and state the old page showed has a counterpart, or is listed as missing above. The only differences are those the decision register settles.

---

## Appendix A — Starter token file

Replace `‹H›` with the primary hue from Part A, and the three brand values with the chosen colours. The neutrals carry a slight tint of the brand hue so the surfaces feel related to it. **Measure** before use (Part A.6). The values shown are the source system's (blue, `‹H›` ≈ 260).

```css
.‹SCOPE› {
  /* surfaces (tinted by the brand hue ‹H›) */
  --canvas: oklch(96.2% 0.01 ‹H›);
  --muted: oklch(93.8% 0.013 ‹H›);                /* tray */
  --background: oklch(100% 0 0);                  /* plate */
  --popover: oklch(100% 0 0);
  --secondary: oklch(98.5% 0.004 ‹H›);
  --secondary-highlight: oklch(100% 0 0);
  /* ink */
  --foreground: oklch(27.9% 0.037 ‹H›);
  --muted-foreground: oklch(27.9% 0.037 ‹H› / 0.72);
  --faint-foreground: oklch(27.9% 0.037 ‹H› / 0.5);
  /* brand */
  --brand: oklch(48.8% 0.217 264.4);              /* ‹BRAND› */
  --brand-foreground: var(--brand);
  --primary: var(--brand);
  --primary-foreground: oklch(100% 0 0);
  --focus: var(--brand);
  --ring: var(--focus);
  --brand-2: oklch(54% 0.16 292);                 /* ‹BRAND-2›: charts, illustration, marketing */
  --highlight: oklch(80% 0.15 92);                /* ‹HIGHLIGHT›: decoration only */
  /* status */
  --success: oklch(52.7% 0.137 150.1);
  --info: oklch(52% 0.094 223.1);
  --warning: oklch(55.5% 0.146 49);
  --destructive: oklch(57.7% 0.215 27.3);
  --destructive-solid: oklch(50.5% 0.19 27.5);
  /* charts (fixed order; Part A.6) */
  --chart-1: var(--brand);
  --chart-2: var(--brand-2);
  --chart-3: var(--highlight);
  --chart-4: oklch(55% 0.12 180);
  --chart-5: oklch(58% 0.17 340);
  /* lines and overlay */
  --divider-shade: oklch(27.9% 0.037 ‹H› / 0.1);
  --divider-light: oklch(100% 0 0 / 0.9);
  --overlay: oklch(27.9% 0.037 ‹H› / 0.32);
  /* elevation: ring + drop + top edge */
  --shadow-control: 0 1px 2px oklch(27.9% 0.037 ‹H› / 0.06), 0 0 0 1px oklch(27.9% 0.037 ‹H› / 0.1), inset 0 1px 0 oklch(100% 0 0 / 0.8);
  --shadow-raised: 0 4px 8px oklch(27.9% 0.037 ‹H› / 0.04), 0 0 0 1px oklch(27.9% 0.037 ‹H› / 0.08), inset 0 1px 0 oklch(100% 0 0 / 0.9);
  --shadow-primary: 0 2px 6.5px color-mix(in oklab, var(--brand) 22%, transparent), 0 4px 4px color-mix(in oklab, var(--brand) 18%, transparent), 0 0 0 1px color-mix(in oklab, var(--brand) 60%, black);
  --shadow-card: 0 1px 3px oklch(27.9% 0.037 ‹H› / 0.06), 0 0 0 1px oklch(27.9% 0.037 ‹H› / 0.08), inset 0 1px 0 oklch(100% 0 0 / 0.9);
  --shadow-popover: 0 24px 48px oklch(27.9% 0.037 ‹H› / 0.12), 0 0 0 1px oklch(27.9% 0.037 ‹H› / 0.08);
  --shadow-dialog: 0 32px 64px oklch(27.9% 0.037 ‹H› / 0.18), 0 0 0 1px oklch(27.9% 0.037 ‹H› / 0.08);
  --shadow-well: inset 0 1px 2px oklch(27.9% 0.037 ‹H› / 0.06), inset 0 0 0 1px oklch(27.9% 0.037 ‹H› / 0.04);
  --shadow-sink: inset 0 1px 2px oklch(27.9% 0.037 ‹H› / 0.08), inset 0 0 0 1px oklch(27.9% 0.037 ‹H› / 0.14);
  --shadow-inset: 0 0 0 1px oklch(27.9% 0.037 ‹H› / 0.06), inset 0 1px 0 oklch(100% 0 0 / 0.7);
  --shadow-focus: 0 0 0 2px var(--background), 0 0 0 4px var(--focus);
  --shadow-focus-invalid: 0 0 0 2px var(--background), 0 0 0 4px var(--destructive);
}

.dark .‹SCOPE› {
  --canvas: oklch(16.4% 0.023 ‹H›);
  --muted: oklch(19.7% 0.032 ‹H›);
  --background: oklch(24.4% 0.039 ‹H›);
  --popover: oklch(26.9% 0.042 ‹H›);
  --secondary: oklch(27% 0.035 ‹H›);
  --secondary-highlight: oklch(31% 0.035 ‹H›);
  --foreground: oklch(96.8% 0.007 ‹H›);
  --muted-foreground: oklch(96.8% 0.007 ‹H› / 0.66);
  --faint-foreground: oklch(96.8% 0.007 ‹H› / 0.42);
  --brand: oklch(48.8% 0.217 264.4);
  --brand-foreground: oklch(75.8% 0.118 266.6);   /* L 74–78%, C × 0.55: text on dark */
  --primary: var(--brand);
  --primary-foreground: oklch(100% 0 0);
  --focus: oklch(71.7% 0.14 267.5);               /* L 70–73%, C × 0.6 */
  --ring: var(--focus);
  --brand-2: oklch(72% 0.12 292);
  --highlight: oklch(82% 0.14 92);
  --success: oklch(80% 0.182 151.7);
  --info: oklch(79.7% 0.134 211.5);
  --warning: oklch(83.7% 0.164 84.4);
  --destructive: oklch(63.7% 0.208 25.3);
  --destructive-solid: oklch(50.5% 0.19 27.5);
  --chart-1: var(--brand-foreground);
  --chart-2: var(--brand-2);
  --chart-3: var(--highlight);
  --chart-4: oklch(74% 0.12 180);
  --chart-5: oklch(74% 0.15 340);
  --divider-shade: oklch(0% 0 0 / 0.4);
  --divider-light: oklch(100% 0 0 / 0.05);
  --overlay: oklch(0% 0 0 / 0.55);
  --shadow-control: 0 2px 4px -1px oklch(0% 0 0 / 0.12), 0 0 0 1px oklch(0% 0 0 / 0.4), inset 0 1px 0 oklch(100% 0 0 / 0.04);
  --shadow-raised: 0 0 0 1px oklch(0% 0 0 / 0.6), 0 4px 8px oklch(0% 0 0 / 0.08), 0 2px 4px oklch(0% 0 0 / 0.12), inset 0 1px 0 oklch(100% 0 0 / 0.04);
  --shadow-primary: 0 2px 6.5px color-mix(in oklab, var(--brand) 22%, transparent), 0 4px 4px color-mix(in oklab, var(--brand) 25%, transparent), 0 0 0 1px oklch(0% 0 0 / 0.12);
  --shadow-card: 0 2px 4px oklch(0% 0 0 / 0.16), 0 0 0 1px oklch(0% 0 0 / 0.4), inset 0 1px 0 oklch(100% 0 0 / 0.05);
  --shadow-popover: 0 24px 48px oklch(0% 0 0 / 0.24), 0 10px 18px oklch(0% 0 0 / 0.16), 0 0 0 1px oklch(0% 0 0 / 0.5);
  --shadow-dialog: 0 32px 64px oklch(0% 0 0 / 0.44), 0 12px 24px oklch(0% 0 0 / 0.24), 0 0 0 1px oklch(0% 0 0 / 0.6);
  --shadow-well: inset 0 2px 4px oklch(0% 0 0 / 0.2), 0 0 0 1px oklch(0% 0 0 / 0.3);
  --shadow-sink: inset 0 2px 4px oklch(0% 0 0 / 0.24), inset 0 0 0 1px oklch(100% 0 0 / 0.08);
  --shadow-inset: 0 0 0 1px oklch(0% 0 0 / 0.3), inset 0 0 0 1px oklch(100% 0 0 / 0.04);
}

:root {
  /* radius */
  --radius-xs: 4px; --radius-sm: 6px; --radius-md: 8px; --radius-lg: 10px;
  --radius-xl: 12px; --radius-2xl: 16px; --radius-3xl: 20px;
  /* type: size / line height */
  --text-caption: 12px; --text-caption--line-height: 16px;
  --text-body-sm: 13px; --text-body-sm--line-height: 20px;
  --text-body: 14px;    --text-body--line-height: 20px;
  --text-title: 16px;   --text-title--line-height: 24px;
  --text-heading: 24px; --text-heading--line-height: 32px;
  --text-display: 40px; --text-display--line-height: 48px;
  --font-weight-strong: 550;
  /* motion */
  --duration-stagger: 40ms; --duration-micro: 80ms; --duration-quick: 150ms;
  --duration-fast: 250ms; --duration-medium: 350ms; --duration-slow: 400ms; --duration-very-slow: 500ms;
  --ease-smooth-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-out: ease-out; --ease-in-out: ease-in-out; --ease-linear: linear;
  --distance-micro: 4px; --distance-small: 6px; --distance-base: 8px; --distance-medium: 12px; --distance-large: 30px;
  --scale-large: 0.96; --scale-medium: 0.97; --scale-small: 0.98; --scale-tiny: 0.99;
  --blur-small: 2px; --blur-medium: 3px; --blur-large: 8px;
}
```

`‹H›` is a placeholder in this template only. The filled token file MUST contain numbers, not placeholders.

---

## Appendix B — Decision register (template)

Record every product-specific choice and every resolved conflict here. An entry outranks the generic rules (section 2.2).

| # | Date | Decision | Overrides | Owner | Enforced by |
| --- | --- | --- | --- | --- | --- |
| D1 | | Primary (brand) = `oklch(…)` (hex …); adjusted for contrast: yes/no | §3.1.2 `--brand` | | Token contrast test |
| D2 | | Default theme = light | §4 | | — |
| D3 | | Icon set = … (not the generator's default) | §3.9 | | Convention test |
| D4 | | Accessibility font = … (opt-in only) | §3.5.1 | | — |
| D5 | | Extra accent `…` allowed only for … | §3.1.2 | | Token test |
| D6 | | Mono font = … ; script fonts = … | §16.1 | | Font load check |
| D7 | | D2 Studio registry used: yes/no; other registries: … | §16.3 | | — |
| D8 | | Skills/plugins declined: … (fallback rules apply) | §16.6 | | PR note |
| D9 | | Secondary (`--brand-2`) = `oklch(…)`, harmony …, chosen from: … | Part A.4 | | Token test |
| D10 | | Accent (`--highlight`) = `oklch(…)` or none, harmony …, chosen from: … | Part A.4 | | Token test |
| D11 | | Chart palette `--chart-1…5` = … (colour-blind check passed) | §11 | | dataviz validator |
| … | | | | | |

Conflicts settled in the source system, useful as defaults:

| Topic | Visual brief said | Settled rule |
| --- | --- | --- |
| Icon set | Material Symbols | One project icon set; the generator's default is replaced |
| Weights | 600 on pills and active tabs | 400 / 500 / 550 only |
| Focus | `ring-2` | Focus shadow only |
| Dialog close | 28px | 32px (`icon-sm`); 28 is not a size |
| Popup and toast | Translucent with backdrop blur | Opaque tray + plate; toast is one elevated card |
| Default theme | Dark-first | Per product (`‹DEFAULT-THEME›`); both themes are always complete |
| Page titles | Title + subtitle block | Breadcrumb's last crumb is the `<h1>`; no subtitle |
| Accent colour | Violet everywhere as "brand" | One brand hue for actions; secondary and accent never act |
| Press scale | 0.96 | 0.97 (`pressable`); vendored items may keep 0.94–0.98 |

---

## Appendix C — Project design document template

The agent writes this file as `docs/design/design-system.md` in the new project at the end of Part A. Every `‹slot›` MUST be filled. Sections the product does not need (for example RTL) say "Not used" rather than disappearing.

````markdown
# ‹PRODUCT› — Design System

**Version 1.0 · ‹DATE›** · Built on **Machined UI v2.0** (`docs/design/machined-ui.md`). That file holds the rules; this one holds ‹PRODUCT›'s choices. Where they differ, the decision register below wins.

| Document | Owns |
|---|---|
| `docs/design/machined-ui.md` | The generic rules (unchanged copy) |
| this file | ‹PRODUCT›'s colours, fonts, icons, shells, navigation and decisions |
| `‹TOKEN-FILE-PATH›` | Every colour and elevation value, both themes |
| `‹REFERENCE-ROUTE›` | The live reference page |

## 1. Identity

‹One line: what the product is and who uses it.›

| Attribute | Expression |
|---|---|
| Personality | ‹for example: calm, precise, friendly› |
| Feel | Machined hardware: raised keys, sunken wells, engraved lines |
| Density | Compact product UI (32px controls) |

## 2. Colour

| Role | Token | Light | Dark | Hex (approx.) | Allowed uses |
|---|---|---|---|---|---|
| Primary | `--brand` / `--primary` | ‹oklch› | ‹oklch› | ‹hex› | The one filled action, links (`--brand-foreground`), focus |
| Secondary | `--brand-2` | ‹oklch› | ‹oklch› | ‹hex› | `--chart-2`, illustration, marketing, avatars |
| Accent | `--highlight` | ‹oklch or "none"› | ‹oklch› | ‹hex› | Decoration only, `--chart-3` |

How they were chosen: primary ‹as given / adjusted›; secondary ‹harmony›, chosen from ‹the three options›; accent ‹harmony›, chosen from ‹the three options›.

**Adjusted for contrast:** ‹list each token whose lightness was changed, from → to, and why; or "none"›.

### 2.1 Palette with measured contrast

| Token | Role | Contrast (light / dark) |
|---|---|---|
| `--canvas` | Page behind everything | - |
| `--muted` | Tray | ink ‹x› / ‹y› |
| `--background` | Plate | ink ‹x› / ‹y› |
| `--muted-foreground` | Secondary ink | ‹x› / ‹y› on the plate |
| `--faint-foreground` | Placeholders and decoration only | ‹x› / ‹y› |
| `--brand` | Primary fill | white ‹x› |
| `--brand-foreground` | Brand text | ‹x› / ‹y› |
| `--success`, `--warning`, `--info` | State only | ‹x› / ‹y› |
| `--destructive-solid` | Danger fill | white ‹x› |
| `--focus` | Focus | ‹x› / ‹y› |

### 2.2 Charts

`--chart-1…5` = ‹five values›, in this order. Colour-blind check: ‹passed / adjusted›.

### 2.3 Email hex mirror

Canvas ‹hex› · plate ‹hex› · brand ‹hex› · ink ‹hex› · muted ‹hex› · hairline ‹hex›.

## 3. Type

- Latin: ‹LATIN-FONT› (self-hosted). Scripts: ‹SCRIPT-FONT or "Not used"›. Mono: ‹MONO-FONT›. Accessibility (opt-in): ‹Lexend / none›.
- Scale, weights and rules: Machined UI §3.5, unchanged.

## 4. Icons and components

- Icons: ‹ICON-SET› only (Machined UI §3.9, §16.2).
- Components: ‹COMPONENT-BASE›, in `‹COMPONENT-DIR›`. D2 Studio registry: ‹yes / no›.
- Scope class: `‹SCOPE›` on `<body>` and on every portal.

## 5. Locales and direction

‹LOCALES›. RTL: ‹yes (which) / Not used›.

## 6. Shells and navigation

- Shells used: ‹App / Site / Session / Print›.
- Areas and roles: ‹list›.
- Menu registry: `‹NAV-REGISTRY-PATH›`.
- Phone bottom bar, per role:

| Role | Entries (the last is always Menu) |
|---|---|
| ‹role› | Home · ‹task› · ‹task› · ‹task› · Menu |

## 7. Glossary

| Term | Means | Never call it |
|---|---|---|
| ‹term› | ‹meaning› | ‹avoided synonyms› |

## 8. Checks in CI

Contrast · token parity · UI conventions · design-token audit · locale completeness · a11y coverage + sweep (Machined UI §13.1). Paths: ‹test file paths›.

## 9. Decision register

| # | Date | Decision | Overrides | Owner | Enforced by |
|---|---|---|---|---|---|
| D1 | ‹DATE› | Primary = ‹oklch› (‹hex›) | §3.1.2 | ‹owner› | Token contrast test |
| D2 | ‹DATE› | Default theme = ‹light / dark› | §4 | ‹owner› | — |
| D3 | ‹DATE› | Icon set = ‹ICON-SET› | §3.9 | ‹owner› | Convention test |
| D9 | ‹DATE› | Secondary = ‹oklch›, ‹harmony› | Part A.4 | ‹owner› | Token test |
| D10 | ‹DATE› | Accent = ‹oklch or none›, ‹harmony› | Part A.4 | ‹owner› | Token test |
| … | | | | | |
````

---

## Appendix D — Open issues and sign-off

**Open issues log.** List every known gap in a vendored or shared part, with its fix path (section 12.5). Remove a row when it is fixed upstream and re-copied.

| Item | File | Problem | Rule broken | Fix path |
| --- | --- | --- | --- | --- |
| *Example:* file input | `vendor/file-input.tsx` | Collapsed drop zone is not `inert`; Tab reaches a hidden button | §9 hidden content is inert | Add `inert={!open}` upstream, re-copy |
| *Example:* scrub slider | `vendor/scrub-slider.tsx` | Keyboard focus only brightens the fill | §3.4 focus | Add the focus shadow upstream |

**Accepted gaps** (tracked, not blocking): list rule departures in vendored parts that are accepted for now, for example a hover ramp longer than 150ms or off-scale radii in a copied button family.

**Sign-off**

| Check | Owner | Date |
| --- | --- | --- |
| Part A interview and project document | | |
| Foundations (§3) | | |
| Element coverage (§18) | | |
| Generated and vendored parts (§12.3, §12.4) | | |
| Open issues (Appendix D) | | |
| Verification (§13) | | |

---

## Appendix E — Worked example (the source system)

How the source system filled the slots, as a reference for a first adoption:

| Slot | Value |
| --- | --- |
| `‹PRODUCT›` | A school learning platform |
| `‹BRAND›` | School blue `oklch(48.8% 0.217 264.4)` (white text 6.7:1) |
| `‹BRAND-2›` | Not set separately; charts used fixed series |
| `‹HIGHLIGHT›` | Amber, decoration only, never behind text |
| `‹EXTRA-ACCENTS›` | Coral `--reward`, for pupils' rewards only |
| `‹DEFAULT-THEME›` | Light, with a `.dark` variant |
| `‹SCOPE›` | `we-d2` |
| `‹LATIN-FONT›` / `‹SCRIPT-FONT›` | Inter / IBM Plex Sans Arabic; Lexend as the one opt-in exception |
| `‹ICON-SET›` | `reicon-react` |
| `‹COMPONENT-BASE›` | shadcn/ui (individual Radix packages) plus vendored D2 Studio items |
| `‹LOCALES›` | en, ar (RTL) |
| Shells | App (six areas, one sidebar shell), Site, Session, Print |
| Bottom bar (pupil) | Home · Chat · Create · Library · Menu |

The original visual brief this system grew from was dark-first with an electric violet (`#5016FF`) as its one accent. The settled rules in Appendix B record how it was turned into a light-first, single-brand product system.
