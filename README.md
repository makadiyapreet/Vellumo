# Wall Calendar - Premium Editorial UI

A tactile, print-inspired wall calendar web app built for internship selection review. The interface is designed like a physical premium desk calendar with warm linen tones, paper depth, spiral binding, and month-based visual storytelling.

Live demo: https://your-netlify-site-url.netlify.app

## Features

| Feature | Description |
| --- | --- |
| Linen editorial canvas | Warm gradient page background and physical paper card look |
| Hero month storytelling | Large header image with diagonal geometric overlay and bold month typography |
| Per-month accent system | Accent color, weather, and imagery update for each month |
| Rich date interactions | Click-start + hover-preview + click-end range selection with pill caps |
| Notes panel | Lined notepad UI with red margin line and auto-save |
| Range notes | Separate notes tab appears for selected date ranges |
| Holiday intelligence | Holiday dots in grid plus next-holiday countdown widget |
| Productivity quick-select | This week, this month, next 7 days, weekend selection actions |
| Keyboard-first UX | Full shortcut system for navigation and power usage |
| Year overview modal | 12 mini calendars with quick month jump |
| Confetti feedback | Celebratory animation after range completion |
| URL shareability | Selected date range syncs to URL query params |
| Export + print | Note export and print support for offline planning |
| Mobile-ready | Notes/grid stack layout and swipe month change |
| Theme modes | Light, dark, and auto theme cycle |

## Getting Started

1. Clone the repository:

```bash
git clone <your-repo-url>
cd wall-calendar
```

2. Install dependencies:

```bash
npm install
```

3. Create environment file:

```bash
cp .env.example .env
```

4. Add your Groq key in `.env`:

```env
VITE_GROQ_API_KEY=gsk_your_key_here
```

5. Run development server:

```bash
npm run dev
```

## Architecture Overview

- React + Vite application
- Componentized calendar feature under `src/components/WallCalendar/`
- `useCalendar.js` as state and interaction engine
- CSS Modules for all component styling and visual encapsulation
- `src/data/holidays.js` for holiday lookup and upcoming holiday calculation
- Global design tokens and animations in `src/App.css`

## Design Decisions

- Cormorant Garamond for display hierarchy and editorial month heading
- DM Sans for interface readability and dense information regions
- CSS Modules to keep styling scoped and maintainable
- No UI libraries to preserve custom art direction and tactile aesthetic

## Responsive Strategy

- Desktop: split layout with Notes panel left and Calendar grid right
- Mobile: stacks into vertical sections with touch-friendly spacing
- Header scales with clamp-based typography and reduced hero height
- Month navigation supports swipe gestures on touch devices

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| Left / Right Arrow | Navigate months |
| T | Jump to today |
| Y | Toggle year overview modal |
| D | Cycle theme (light/dark/auto) |
| W | Toggle week numbers |
| P | Print calendar |
| Esc | Clear selection or close modal |
| ? | Toggle keyboard help modal |

## Data Persistence

- Notes are saved in `localStorage` under month and range keys
- Theme preference is persisted (`light`, `dark`, `auto`)
- Sticker selections are stored per date key
- Selected range is synchronized into URL search params (`start`, `end`) for shareable links

## Deploy To Netlify (3 Methods)

### Method 1: Netlify CLI

```bash
npm run build
netlify deploy --prod --dir=dist
```

### Method 2: Git Integration (Recommended)

1. Push project to GitHub.
2. In Netlify, choose Add new site -> Import from Git.
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Add env var: `VITE_GROQ_API_KEY`
6. Deploy.

### Method 3: Drag and Drop

1. Run `npm run build`
2. Open Netlify dashboard -> Add new site -> Deploy manually
3. Drag the generated `dist` folder into Netlify

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run build` | Build production bundle |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run lint checks |
