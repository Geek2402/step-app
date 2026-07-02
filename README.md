# Handoff: Step — Auth-as-a-Service Platform

## Overview
"Step" is a lightweight authentication-as-a-service platform for developers. Core flows: developers register applications and get API keys; end-users of those apps sign in with a single-use one-time code (OTP) emailed to them (no passwords). Two dashboards sit on top: a **developer dashboard** (manage your own apps/users/metrics + read API docs) and an **admin dashboard** (manage the whole platform: users, apps, app creation/token issuance, platform metrics).

## About the Design Files
The files in `reference/` are **design references built as static/interactive HTML prototypes** — they show intended look, copy, layout and basic interaction (page switching, form state, mock data mutation), not production code. They are **not** meant to be copied as-is into the app. Your task is to **recreate these designs in Next.js**, using idiomatic React/Next.js patterns, real routing, real API calls, and a real component architecture — not by embedding or lightly adapting the HTML.

Note: the reference files use a small proprietary templating runtime (`support.js`, custom tags like `<x-dc>`, `<sc-for>`, `<sc-if>`) to stream-render in our design tool. **Ignore that plumbing entirely** — read the files for their rendered structure, inline styles, copy, and the logic classes' `renderVals()` / state to understand data shape and behavior, then reimplement in plain React/JSX + Tailwind (or CSS Modules) idioms.

## Fidelity
**High-fidelity.** Colors, type, spacing, and copy in the reference files are final for v1. Recreate pixel-close using the design tokens below. Interactions (page nav, form flows, mock CRUD on apps/users, language switch) should be fully implemented with real state/logic, not just visuals.

## Global Design System

### Typography
- **Display / UI font:** `Space Grotesk` (400/500/600/700) — all dashboard and "Console"-style landing UI.
- **Monospace font:** `JetBrains Mono` (400/500/600/700) — code blocks, API snippets, terminal-style landing variant, tabular data (emails, IPs, keys, numeric stats).
- Load both via Google Fonts (see `design-tokens.json` → `fonts.googleFontsImport`), weights 400/500/600/700 only.
- Never go below 12.5px in dense tables; body copy is 14–16px; page titles are 22–24px; hero titles 52–58px.

### Color system
Dark theme only, cool-neutral near-black background with an indigo/violet primary accent, a warm amber/orange accent reserved for the **admin** surface, plus semantic status colors (green success, red/amber error, yellow-orange warning). Full values in `design-tokens.json`. Key points:
- Background: `#0a0b0f` (dashboards/auth) or `#0b0c10` (landing "Terminal" variant). Cards sit one step lighter at `#0e0f16` / `#0e0f13`.
- Borders are always low-chroma neutral `oklch(20% 0.01 264)` (default) — never colored except on focus/status.
- Primary accent (buttons, active nav, links): indigo→violet gradient `linear-gradient(135deg, oklch(68% 0.19 275), oklch(65% 0.16 300))`.
- Admin dashboard reuses the same neutrals but swaps the accent to amber/orange (`oklch(65% 0.18 30)` family) so admin surfaces are visually distinct from the dev dashboard at a glance, plus an "ADMIN" pill badge next to the logo.
- Status colors are semantic and reused everywhere (user status, app status, login history): success = green `oklch(70% 0.15 145)`, error/blocked = red `oklch(65% 0.18 30)`, warning/expired = orange/yellow.

### Layout patterns
- **Dashboards (dev + admin):** fixed 240px left sidebar (logo, nav list, language toggle, user footer) + fluid main content area with `36px 48px` padding, vertical scroll.
- **Sidebar nav item:** icon (16px, centered) + label, 10px/12px padding, 8px radius, active state = tinted background + accent text color, inactive = transparent + secondary text color.
- **Stat cards:** 4-column grid, `16px` gap, card = `#0e0f16` bg, 1px border, 14px radius, 22px padding; label (13px, tertiary) → big mono value (26px/700) → small delta line (12.5px, green or red).
- **Data tables:** implemented as CSS Grid rows (not `<table>`) with a header row (12px uppercase tertiary labels) and repeating rows separated by 1px bottom borders; monospace for emails/IPs/keys.
- **List "card rows" (apps):** each app is a card with icon-avatar + name/subtitle on the left, stats + status + action buttons on the right; row uses `flex-wrap: wrap` and `flex-shrink: 0` on the action button cluster so it never clips at laptop widths — preserve this responsive behavior.
- **Forms:** dark input fields (`#0a0b0f` bg, 1px neutral border, 10px radius, 14px/16px padding), full-width primary gradient CTA button below.

