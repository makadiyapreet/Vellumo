# Tech Stack and Technical Reference

## Stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| Frontend | React 19 | Component-based UI rendering |
| Build Tool | Vite | Fast dev server and optimized production builds |
| Styling | CSS Modules + CSS Variables | Scoped styles and runtime theme accents |
| Date Utilities | date-fns | Date calculations, formatting, and calendar intervals |
| State | React Hooks | Local feature-state and UI control |
| Persistence | localStorage | Notes, stickers, and theme persistence |
| Hosting | Netlify | CDN-backed static deployment |
| Netlify | Hosting | CDN, HTTPS, SPA routing |

## Full Features Table

| Feature | Implementation |
| --- | --- |
| Editorial paper-like UI | Gradient page canvas + shadowed card + texture-like layering |
| Month hero system | Month metadata drives image, weather, and accent |
| Dynamic accents | CSS custom properties updated from `MonthTheme.js` |
| Date range selection | Start-click, hover-preview, end-click flow in `useCalendar.js` |
| Today indicator | Pulsing outlined ring style in date cells |
| Week number toggling | Keyboard and UI toggle with conditional week labels |
| Notes + range notes | Month and selected-range keyed textareas |
| Auto-save feedback | Debounced localStorage writes + transient saved state |
| Holiday awareness | Dot markers, hover tooltips, and next-holiday countdown |
| Confetti completion | Lightweight CSS animation triggered on range completion |
| Year overview | 12 mini month cards in modal dialog |
| Keyboard modal | Dedicated shortcut reference overlay |
| Theme control | Light, dark, auto cycle with system preference support |
| URL sync | Shareable `start` / `end` query parameter state |
| Export/print | Plain-text note export + native print action |
| Mobile UX | Stacked layout and swipe month navigation |

## Bundle Size Estimate

| Build Artifact | Estimated Size |
| --- | --- |
| JS (gzipped) | 90-130 KB |
| CSS (gzipped) | 18-30 KB |
| Total app payload (gzipped) | 120-180 KB |

## Browser Support

| Browser | Version Target |
| --- | --- |
| Chrome | Latest 2 |
| Edge | Latest 2 |
| Firefox | Latest 2 |
| Safari | Latest 2 |
| iOS Safari | iOS 15+ |
| Android Chrome | Latest 2 |

## Performance Targets

| Metric | Target |
| --- | --- |
| First Contentful Paint | < 1.5s on fast 4G |
| Largest Contentful Paint | < 2.5s |
| Time to Interactive | < 2.0s |
| CLS | < 0.1 |
| Main thread long tasks | Minimal during navigation |

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| Left / Right Arrow | Previous / next month |
| T | Jump to today |
| Y | Toggle year overview |
| D | Cycle theme preference |
| W | Toggle week numbers |
| P | Print calendar |
| Esc | Clear selection / close overlays |
| ? | Toggle keyboard shortcut help |
