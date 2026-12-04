# Product Requirements Document: EternalBloom

## 1. Product Summary

**Product:** EternalBloom  
**Category:** Consumer social, creative web, digital micro-gifting  
**Core message:** “Flowers that keep on blooming.”  
**Supporting message:** “A little garden for someone you love, wherever they are.”

EternalBloom is a browser-based flower studio. A sender chooses symbolic flowers, arranges a digital bouquet, adds a styled note, and shares an interactive reveal link. A recipient can open the arrangement on a phone or computer, inspect flower meanings, read the note, and save a vertical keepsake image.

The UI should feel broadly useful. It should support a wide range of people and occasions without presenting the product as only for romance, apologies, grief, or any other single category. The visual and verbal idea is that the digital flowers remain in bloom when the shared page is available.

## 2. Problem

Physical flowers can be costly, require a delivery address, and are limited by geography and delivery hours. Common digital alternatives are quick to send but offer little room for curation or a lasting presentation. People who want to choose flowers by meaning also need a clear guide to the symbolism associated with each bloom.

EternalBloom brings selection, botanical context, arrangement, stationery, and sharing into one short browser workflow. It requires no recipient address and no account.

## 3. Users

- Friends and family separated by distance.
- Remote coworkers, teams, and online communities marking a milestone.
- Students and other people who want an accessible, no-shipping-cost gesture.
- People who need to send something immediately, outside florist delivery hours.
- Digital natives who value a thoughtful, shareable web experience.

## 4. Product Goals

1. Let a sender build an arrangement from eight botanical varieties with one to 24 stems.
2. Explain each flower’s traditional meaning and provide neutral ways to browse the guide.
3. Show the bouquet as it changes, including wrapping selection and shuffleable placement.
4. Let a sender compose a note and choose one of four stationery themes.
5. Generate a share link without requiring login or a database.
6. Give recipients an interactive unwrapping, meaning inspection, note, and keepsake export.
7. Keep the interface responsive, accessible, distinctive, and free from template-like visual filler.

## 5. Non-Goals

- Physical flower fulfillment or delivery logistics.
- Mandatory registration, payment, or recipient address collection.
- Multiplayer editing, social feeds, or a full florist marketplace.
- Revocable short links or delivery analytics in the URL-only MVP.

## 6. Canonical Flower Library

| Flower | Meaning shown in the product | Context |
| --- | --- | --- |
| Rose | Affection and devotion | Admiration and care |
| Peony | Prosperity and good fortune | Welcome and abundance |
| Tulip | Fresh beginnings | Seasonal change and new starts |
| Daisy | Joy and simplicity | Bright, informal arrangements |
| Lily | Renewal and calm | Quiet, considered moments |
| Orchid | Admiration and distinction | Unusual form and detail |
| Camellia | Steadfastness and regard | Winter flowering and layered petals |
| Lotus | Resilience and balance | Growth above the water’s surface |

Meanings are guidance, not prescriptive labels. The catalog uses the generated flower artwork stored in `public/images/flowers/` and data in `lib/botanical.ts`.

## 7. Core Features

### F-01: Flower Selection

- Show the eight canonical flowers with their names, illustrations, short descriptions, and traditional meanings.
- Provide accessible minus/plus controls for each flower.
- Show a per-flower count badge on selected artwork and a removable summary chip for each selected variety.
- Enforce a total maximum of 24 stems and a minimum of one stem before advancing.
- Announce quantity changes to assistive technology.
- Provide filters by broad context rather than a romance-first taxonomy.

### F-02: Wrapping and Bouquet Preview

- Offer four wrapping choices: Market kraft, Cloud paper, Garden print, and Evening blue.
- Render the bouquet as a wide, compact fan; constrain each full botanical illustration to the wrap's overall width and overlap the lower stems with the raised paper wrap.
- Keep the preview synchronized with selection, wrapping, arrangement shuffle, and independent greenery shuffle actions.
- Serialize both layout seeds so the recipient and keepsake reproduce the same composition.

### F-03: Card Composer

