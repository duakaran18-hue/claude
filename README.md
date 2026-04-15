# Urban Global — Investor Deck (WIP)

AI-first B2B platform for India's apparel ecosystem. This repo contains an **interactive 18-slide investor pitch deck** built with Vite + React + TypeScript + Tailwind CSS.

Palette: cream paper-stock with premium brown & gold accents. A persistent golden-thread motif runs through every slide and culminates in the woven "URBAN GLOBAL" wordmark on the finale. A condensed 2,000-character brief (for Genspark / other deck generators) is in `docs/deck-brief.md`.

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS (custom palette: cream / bronze / gold / ink / clay)
- Single persistent SVG "Golden Thread" motif that animates across every slide

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Navigation

- `→ / Space` next · `←` previous · `Home / End` jump · `?` help
- Click any progress dot to jump to a slide
- Hash `#1`–`#18` deep-links a slide

## Structure

```
src/
  App.tsx
  deck/
    Deck.tsx           # orchestrator (keyboard nav, progress rail)
    Thread.tsx         # persistent golden-thread SVG layer
    threadPaths.ts     # unique thread path per slide (narrative arc)
    ui/                # SlideFrame, Icon, Primitives, WeavePattern
    slides/            # Slide01..Slide18
```

## Slide arc (thread motif)

1. Title — raw yarn enters from left
2. Problem — tangled/knotted thread
3. Why Now — arc through 4 clusters
4. Intro — thread splits into 3 strands
5. AI Engine — neural pathways
6. How It Works — horizontal flow line
7. GTM — climbing 3-phase path
8. Layers — vertical stitch
9. Business Model — clothesline
10. Traction — upward growth curve
11. Market — tightening funnel
12. Customers — three threads braiding
13. Roadmap — taut timeline with knots
14. Unit Economics — pipe through arrow steps
15. Capital — winding around a bobbin
16. Moat — woven mesh
17. Vision — threads converge into fabric
18. Finale — woven wordmark "URBAN GLOBAL"
