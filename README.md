# EternalBloom

**Flowers that keep on blooming!**
> A digital flower studio for creating illustrated bouquets, exploring botanical meanings, and sharing a personal card through an interactive link.

---

## Overview

**EternalBloom** is a browser-based digital floristry studio built for people who want to send a thoughtful gift without delivery logistics. It brings an eight-flower guide and bouquet builder together with themed stationery and an interactive recipient reveal. Senders choose flowers, write a note, and share a link; recipients can unwrap the arrangement, inspect flower meanings, and save a keepsake. The MVP requires no account, database, or API credentials.

---

## Preview

<div align="center">
  <img width="1920" height="1080" alt="eternalbloom" src="https://github.com/user-attachments/assets/dc077917-126b-4817-9772-5f339f76b8dc" />

  <!-- <img src="public/images/decorative/flower-market-hero.webp" alt="EternalBloom flower market and illustrated bouquet" width="720" /> -->
  <a href="https://eternalbloom-nu.vercel.app/" target="_blank"><strong>🌐 View Live Deployment: https://eternalbloom-nu.vercel.app/</strong></a>
</div>

> **Live Deployment:** [https://eternalbloom-nu.vercel.app/](https://eternalbloom-nu.vercel.app/)
> **Local Development:** Run `npm run dev` and open [http://localhost:3000](http://localhost:3000).

### Product Demo Video



https://github.com/user-attachments/assets/8ebc1dbe-ae45-44d5-92bf-67d8d9493124


<!-- https://www.veed.io/view/82895f55-bad9-4b66-ac4f-264ee384e4b6?panel=share&source=landingPage -->
> *Watch the bouquet take shape as you choose flowers, personalize the card, and share an interactive reveal with a keepsake to save.*
---
---

## Key Features

- **Eight-flower guide:** Search Rose, Peony, Tulip, Daisy, Lily, Orchid, Camellia, and Lotus by name, description, or traditional meaning.
- **Bouquet builder:** Choose up to 24 stems, one of four wraps, and independently shuffle flower placement and greenery.
- **Themed card editor:** Select from four stationery themes, personalize recipient and sender names, and write a note. “Dear” and “Sincerely,” remain fixed; sample wording is placeholder-only.
- **Shareable arrangement link:** Validate and compress the bouquet and card into a URL; copy it, use the device share sheet, or share through WhatsApp.
- **Interactive recipient reveal:** Unwrap the bouquet, inspect individual flowers and their meanings, and read the card.
- **Keepsake and social previews:** Download a 1080 × 1920 PNG keepsake and generate a 1200 × 630 Open Graph image that does not include the personal note.

---

## Tech Stack

| Category | Technologies |
| --- | --- |
| **Framework & Runtime** | [Next.js 14](https://nextjs.org/), [React 18](https://react.dev/) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **Backend / Data** | Next.js App Router and `/api/og`; no external database or persistent backend |
| **Styling & UI** | CSS, [Tailwind CSS](https://tailwindcss.com/), [Framer Motion](https://www.framer.com/motion/), [Lucide React](https://lucide.dev/) |
| **Other Tools** | [Zod](https://zod.dev/) payload validation, [LZ-String](https://github.com/pieroxy/lz-string/) URL compression, browser Canvas keepsake rendering |

---

## Getting Started

### Prerequisites

- **Runtime:** Node.js 18.17 or newer
- **Package manager:** npm
- **Other requirements:** A modern web browser

### Installation

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd eternalbloom
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure environment variables:**

   No environment variables are required for local development. When deploying, set `NEXT_PUBLIC_SITE_URL` to the public site origin so canonical metadata uses the deployed address.

4. **Start the development server:**

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run typecheck
npm run build
npm run start
```

---

## Project Structure

```text
eternalbloom/
├── app/
│   ├── api/og/route.tsx       # Dynamic social preview image
│   ├── open/page.tsx          # Recipient route and share metadata
│   ├── page.tsx               # Landing page
│   ├── layout.tsx             # Root layout and site metadata
│   └── globals.css            # Global styles and responsive design
├── components/
│   ├── site/                  # Header, landing sections, and flower guide
│   ├── studio/                # Flower picker, card editor, review, and sharing
│   ├── reveal/                # Recipient reveal and flower inspection
│   ├── bouquet-art.tsx        # Shared bouquet illustration composition
│   └── botanical-flower.tsx   # Flower artwork component
├── lib/
│   ├── botanical.ts           # Flower meanings, categories, and wrapping styles
│   ├── bouquet-layout.ts      # Deterministic flower and greenery placement
│   ├── bouquet-schema.ts      # Share payload validation
│   ├── bouquet-codec.ts       # URL payload encoding and decoding
│   └── poster.ts              # Keepsake image rendering and download
├── public/images/             # Flower and decorative artwork
├── docs/                      # Product, design, and architecture documentation
├── package.json               # Dependencies and npm scripts
└── README.md                  # Project overview and quick start
```

---

## How It Works

```mermaid
flowchart TD
    A[Choose flowers and wrapping] --> B[Write and style the card]
    B --> C[Validate and compress bouquet data]
    C --> D[Create shareable URL]
    D --> E[Send by copy, device share, or WhatsApp]
    E --> F[Recipient opens the link]
    F --> G{Is the bouquet payload valid?}
    G -- Yes --> H[Unwrap and reveal the bouquet]
    H --> I[Inspect flower meanings and read the card]
    I --> J[Save a keepsake poster]
    G -- No --> K[Show recovery page and link to the studio]
```

1. **Choose and compose:** The sender selects flowers and wrapping, then chooses a card theme and enters any names or note they want to include.
2. **Validate and encode:** Zod validates the bouquet data, and LZ-String compresses it into a URL query value. The app does not store bouquets in a database.
3. **Share and open:** The recipient opens `/open?b=…`. Invalid or incomplete payloads show a recovery page instead of a blank screen.
4. **Reveal and keep:** The recipient opens the arrangement, inspects flowers, reads the note, and can download a keepsake poster.

Anyone with the full share link can view its bouquet and card contents while the deployed site is available. Links are not private or revocable short links.

---

## Future Improvements

- **Freemium Consumer Micro-Transactions:** Keep the core eight flowers and four card styles free, with a possible $1.99 option for seasonal limited-edition blooms such as cherry blossoms in spring or poinsettias in winter, custom calligraphed wax seals, or charity-partnered bouquets that support real tree planting.
- **B2B Workplace Appreciation Tool (Slack / MS Teams Integration):** Package EternalBloom as a Slack app (for example, `/bouquet @sarah for crushing the Q3 launch!`) so remote teams can send peer-to-peer recognition bouquets with small gift cards.
- **Online-to-Offline (O2O) Local Florist Bridge:** Add a “Turn this into a real bouquet” action on creator and recipient screens that sends the selected flower recipe to a local florist partner for physical delivery.

---

## Author & License

- **Project:** EternalBloom — digital floristry studio and floriography guide
- **License:** Private / Proprietary
