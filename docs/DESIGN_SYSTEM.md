# Design System — Health City Clinic

## Brand Direction
**Brand-Faithful Editorial Healthcare** — established, architectural, calm, trustworthy, and patient-first.

## Colour Palette

| Token | CSS Variable | Hex | Usage |
|---|---|---|---|
| Brand Navy | `--brand-navy` | `#083868` | Primary identity, display headings, footer surface, high-trust accents |
| Brand Teal | `--brand-teal` | `#188878` | Selected CTAs, dental & diagnostic accent rules, active indicators |
| Clinic Blue | `--clinic-blue` | `#2868A8` | Secondary actions, links, metadata emphasis |
| Ice Blue | `--ice-blue` | `#EAF3F7` | Alternating editorial section surfaces, subtle highlights |
| Cloud White | `--cloud-white` | `#F7FAFB` | Main page canvas |
| Pure Surface | `--surface-white` | `#FFFFFF` | Elevated editorial sheets, tables, dialogs |
| Graphite | `--graphite` | `#20313C` | Primary readable body copy |
| Soft Border | `--soft-border` | `#DCE6EB` | Hairline dividers, table rules, card edges |
| Muted Text | `--muted-text` | `#647681` | Secondary labels, captions, disclaimers |

Color distribution keeps the page predominantly Cloud White (~48%) and Ice Blue (~25%), anchored by Brand Navy (~17%), with restrained Clinic Blue (~6%) and Brand Teal (~4%).

## Typography
- **Display / Editorial Headings**: `Newsreader` (Google Fonts via `next/font/google`, optical sizing, weights 400–600, italic where appropriate).
- **UI & Body Text**: `Geist` (`next/font/google`, weights 400–700).
- Tabular numerals (`tabular-nums`) for all fees, prices, timings, and phone numbers.

## Grid & Spacing
- Container max width: `1320px` (`max-w-[1320px]`), horizontal padding `px-5 sm:px-6 lg:px-10`.
- Desktop: 12-column editorial grid with asymmetric splits (e.g., 7/5, 5/7, 4/8).
- Tablet: 8-column adaptation.
- Mobile: 4-column flow with touch targets ≥ 44px height and sticky bottom department booking bar.
- Border radii: restrained `8px–12px` (`rounded-lg` / `rounded-xl`). Hairline borders (`1px solid var(--soft-border)`) preferred over heavy drop shadows.

## Motion
- Subtle, purposeful entrance and tab transitions using `motion/react` (respecting `prefers-reduced-motion`).
- No decorative floating blobs, glowing orbs, or infinite distracting loops.
