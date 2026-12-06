# Verdant — Gourmet European Restaurant (React + TypeScript + GSAP + Lenis)

Pixel-accurate replication of the Verdant restaurant website across all 13 routes and all 4 responsive breakpoints (`>991px`, `<=991px`, `<=767px`, `<=479px`).

## Stack
- **React 19 + TypeScript 5.7 + Vite 6**
- **React Router v7** (all 13 routes + 404 utility page)
- **GSAP 3 + ScrollTrigger + `@gsap/react`** (hero arch scroll morph, staggered scroll reveals, parallax images, fullscreen menu choreography, slider scale transitions)
- **Lenis** (smooth inertial scrolling synced to `gsap.ticker` and `ScrollTrigger.update`)

## Quick Start
```bash
npm install
npm run dev
```

## Build for Production
```bash
npm run build
npm run preview
```

## Included Routes (All 13 + 404)
- `/` — Home (Hero Arch ScrollTrigger, About Us Parallax, Features, Modular 6-Col Kitchen, Catering Carousel, Blog Preview, Newsletter Footer)
- `/menu` — Menu (Lunch, Dinner, Seafood, Wine)
- `/reservation` — Full-viewport Reservation form
- `/contact` — Full-viewport Contact details
- `/about` — Asymmetric 6-Col About grid, Executive Chef Milo Newman, Careers Parallax, Features
- `/blog` — News & Recipes listing
- `/post/verdant-gourmet-restaurant`
- `/post/elote-style-quinoa-salad`
- `/post/9-best-healthy-chickpea-recipes`
- `/post/fuss-free-all-time-favourites`
- `/template-info/licensing`
- `/template-info/style-guide`
- `/template-info/changelog`
- `*` — 404 Utility Page
# Verdant-Restaurant
