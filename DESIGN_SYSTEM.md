# Step — Design System

Dark, technical, developer-focused. Cool-neutral near-black surfaces, one indigo/violet accent for the developer-facing product, one amber/orange accent reserved for the admin surface, plus a small semantic status palette. Two fonts only.

## Typography

| Role | Font | Notes |
|---|---|---|
| Display / UI | `Space Grotesk` (400/500/600/700) | All dashboard UI, "Console" landing variant, form labels, buttons |
| Monospace | `JetBrains Mono` (400/500/600/700) | Code blocks, API snippets, terminal landing variant, tabular/numeric data (emails, IPs, keys, stat values) |

Google Fonts import:
```
https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap
```

### Type scale

| Use | Size / Weight |
|---|---|
| Hero title (Terminal variant) | 52px / 700, mono |
| Hero title (Console variant) | 58px / 700, sans |
| Page title | 24px / 700 |
| Section title | 15–16px / 600 |
| Body | 14–15px / 400–500 |
| Small / table text | 13–13.5px / 400–500 |
| Micro / labels / table headers | 11–12.5px / 400–500, often uppercase + letter-spacing 0.08em |

Never go below 12.5px, even in dense tables.

## Color system

All colors are **OKLCH** — use directly in CSS (`color: oklch(65% 0.19 275)`) or as Tailwind v4 theme tokens. Don't convert to hex; OKLCH keeps perceptual lightness consistent across hues.

### Backgrounds & surfaces

| Token | Value | Use |
|---|---|---|
| `bg.base` | `#0a0b0f` | App shell background (dashboards, auth) |
| `bg.baseAlt` | `#0b0c10` | Landing "Terminal" variant background |
| `bg.card` | `#0e0f16` | Dashboard cards, table containers |
| `bg.cardAlt` | `#0e0f13` | Landing terminal-style cards |
| `bg.input` | `#0a0b0f` | Form inputs, code blocks (same as base, differentiated by border) |

### Borders

| Token | Value | Use |
|---|---|---|
| `border.subtle` | `oklch(16% 0.01 264)` | Table row dividers |
| `border.default` | `oklch(20% 0.01 264)` | Card borders, section dividers |
| `border.strong` | `oklch(30% 0.01 264)` | Input borders, secondary button borders |

### Text

| Token | Value | Use |
|---|---|---|
| `text.primaryStrong` | `oklch(97% 0.01 264)` | Headlines, logo wordmark |
| `text.primary` | `oklch(96% 0.01 264)` | Titles, stat values |
| `text.secondary` | `oklch(70% 0.02 264)` | Nav links, body copy |
| `text.tertiary` | `oklch(55% 0.02 264)` | Card labels, secondary copy |
| `text.muted` | `oklch(50% 0.02 264)` | Table headers, footer text |
| `text.faint` | `oklch(45% 0.02 264)` | Fine print, sidebar section labels |

### Accents

| Token | Value | Use |
|---|---|---|
| `accent.indigo` | `oklch(65–68% 0.19 275)` | Primary accent — dev product (buttons, active states, links) |
| `accent.violet` | `oklch(65% 0.16 300)` | Paired with indigo in gradients |
| `accent.gradient` | `linear-gradient(135deg, oklch(68% 0.19 275), oklch(65% 0.16 300))` | Primary CTAs everywhere |
| `accent.amber` | `oklch(65% 0.18 30)` | Admin-only accent (badge, active nav, destructive-adjacent emphasis) |
| `accent.orange` | `oklch(70% 0.15 60)` | Paired with amber in admin charts |
| `accent.cyan` | `oklch(75% 0.15 200)` | Info accents (terminal code highlights) |

### Status (shared across both dashboards)

| Token | Value | Meaning |
|---|---|---|
| `status.success` | `oklch(70% 0.15 145)` | Active, success, succeeded login |
| `status.warning` | `oklch(70–75% 0.15 90)` | Test/sandbox status |
| `status.error` | `oklch(65% 0.15–0.18 30)` | Blocked, disabled, failed |
| `status.expired` | `oklch(65% 0.15 60)` | Expired code/session |

## Spacing & radius

- **Spacing scale (px):** 4, 6, 8, 10, 12, 14, 16, 20, 22, 24, 28, 32, 36, 40, 48, 56, 64
- **Radius scale:** `6px` (small controls) · `8px` (buttons, table chips) · `10px` (inputs, primary buttons) · `14px` (cards) · `18–20px` (large feature panels) · `100px` (pills/badges)

## Layout patterns

- **Dashboard shell:** fixed 240px sidebar (logo + lang toggle, nav list, user footer) + fluid main content, `36px 48px` padding, vertical scroll.
- **Sidebar nav item:** 16px centered icon glyph + label, `10px 12px` padding, 8px radius; active = tinted accent background + accent text; inactive = transparent + `text.secondary`.
- **Stat card grid:** 4 columns, 16px gap; card = `bg.card`, 1px `border.default`, 14px radius, 22px padding; label (13px `text.tertiary`) → value (26px/700 mono) → delta (12.5px, success/error color).
- **Data tables:** CSS Grid rows, not `<table>` — header row in uppercase 12px `text.muted`, data rows separated by 1px `border.subtle`; emails/IPs/keys/numbers in mono.
- **List "card rows" (apps):** icon-avatar + name/subtitle left, stats + status + action buttons right; row uses `flex-wrap: wrap` with `flex-shrink: 0` on the action button cluster so actions never clip at laptop widths.
- **Forms:** inputs on `bg.input`, 1px `border.strong`, 10px radius, `14px 16px` padding; full-width primary gradient button below.
- **Buttons:** primary = accent gradient, dark text, 600 weight, 10px radius; secondary = transparent + `border.strong` + `text.primary`; destructive = transparent + error-tinted border/text.

## Cross-cutting behavior

- **Language toggle (FR/EN):** two-segment pill, active segment filled with accent + dark text, inactive = transparent + `text.secondary`. Present on every screen near the logo. State persists across the whole app (not just one page).
- **Admin vs. dev distinction:** identical shell/components, only the accent hue (indigo → amber) and an "ADMIN" pill badge next to the logo change — keep this as the only differentiator, don't redesign the admin shell.
