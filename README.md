# APU Terminal

3-panel coaching terminal for the APU team — real-time positions, takes, discussion, and research.

Built with Next.js 15, Tailwind CSS, TypeScript.

## Structure

```
┌──────────────────┬──────────────────────┬──────────────────┐
│ Left Sidebar     │ Center Panel         │ Right Sidebar    │
│                  │                      │                  │
│ · Coaches        │ Home → Alpha Feed +  │ · Watchlist      │
│ · Core Portfolio │        Position Board│ · Social Mentions│
│ · Recent Takes   │ Social → Global Chat │ · Market Views   │
│ · Report Bug     │ Alpha → Filtered     │                  │
│                  │         Takes Feed   │                  │
│                  │ Research → Articles   │                  │
│                  │ Positions → Manage   │                  │
│                  │ Report → Screenshot+ │                  │
│                  │         Annotations  │                  │
└──────────────────┴──────────────────────┴──────────────────┘
```

## Pages

| Route | Description |
|---|---|
| `/` | Home — Alpha feed + open positions table |
| `/social` | Global chat with rooms |
| `/alpha` | Filtered takes feed (search, type filtering) |
| `/research` | Articles from Skool + member contributions |
| `/positions` | Manage active positions, view P&L |
| `/report` | Screenshot + annotation bug tracking |

## Getting Started

```bash
npm install
npm run dev
# or
next dev
```

Open [http://localhost:3000](http://localhost:3000).

## Coaches

- solge
- DeFi Mo
- Joni
- James
- Keegan

## Stack

- Next.js 15 (App Router)
- Tailwind CSS
- TypeScript
- lucide-react (icons)

## License

MIT