# Agent Instructions

## Read First

Read all three project documents before making product changes:

- `PRD.md` for user goals, scope, product flows, and acceptance criteria.
- `DESIGN_SYSTEM.md` for visual tokens, voice, layout, motion, and accessibility.
- `ARCHITECTURE.md` for the current routes, data schema, sharing, and rendering responsibilities.

The root `AGENTS.md` is the entry point for coding agents. These documents describe the current product; do not assume the former cream-and-sage design is still current.

## Product and Writing Rules

- The approved brand line is **“Flowers that keep on blooming.”** The supporting line is **“A little garden for someone you love, wherever they are.”** Keep emotional language gentle and broad. Do not write romance-first or occasion-exclusive marketing copy.
- The product must remain useful for friends, family, classmates, teammates, communities, and casual occasions.
- Keep floriography meanings as a real product feature. Use neutral browsing categories such as Everyday, Celebration, New beginnings, Appreciation, and Peaceful moments.
- Do not invent additional flower species. The canonical set is Rose, Peony, Tulip, Daisy, Lily, Orchid, Camellia, and Lotus.
- Favor concrete interface copy over marketing filler. Do not use AI-generated placeholder copy, unnecessary badges, generic gradients, or repeated panels without a product reason.

## Code Organization

- Use Next.js App Router and TypeScript strict mode.
- Keep pages, product components, botanical data, serialization, poster rendering, assets, and documentation in their established folders.
- Keep components focused and write multi-line JSX with named props and clear types. Do not compact a feature into an unreadable component.
- Use real artwork from `public/images/`. Do not replace botanical assets with CSS flowers, hand-coded SVG art, text glyphs, or emoji.
- Add new components to the feature folder that owns them. Prefer sharing a small component over copying markup between routes.
- Update these project documents whenever user-facing scope, design tokens, routes, payload schema, or deployment behavior changes.

## Product Quality

- Every core action needs an accessible name, visible keyboard focus, and an intentional empty, error, or success state.
- Preserve reduced-motion behavior and make touch targets practical on narrow screens.
- Validate every decoded URL payload with Zod before using it. Keep the graceful recovery route for invalid or incomplete links.
- Shared bouquet links encode data in the URL. Do not describe them as private, revocable, or permanent regardless of domain availability.
- Avoid logging user messages, adding mandatory accounts, or introducing a database unless the product owner asks for persistence.
- Preserve the studio's separate flower-arrangement and greenery shuffle seeds in share payloads; when reading older version-1 links, use the documented default greenery seed.
- Keep “Dear” and “Sincerely,” fixed in the card. Example message wording is a placeholder only and must not be sent as content unless the sender enters it.

## Commands

Run `npm install` after dependency changes. Use `npm run typecheck` and `npm run build` when the environment permits. This repository currently defines TypeScript checking, development, and production build scripts. Do not claim a build or browser review succeeded unless it completed and was actually observed.