- Offer Elegant, Vintage, Midnight, and Botanical themes.
- Keep “Dear” and “Sincerely,” as fixed stationery text. Collect the recipient and sender names in the spaces beside/below those salutations.
- Show illustrative sample copy only as the message field placeholder; never include that sample in a shared bouquet unless the sender types it.
- Use “Beloved” for the recipient-name placeholder and “Secret Admirer” for the sender-name placeholder; both remain examples, not prefilled values.
- Update a live stationery preview and show a character counter.

### F-04: Share Link

- Validate the full payload before encoding it.
- Compress the JSON data with LZ-String and build a same-origin `/open?b=` URL.
- Support clipboard copy, native device sharing, and a WhatsApp deep link.
- Show a recovery message if the state is invalid or the encoded payload exceeds the supported link size.

### F-05: Recipient Unwrapping

- Present a sealed arrangement and a clear action to open it.
- Animate the wrapper away and reveal the flower sprites.
- Show the stationery message after the reveal.
- Let recipients tap each flower to inspect its count, name, meaning, and short description.
- Offer a return-to-studio action.

### F-06: Keepsake Export

- Produce a 1080 by 1920 PNG with the arrangement, note, sender, recipient, date, and EternalBloom branding.
- Use the same generated assets as the on-screen arrangement.
- Provide a useful error state if image loading or browser download fails.

### F-07: Share Preview

- Generate dynamic Open Graph and Twitter metadata for the recipient route.
- Render the `/api/og` preview from the generated market-and-bouquet artwork.
- Never include the personal note in public link-preview text or image.

## 8. User Journeys

### Sender

1. Landing hero introduces the lasting-bloom idea and links to creation.
2. “How it works” explains choosing flowers, arranging them, and sharing the link.
3. Flower guide offers searchable entries and neutral category filters.
4. Studio step 1 selects flowers and wrapping while the preview updates.
5. Studio step 2 selects stationery and composes the note.
6. Studio step 3 reviews the arrangement and creates a link.
7. Sender copies the link, uses the device share sheet, or sends via WhatsApp.

### Recipient

1. Opens `/open?b=...` on a phone or computer.
2. Activates the unwrapping control.
3. Inspects individual blooms and their meanings.
4. Reads the styled message.
5. Saves a keepsake image or creates an arrangement of their own.

## 9. Acceptance Criteria

- The creator displays all eight named flowers and all four wrapping styles.
- Selected flower artwork shows its quantity, and a selected-variety summary updates as stems are added or removed.
- Bouquet preview is fan-shaped and horizontal; the arrangement and greenery controls produce separate reproducible variations.
- The flower count cannot fall below zero or exceed 24 stems total.
- Step 2 cannot be reached before at least one flower is selected.
- Card name fields accept at most 40 characters and the message accepts at most 400.
- Valid links reopen the exact flowers, counts, wrap, theme, names, note, arrangement seed, and greenery seed. Older version-1 links without a greenery seed still open using the default foliage seed.
- The card preview, recipient card, and keepsake keep the “Dear” and “Sincerely,” labels fixed and do not treat sample placeholder copy as a sent note.
- The empty recipient and sender fields display “Beloved” and “Secret Admirer” as placeholders only.
- Invalid, truncated, or oversized links show a recovery page rather than a blank screen.
- The unwrapping and inspect controls work with keyboard and touch.
- Reduced-motion preferences disable continuous sway and minimize transitions.
- The keepsake is 1080 by 1920 PNG with legible copy and the actual flower assets.
- The site is usable at 320, 390, 768, 1024, and 1440 CSS pixel widths.
- Marketing copy remains warm but generalized and does not make one occasion or relationship type the sole product use.

## Approved presentation revision (2026-12-04)

The gallery hero and lifelike studio-rendered flower assets replace the illustrated market presentation. Existing creation, meanings, wrapping, stationery, URL sharing and recipient flows remain in scope. Desktop wheel input uses momentum interpolation with immediate reversal; coarse-pointer touch and reduced-motion scrolling stay native. Browser visual and interaction validation is required before accepting the presentation revision as complete.
