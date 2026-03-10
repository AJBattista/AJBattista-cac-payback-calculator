# CAC Payback Calculator — Project Conventions

## Stack
- Next.js 14 (App Router)
- TypeScript (strict)
- Tailwind CSS
- Recharts for data visualization

## Structure
- `src/lib/` — Types, presets, calculation engine
- `src/utils/` — Formatting helpers
- `src/components/` — React components
- `src/app/` — Next.js App Router pages and layouts

## Design System
- Theme: "Executive Neutral" — warm neutral backgrounds, white panels, muted borders
- Primary accent: `#9E2F2F` (deep red)
- Highlight accent: `#C9A96E` (gold)
- All CSS custom properties defined in `globals.css`

## Conventions
- All components use `"use client"` directive where interactivity is needed
- Number inputs use `type="text"` with `inputMode="decimal"` for mobile compatibility
- Minimum touch target: 44px
- Fields accept `null` to represent empty state (no snapping to zero)
- Currency formatting via `Intl.NumberFormat`

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — ESLint
