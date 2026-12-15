# Case Notes design system

Version 2.0, 2026-12-15. The current interface follows the clean, light portal reference supplied by the user. The original [Machined UI requirements](machined-ui.md) remain in the repository as background guidance; the portal direction is the current product choice.

## Identity

Case Notes is a browser-specific case record and investigative assistant workspace. The interface is clear, compact, and task focused. Its original document-and-search logo is in frontend/public/brand-mark.svg and frontend/app/icon.svg.

## Visual language

- A blue global bar, white navigation, and pale grey work area establish the application frame.
- Blue identifies primary actions and active navigation. Status colors are reserved for case state.
- Cases appear in a searchable, filterable table; editing opens a focused side panel.
- The assistant has a dedicated workspace view, with a message history and composer.
- Narrow screens use a navigation drawer and stacked case rows.
- All visible commands have real actions: search, filter, sort, refresh, CSV export, create, edit, delete, chat export, and chat clear.

## Tokens

The current palette is in frontend/app/tokens.css. The primary blue is #0078d4, with #005a9e for hover and dark blue text. Canvas is #f6f7f9 and surface is white. The previous navy and violet palette was replaced at the user's request.

## Implementation notes

The application remains Next.js in JavaScript and retains its FastAPI and Supabase data flows. Lucide supplies interface icons; the Case Notes logo is an original SVG. No Microsoft branding or product names appear in the app. The interface uses visible focus indicators, text labels for status, and reduced-motion styles.