### Language switcher (FR/EN)
Every screen (landing, auth, both dashboards) has a two-segment FR/EN pill toggle near the logo. State is a simple `lang` value persisted to `localStorage` under key `step_lang` so the choice carries across pages/routes. In Next.js, implement this as a small client-side context (e.g. `LanguageProvider` in `app/providers.tsx`) reading/writing the same localStorage key, with a `t()`/dictionary lookup per locale (`fr`/`en`) — or adopt `next-intl` if the team prefers a standard i18n library; either way, keep the two dictionaries (see each screen's copy in the HTML files) and the same toggle placement/behavior.

## Screens / Views

### 1. Landing page (`reference/Landing.dc.html`)
Final direction: **"Console"** style — Space Grotesk sans UI, centered hero with a soft radial glow, pill-shaped buttons/badges, a numbered "how it works" panel with a code snippet card. Single real Next.js route (`/`).

Sections: nav (logo, product/docs links, lang toggle, login CTA) → hero (badge + animated headline + subcopy + 2 CTAs) → "how it works" panel (3 numbered steps + code snippet card) → footer (copyright + link row).

**Hero headline typing animation:** the `<h1>` cycles through 3 phrases per language with a type-on/pause/delete-off loop (not a static headline):
- FR: "L'auth qui ne vous ralentit pas" → "L'auth qui scale avec vous" → "L'auth que vos utilisateurs adorent"
- EN: "Auth that never slows you down" → "Auth that scales with you" → "Auth your users will love"

Timing: ~55ms per character typed, ~30ms per character deleted, ~1600ms hold once fully typed, ~400ms gap before the next phrase starts, loop indefinitely. A blinking caret (`step-end` blink, 1s cycle) sits after the text at all times. Switching the language resets the animation to phrase 1 in the new language. Implement with a small client component (`useEffect` + `setTimeout` chain, or a tiny custom hook `useTypewriter(phrases, {typeSpeed, deleteSpeed, holdMs, gapMs})`) — avoid a CSS-only solution since phrase length varies.

### 2. Auth flow (`reference/Auth.dc.html`)
Single centered card (440px), route(s) should be `/login`, `/signup`, `/otp` (or one route with client-side step state — reference uses the latter for the prototype, but real routes are preferable in Next.js for back-button/bookmarking support).
- **Login step:** email field → "Send code" → link to signup.
- **Signup step:** name + email fields → "Create my account" → link to login.
- **OTP step:** 6 individual single-digit inputs, shows the destination email, inline error state ("Invalid code, try again"), verify CTA, resend link. Reference mock accepts `123456` as the valid code — replace with real OTP verification against your backend.
- **Done step:** success check icon + "redirecting" message, then route to the dashboard.
All steps share the card chrome, logo header with centered lang toggle, and a terms-of-service footnote.

### 3. Developer dashboard (`reference/DevDashboard.dc.html`)
Routes suggestion: `/dashboard`, `/dashboard/apps`, `/dashboard/metrics`, `/dashboard/users`, `/dashboard/docs`.
- **Overview:** 4 stat cards (apps registered, total users, logins/24h, OTP success rate) + 7-day login bar chart + mini list of the dev's apps with status dot and user count.
- **My apps:** full app list — icon, name, masked API key, user count, status, "Settings" action. "+ New app" CTA (dev-created apps here are scoped to apps they own; app *creation/token generation* as an admin-level capability lives only in the admin dashboard per the product spec — confirm whether devs should also self-serve create apps, or only admins).
- **Metrics:** per-app filter pills (All / per app), 4 perf stat cards (avg response time, uptime, requests/day, error rate), and a login-history table (user, IP, status, date) scoped to the filtered app(s).
- **Users:** table of the end-users of the dev's apps (email, app, first login, last active, status).
- **Documentation:** static API reference — install snippet, client init snippet, OTP request/verify code snippets, and a compact endpoint list (`POST /v1/otp/request`, `POST /v1/otp/verify`, `GET /v1/users`, `GET /v1/sessions`). Replace mock keys/snippets with your real SDK/API once implemented; keep the visual format (dark code blocks, syntax-tinted keywords).

### 4. Admin dashboard (`reference/AdminDashboard.dc.html`)
Routes suggestion: `/admin`, `/admin/users`, `/admin/apps`, `/admin/apps/new`, `/admin/metrics`. Visually identical shell to the dev dashboard but with the amber "ADMIN" badge and amber accent instead of indigo.
- **Overview:** 4 platform-wide stat cards, 7-day API request chart, recent-activity feed (new app registered, user blocked, traffic spike, token regenerated).
- **User management:** table of *all* platform users with per-row **Block/Unblock** and **Delete** actions (mock mutates local state; wire to real mutations).
- **Application management:** table/list of *all* apps with **Disable/Enable**, **Edit** (not yet wired in the prototype — implement an edit form/modal), and **Delete** actions, plus a "+ Create an app" CTA.
- **Create app / generate tokens:** form (app name, owner email) → "Generate tokens" reveals a newly minted public key (`pk_live_…`) and secret key (`sk_live_…`) in copyable code blocks. Reference generates random hex client-side purely for the mock — real implementation must generate/store these securely server-side and only ever show the secret once.
- **Metrics:** 4 platform perf stat cards, horizontal bar breakdown of response time by endpoint, and a global login-history table across all apps.

## Interactions & Behavior
- All dashboard navigation is client-side page/section switching (no full reload) — in Next.js, use real routes + `<Link>` instead of the prototype's in-memory `page` state, but preserve instant, no-flash transitions.
- Table row actions (block/unblock, delete, disable/enable) mutate the relevant list immediately in the prototype (optimistic). Keep optimistic UI, backed by real API calls with rollback on failure.
- OTP inputs: one character per box, digits only; reference doesn't auto-advance focus between boxes — consider adding auto-advance/auto-backspace and paste-splitting as a real-product improvement.
- Language toggle is a simple binary pill; clicking flips `fr`⇄`en` and re-renders all copy immediately; persists via `localStorage`.
- No loading/error states are mocked (all data is static/local) — you must design and add real loading skeletons, empty states, and error toasts for API calls (none exist in the prototype since it has no backend).
- Responsive behavior: only the dashboards' app-row cards were hardened for wrapping at laptop widths (~1280–1366px+sidebar). The landing page and dashboards are otherwise designed at a fixed desktop-first size (~1440px canvas / dashboards fluid ≥1280px) — full mobile responsiveness was not part of this pass; flag to the user before assuming mobile support is required.

## State Management
Suggested shape (mock data in the HTML files is a good starting seed for fixtures/tests):
- `session` — current user (dev or admin), auth token.
- `apps[]` — `{ id, name, apiKey (public), ownerId, userCount, status: 'active'|'test'|'disabled' }`. Secret keys should never be stored/returned client-side after initial generation.
- `users[]` (per-app end users) — `{ email, appId, firstSeenAt, lastActiveAt, status: 'active'|'inactive'|'blocked' }`.
- `loginEvents[]` — `{ userEmail, appId, ip, status: 'success'|'otp_failed'|'expired', at }` — feeds both dashboards' history tables and the metrics charts (aggregate client-side or precompute server-side).
- `lang` — `'fr' | 'en'`, persisted client-side.
- OTP flow — ephemeral state: `email`, `otpDigits[6]`, `error`, `step: 'login'|'signup'|'otp'|'done'`.

## Design Tokens
See `DESIGN_SYSTEM.md` in this folder for the full token set (colors in OKLCH, typography scale, spacing/radius scale, layout patterns) in human-readable Markdown.

## Assets
No external images/icons were used — all "icons" are single Unicode glyphs (`◧ ▦ ▲ ◍ ▤`) or CSS shapes (colored dots, gradient squares as the logo mark). No photography/illustration in this pass. If you want a real logo mark or icon set, ask the design team before inventing one.

## Files
- `reference/Landing.dc.html` — landing page ("Console" style, final direction) with animated typing headline
- `reference/Auth.dc.html` — login / signup / OTP / success states
- `reference/DevDashboard.dc.html` — developer dashboard, 5 sections
- `reference/AdminDashboard.dc.html` — admin dashboard, 5 sections
- `DESIGN_SYSTEM.md` — colors, type, spacing, radii, layout patterns (Markdown)

Open any `.dc.html` file directly in a browser to see it render (it self-mounts via the bundled runtime script referenced at the top of the file).
