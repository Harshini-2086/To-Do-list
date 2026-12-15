# Case Notes design system

Version 1.0, 2026-12-15. Based on [Machined UI v2.0](machined-ui.md). This document records the choices for the existing Case Notes application.

## Identity

Case Notes is a browser-specific detective notes workspace with an AI assistant. Its interface is compact, calm, and precise. The default appearance preserves the existing navy theme.

## Color

The implementation is in frontend/app/tokens.css, scoped by .ds-case-notes on the body. A .light variant defines the same tokens.

| Role | Value | Use |
| --- | --- | --- |
| Primary | oklch(47% 0.13 277) | Filled actions, focus hue, links through the brand-foreground token |
| Secondary | oklch(72% 0.10 305) dark; oklch(54% 0.13 305) light | Illustration and future data series only |
| Decorative accent | None | The highlight token is transparent |
| Default theme | Dark navy | Current product preference |

The secondary is the design file's recommended analogous violet. Status uses distinct success, warning, and destructive tokens. The app does not use color alone for status; case badges include a word.

Calculated WCAG luminance contrast ratios: white on primary 7.08:1; foreground on plate 14.9:1 dark and 14.72:1 light; muted foreground on plate 8.16:1 dark and 8.14:1 light; focus against dark plate 6.98:1. No primary lightness adjustment was needed.

## Type, layout, and controls

The UI uses the document's compact type scale, 4px spacing grid, semantic surfaces, raised plates, sunken fields, engraved lines, 32?40px controls, and a two-layer focus ring. The Latin font stack starts with Inter where installed and uses Segoe UI or Arial as fallback. The product has no icon package or shadcn component dependency; its existing small component set remains in plain React and CSS. These are implementation departures from sections 3.5, 3.9, and 5.1 of the source specification.

The desktop view has a sidebar and an inset work area. At narrow widths the sidebar is replaced by a labeled bottom navigation bar. The navigation targets sections on the single page. The case form, filtered list, and assistant keep their existing behaviors.

## Locale and content

English is the only locale. The document's sentence-case labels, actionable empty states, reduced-motion rule, and browser-workspace notice are used. RTL is not used.

## Verification

The Next.js build verifies the application. The page was visually inspected at a desktop viewport. Formal component-catalogue, chart-simulation, and continuous accessibility audits from Machined UI are not yet part of this repository.

## Decisions

| ID | Decision |
| --- | --- |
| D1 | Keep the navy theme; use the navy-hued primary above. |
| D2 | Default to dark, with a complete light token variant. |
| D9 | Use analogous soft violet as secondary, following the recommendation in Part A. |
| D10 | No decorative accent, as selected by the user. |
