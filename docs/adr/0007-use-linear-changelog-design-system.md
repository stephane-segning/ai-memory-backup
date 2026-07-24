# ADR-0007: Use Linear Changelog Design System

## Status

Accepted

## Context

The dashboard needs a visual identity. It displays a change log (timestamps, status badges, diff sizes) in a dark-mode table. The design must be functional, dense, and professional — appropriate for a developer-facing tool, not a marketing site.

We researched real product UIs via Refero (a design reference catalog):

- **Linear Changelog** (dark, restrained devtools style with Inter typography and 9999px pill buttons)
- **Cake Equity Audit Log** (clean white/red table with color-coded status pills)
- **Zapier Audit Log** (two-column layout with date-range filters and a activity table)
- **Resend Sent Emails flow** (filter → empty state → results flow)

## Decision

We will adopt the **Linear Changelog design system** as our primary visual direction, with borrowed elements from the audit-log screens.

### Design tokens

| Token | Value | Role |
|-------|-------|------|
| Canvas | `#08090a` | Page background |
| Surface Dark | `#141516` | Elevated component backgrounds |
| Border Graphite | `#34343a` | Dividers, card borders |
| Text Primary | `#f7f8f8` | Headings, main content |
| Text Muted | `#8a8f98` | Placeholder, tertiary |
| Font | Inter (weight 500 for headlines) | All UI text |
| Monospace | Space Mono (substitute for Berkeley Mono) | Timestamps, diff sizes |
| Card radius | 8px | Cards, table container |
| Button radius | 9999px | Pills, badges, buttons |

### Borrowed elements

- **From Cake Equity**: color-coded status badges (green=created, amber=modified, red=deleted)
- **From Zapier**: two-column layout (sidebar + main content)
- **From Resend flow**: empty state guidance and filter → results pattern

### Rules (from the Refero style reference)

- Do: use Inter weight 500–590 for headlines (not bold)
- Do: use 1px `#34343a` borders for separation, not shadows
- Do: use 9999px radius on all interactive elements
- Don't: use heavy shadows for depth
- Don't: use bright accent colors — monochrome with semantic status colors only
- Don't: use pure white or light backgrounds

## Consequences

**Positive:**
- Professional, dense, developer-appropriate aesthetic
- Dark mode reduces eye strain for extended monitoring sessions
- Semantic status colors (green/amber/red) provide instant visual scanning
- Pill-shaped badges and buttons match the Linear/Supabase/Axiom visual language familiar to developers

**Neutral:**
- Fonts loaded from Google Fonts CDN (Inter + Space Mono) — external dependency, mitigated by `preconnect`

**Negative:**
- Dark mode only — no light mode toggle (acceptable for MVP; can add via Tailwind `darkMode` config later)
