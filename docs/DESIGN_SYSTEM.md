# EternalBloom Design System

## 1. Design Intent

The approved direction is a bright flower-market editorial site: open sky, cloudy paper, a large hand-painted bouquet, and a small amount of amber-red ink. It should feel crafted and practical, with a gentle generalized warmth. Avoid polished dashboard tropes, generic gradients, romance-first messaging, artificial glow, gratuitous floating badges, and repeated cards used only to fill space.

The principal landing message is **“Flowers that keep on blooming.”** The supporting line is **“A little garden for someone you love, wherever they are.”** The hero CTA is **“Create your arrangement.”** The three practical product actions are explained directly below the hero in “How it works.”

## 2. Typography

Use no more than two font families.

| Role | Font | Weight | Usage |
| --- | --- | --- | --- |
| Headings and display | Fredoka | 600 (semibold); 500 for secondary labels | Hero, section headings, flower names, prominent card text |
| Interface and body | Nunito | 400 regular; 600–700 for labels and controls | Paragraphs, controls, descriptions, counters, navigation |

Load Fredoka weights 500/600/700 and Nunito weights 400/500/600/700 through Google Fonts with system fallbacks. Avoid using all caps for long copy. Keep paragraph measure to roughly 65 characters.

## 3. Color Tokens

| Token | Hex | Use |
| --- | --- | --- |
| `cloud-white` | `#FCFBF8` | Main page and stationery surface |
| `cloud-blue` | `#EFF8FC` | Soft secondary surface |
| `sky-blue` | `#B9DFF3` | Brand sky and hero backdrop |
| `sky-blue-deep` | `#6EA9CE` | Active controls and dividers |
| `amber-red` | `#BD432B` | Primary action, selected states, key botanical marks |
| `amber-red-dark` | `#96331F` | Amber-red body labels and stronger text contrast |
| `navy` | `#173653` | Main headings and primary text |
| `navy-soft` | `#345570` | Supporting text and secondary labels |
| `paper-line` | `#D7E2E7` | Dividers and fine borders |
| `leaf` | `#647C63` | Small botanical success/accent states |

Do not use amber-red for small text on white unless the darker token is used. Keep text readable over the hero illustration by using the intentionally open sky area at the left.

## 4. Layout and Component Guidance

### Header

- Compact wordmark on the left; `Arrange`, `Flowers`, and `How it works` navigation on desktop.
- One clear start action. On mobile, hide the secondary links and keep a single creation shortcut.
- The generated rose illustration is the brand mark; do not redraw it with CSS or an inline SVG.

### Landing Hero

- Full-width sky/market illustration with bouquet focal point to the right and text on the quiet sky area to the left.
- Display “Flowers that keep on blooming.” as the single primary heading.
- Follow with the approved short supporting line and one amber-red CTA.
- Do not add “Make a bouquet” or a feature list in the hero. The functional explanation belongs in the following section.

### How It Works

- Three clear steps: choose flowers, build an arrangement, send it anywhere.
- Reuse generated botanical, bouquet, and envelope imagery.
- In the “Build your arrangement” illustration, keep the art component constrained to a centered landscape area, with the complete stem group inside the matching wrap width and the flower heads visible above the wrap. Do not stretch the portrait art across the full card tile.
- Keep descriptions concise and clarify that the note and bouquet travel together through the link.

### Flower Guide

- Show the eight canonical species, their illustration, a plain-language traditional meaning, and one short description.
- Search should match flower name, meaning, description, and category.
- Use neutral categories: Everyday, Celebration, New beginnings, Appreciation, Peaceful moments.

### Studio

- Use a two-column layout on desktop: flower selection and controls on the left, live arrangement preview on the right.
- On narrow screens, present the preview before the selection controls.
- The stem quantity targets should be comfortable touch controls (approximately 40–44 px).
- Show the current count and disabled limits clearly.
- Place a compact count badge over every selected flower illustration and list the selected varieties with quantities as removable chips below the picker.
- Use a compact fan composition in the live preview. Keep the full plant artwork inside the bouquet's overall width and let the raised paper wrap overlap the lower stems to close visible gaps. Keep “Try a new arrangement” and “Change greenery” as separate controls; both update the serialized preview state.
- Keep the three-step progress tracker actionable and announce step changes appropriately.

### Stationery

- Keep stationery surfaces visually distinct with restrained color and border changes for Elegant, Vintage, Midnight, and Botanical.
- Preserve readable contrast and show a live counter.
- Keep “Dear” and “Sincerely,” fixed. The recipient and sender remain editable; sample note copy belongs only in the textarea placeholder and is never sent unless typed.
- Use “Beloved” and “Secret Admirer” as recipient and sender placeholders, respectively. They are examples only and do not become payload values until typed.
- Style the card as a short letter with a generous message area and a right-aligned signature. Use the same reading order in review, recipient, and keepsake views.

### Recipient View

- Place the wrapped arrangement at the center, then move the wrap aside when activated.
- Reveal the note in a clear reading surface below the arrangement.
- Keep the recipient arrangement wide and fanned to match the creator preview; display the note with the fixed greeting and sign-off.
- Flower taps open a botanical receipt that includes variety count and meaning.
- Support touch and keyboard. Honor reduced-motion preferences.

## 5. Artwork and Media

- Hero: `public/images/decorative/flower-market-hero.webp`.
- How it works, Build your arrangement: `public/images/decorative/arrangement-step.png` (approved, centered bouquet artwork).
- Flower specimens: `public/images/flowers/{rose,peony,tulip,daisy,lily,orchid,camellia,lotus}.webp`.
- Wrapping cutout: `public/images/decorative/cloud-paper-wrap.webp`.
- Sharing step: `public/images/decorative/botanical-envelope.webp`.
- Use these assets in responsive `next/image` instances or the documented canvas renderer.
- Do not substitute real botanical assets with gradients, text glyphs, CSS flowers, emoji, or hand-built SVG drawings.
- Keep image crops natural, preserve transparency, and set sizes for the rendered layout.

## 6. Motion

- Use short transitions with an organic ease-out; animate position and opacity only where the action needs feedback.
- Gentle flower sway may run continuously in the creator preview and after recipient reveal.
- When `prefers-reduced-motion: reduce` is set, stop sway and reduce reveal transitions to near-instant fades.
- Avoid parallax, bouncing buttons, and motion that delays core actions.

## 7. Accessibility

- Use semantic headings, `nav`, `main`, `section`, `article`, and form labels.
- Keep all controls keyboard-operable and provide visible focus styles.
- Use descriptive labels on flower steppers and inspection buttons.
- Announce quantity changes, share success, and form errors using live regions.
- Maintain strong text contrast, especially for muted copy and amber-red labels.
- Do not rely on color alone for selected or disabled states.
- Verify mobile overflow and minimum interactive target sizes at 320–390 px widths.

## Approved gallery revision (2026-12-04)

The selected visual target is `design/approved-hero.png`: centered editorial headline, warm cotton surface #F8F6F1, espresso text, Cormorant Garamond and Inter, and a wide bouquet beneath the primary action. This supersedes the sky-market typography, hero, and motion guidance above. Eight individual 800x1200 transparent botanical renders now supply the guide, studio and export. The hero uses `gallery-bouquet.webp`. Paper layering uses registered crops of the existing artwork. Desktop recipient tilt is bounded; reduced-motion and coarse-pointer modes remain native and still.
