# EternalBloom Technical Architecture

## 1. Runtime

- Next.js 14 App Router with React 18 and TypeScript strict mode.
- Tailwind CSS is configured for reusable project tokens; complex page presentation is documented in `app/globals.css`.
- Framer Motion provides state transitions.
- Lucide React supplies interface icons.
- Zod validates all shared bouquet payloads.
- LZ-String compresses the JSON bouquet state into an encoded URL segment.
- Canvas APIs render the 1080 by 1920 keepsake poster from the same generated images used by the page.
- `next/og` renders dynamic Open Graph preview images.

## 2. Directory Map

```text
app/
  api/og/route.tsx              Dynamic social preview image
  open/page.tsx                 Recipient route and dynamic metadata
  globals.css                   Current responsive visual system
  layout.tsx                    Root metadata and document shell
  page.tsx                      Landing page composition
components/
  site/                         Header, hero, how-it-works, flower guide, footer
  studio/                       Picker, card composer, letter copy, delivery, share dialog, studio state
  reveal/                       Recipient unwrapping and inspection experience
  ui/                           Shared action controls
  botanical-flower.tsx          Reusable generated flower image view
  bouquet-art.tsx               Deterministic arrangement scene from image assets
lib/
  botanical.ts                  Eight canonical flowers, contexts, and wrapping options
  bouquet-layout.ts             Pure deterministic composition math
  bouquet-schema.ts             Zod payload validation
  bouquet-codec.ts              URL compression and defensive decoding
  poster.ts                     Browser-generated 9:16 PNG keepsake
public/images/
  decorative/                   Hero, approved arrangement-step artwork, wrap, and envelope
  flowers/                      Eight optimized transparent flower illustrations
docs/                           Product, design, architecture, and agent instructions
```

## 3. Routes and Rendering

### `/`

Server-rendered landing sections assemble `SiteHeader`, `LandingHero`, `HowItWorks`, `FlowerLibrary`, and the client-side `Studio`. The library search and studio controls are client-side state. Artwork is local WebP, except the approved PNG illustration for the “Build your arrangement” step.

### `/open?b=<payload>`

`app/open/page.tsx` decodes the query value on the server and passes a validated payload into `OpenExperience`. Invalid, missing, overlong, or malformed data renders the recovery screen. The recipient page displays the wrapped flower arrangement, staged reveal, note, botanical receipt, keepsake export, and “create your own” action.

The route generates public Open Graph and Twitter metadata. It does not put the personal note into link-preview text.

### `/api/og?b=<payload>`

Returns a 1200 by 630 share image. The image uses the same market-and-bouquet artwork as the landing page and may display the recipient name and stem count. It never displays the personal card message.

## 4. Bouquet Payload

The payload is versioned so the share format can evolve.

```ts
type BouquetPayload = {
  version: 1;
  wrapping: 'kraft' | 'silk' | 'lace' | 'midnight';
  flowers: Array<{
    id: 'rose' | 'peony' | 'tulip' | 'daisy' | 'lily' | 'orchid' | 'camellia' | 'lotus';
    count: number;
  }>;
  card: {
    recipient: string;
    sender: string;
    message: string;
    theme: 'elegant' | 'vintage' | 'midnight' | 'botanical';
    date: string;
  };
  seed: number;
  greenerySeed?: number; // optional for compatibility with existing version-1 links
};
```

Zod limits each flower count to 1–24, total flowers to 24, one entry per species, names to 40 characters, and the message to 400 characters. Unknown payload keys are rejected.

## 5. Share Encoding and Persistence Model

1. Validate the in-memory payload with `BouquetPayloadSchema`.
2. Serialize it as compact JSON.
3. Encode it with `compressToEncodedURIComponent`.
4. Link to the same public host at `/open?b=...`.
5. Decode defensively with `decompressFromEncodedURIComponent` and validate again before render.

The MVP is self-contained and does not need a database or login. Link content is visible to anyone who receives the link. Links are not short or revocable, and they remain usable only while the deployed host and domain remain available. A persistent storage service is a separate future capability for revocable IDs, analytics, or message updates.

## 6. Deterministic Arrangement

`lib/bouquet-layout.ts` computes a compact bounded fanned spread, per-stem vertical variation, angle variation, and depth order. The full plant illustrations stay within the wrap's overall width, while the raised paper-wrap layer overlaps the lower stems. The arrangement seed changes the flower composition; the independent greenery seed varies offsets and stem angles. Both are serialized, so creator, recipient, and keepsake views agree. The optional greenery seed falls back to `17` for older version-1 links. `BouquetArt` places the existing transparent WebP species assets around the existing paper-wrapper cutout. Do not duplicate this math in page components.

The picker derives both count badges and selected-variety chips from the same flower-count map held in `Studio`. The “Build your arrangement” step uses the approved static artwork at `public/images/decorative/arrangement-step.png`; it does not reuse the live studio layout math. Card reading markup is shared through `components/studio/letter-copy.tsx`; the “Dear” and “Sincerely,” labels are fixed in both editor and read-only views. “Beloved,” “Secret Admirer,” and the example message stay as placeholders and do not enter the payload unless entered by the sender.

## 7. Keepsake Renderer

`lib/poster.ts` creates a 1080 by 1920 canvas, paints the selected stationery theme, loads the local WebP flower/wrap assets, lays out the arrangement with the shared bouquet engine, and draws the message, names, date, and watermark. All resources are same-origin to avoid tainted canvas failures. The resulting PNG is downloaded from the browser.

## 8. Configuration and Deployment

- `npm install` installs the locked dependencies.
- `npm run dev` serves the local application on port 3000.
- `npm run typecheck` runs TypeScript without emitting files.
- `npm run build` creates the Next.js production build.
- `NEXT_PUBLIC_SITE_URL` should be set to the canonical public origin when deployed so metadata uses the real domain.
- Share links use `window.location.origin`, so links created on localhost are local-only and links created on the deployed site use the deployed domain.

## 9. Known Product Boundaries

- No database: a link is the serialized bouquet state.
- No user account or address collection.
- No link revocation or content update after a link is shared.
- The Open Graph image contains generic arrangement context; personal note text remains on the recipient page only.
- Google Fonts are loaded from the stylesheet import with system fallbacks, so offline environments use the fallback fonts.

## Gallery rendering update (2026-12-04)

`components/site/smooth-scroll.tsx` owns Lenis 1.3 with lerp 0.09, wheel multiplier 0.9, native touch and live media preference teardown. `scroll-input.ts` cancels stale momentum before accepting a reversed wheel delta and excludes native/nested interactions. CSS smooth scrolling is disabled. `lib/bouquet-scene.ts` supplies normalized geometry, canonical stem ordering, depth styles, wrap filters and paper clipping to both DOM and canvas. `renderKeepsake` renders before download. Both seeds and the legacy greenery default remain intact.

Development preview uses `.next-dev`; production builds use `.next`. Both are ignored. Next font optimization is disabled to keep builds independent of Google Fonts availability; stylesheet font loading retains fallbacks. Strict TypeScript remains enabled.
