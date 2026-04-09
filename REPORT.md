# Wall Calendar Build Report

## What Was Built

A complete wall-calendar UI rebuild was implemented with a premium editorial visual direction:

- Warm linen page backdrop and paper-style calendar card
- Spiral-bound top with realistic ring illusion
- Hero image header with diagonal color geometry and large serif month name
- Per-month accent system, weather badge, theme toggle, and nav controls
- Interactive date-range picker with hover preview and strong pill endpoints
- Notes panel redesigned as lined notepad with red margin line and autosave
- Quick-select presets, holiday countdown module, export/print controls
- Year overview modal, keyboard help modal, and confetti feedback
- URL state sync, theme persistence, and mobile swipe navigation

## How To Use (Step-by-Step)

1. Open the app and view the current month header and calendar grid.
2. Use left/right arrows in the header (or keyboard arrows) to move between months.
3. Click one date to start range selection.
4. Hover other dates to preview the range.
5. Click the second date to complete the selection and trigger confetti.
6. Add notes in the Notes panel (auto-saves to local storage).
7. Use Quick Select buttons for common ranges.
8. Open Year Overview (`Y`) to jump to any month quickly.
9. Open keyboard help (`?`) for full shortcuts.
10. Export notes, print calendar, or share URL with selected range params.

## Technical Decisions

| Decision Area | Choice | Why |
| --- | --- | --- |
| Frontend framework | React + Vite | Fast development and modern bundling |
| Styling | CSS Modules + global design tokens | Scoped styling with centralized theme control |
| Date logic | date-fns | Reliable date math and formatting |
| State architecture | Custom hook (`useCalendar`) | Keeps UI components lean and reusable |
| Persistence | `localStorage` | Simple client-side save without backend |
| Theme system | CSS custom properties + `data-theme` | Dynamic accent switching and dark mode |
| Holiday handling | Static holiday map + lookup helpers | Deterministic and offline-friendly |
| Groq API | `VITE_GROQ_API_KEY` env-based integration point | Secure runtime key configuration and future AI extensibility |

## Challenges Solved

- Range pill visual across independent cells:
  Unified in-cell overlay spans with explicit start/end cap rounding and stronger endpoint accents.
- Image crossfade without flash:
  Previous and next hero images are layered with timed fade transitions.
- CSS-only spiral binding illusion:
  Multi-part ring segments create depth and metallic realism.
- Per-month accent color via CSS custom properties:
  Dynamic theme values are injected from month metadata.
- URL state sync for shareable links:
  Selection range writes to `start`/`end` params and restores on load.
- Responsive layout swap without JS:
  CSS media queries switch from split-pane desktop to stacked mobile.
- Groq API graceful fallback:
  Environment file contract is present for future assistant features without breaking core calendar flow.

## What I Would Add With More Time

- Recurring events and custom reminders
- Drag-to-select date ranges
- Event categories with color legends
- PWA offline caching and install prompt
- ICS/Google Calendar import-export bridge
- Accessibility pass with screen-reader date announcements

## Time Breakdown

| Task | Time |
| --- | --- |
| Visual direction + design token system | 2.5h |
| Header, hero, and navigation redesign | 2h |
| Date grid interactions and range behavior | 3h |
| Notes panel and persistence features | 2h |
| Modals, confetti, shortcuts, polish | 1.5h |
| Responsive behavior and QA checks | 1h |
| Documentation and deployment prep | 1h |
| Total | 13h |
