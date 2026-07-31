# Step — Auth-as-a-Service Platform

Step is a lightweight authentication-as-a-service platform for developers. Developers register **apps** and receive API keys; the **end-users** of those apps sign in with a one-time code (OTP) emailed to them — no passwords to manage on the third-party side. A single dashboard lets a developer manage their own apps, end-users and activity logs, and doubles as an **admin console** (same routes, different content) for the small team operating the Step platform itself.

This repository is the **frontend only** — a Next.js app that talks to a separate backend over a REST API.

---

## 1. How it works

### The core flow (OTP, no passwords for end-users)
1. A developer signs up on Step (email + password) and registers an **app** — Step issues that app a **secret token** (`sk_live_…`), shown once at creation/rotation time and never stored client-side afterwards.
2. The developer's own users ("end-users") authenticate against that app via Step's API using an OTP flow: request a code by email, submit the 6-digit code, get a session — no password ever touches the third-party app.
3. The developer manages their app(s), inspects their end-users, and reads a live audit trail of login activity from the Step dashboard.

### The two "modes" of the dashboard
There is **one set of routes** (`/dashboard/*`) shared by both audiences — the content rendered depends on the signed-in user's `is_admin` flag (see [`types/user.ts`](./types/user.ts)):

| Signed in as | Sees |
|---|---|
| **Developer** (`is_admin: false`) | Only their own apps, their own apps' end-users, and activity scoped to their apps. |
| **Admin** (`is_admin: true`) | Every app and every developer account on the platform, plus a toggle to also inspect activity for the platform's own accounts (not a third-party app). |

This role-based branching happens in a thin `*-page-content.tsx` component per section (e.g. [`components/dashboard/apps/apps-page-content.tsx`](./components/dashboard/apps/apps-page-content.tsx)), which renders either the developer view or the admin view of that section:

```tsx
export default function AppsPageContent() {
  const { user } = useUser()
  return user?.is_admin ? <AdminApps /> : <DashboardApps />
}
```

The sidebar itself also adapts: same 240px shell, but the admin sees an amber accent + "ADMIN" nav section instead of the developer's indigo accent (see [`components/dashboard/layout/dashboard-sidebar.tsx`](./components/dashboard/layout/dashboard-sidebar.tsx) and [`nav.ts`](./components/dashboard/layout/nav.ts) for the `adminOnly` nav items).

### Session model
- On OTP/password verification, the backend returns a JWT. It is stored **only** in `localStorage` (key `step_token`, see [`lib/api/http.ts`](./lib/api/http.ts)) — never in a cookie, so it's never sent to the server automatically.
- A separate, non-sensitive cookie `step_authenticated` (`"true"`/absent) is set client-side right after verification purely so that **`proxy.ts`** (the Next.js middleware) can make a fast, server-side redirect decision without needing the actual token:
  - Signed in and visiting `/auth/*` → redirected to `/dashboard`.
  - Not signed in and visiting `/dashboard/*` → redirected to `/auth/sign-in?redirect=<original path>`.
- On top of that, [`contexts/auth/user-context.tsx`](./contexts/auth/user-context.tsx) calls `GET /v1/users/me` on mount to fetch the real user object; [`components/dashboard/layout/dashboard-shell.tsx`](./components/dashboard/layout/dashboard-shell.tsx) redirects to sign-in (and clears the stale cookie/token) if that call comes back empty — this is what actually protects the dashboard content, `proxy.ts` is just a fast first line of defense based on the cookie.

---

## 2. Tech stack

| Layer | Choice |
|---|---|
| Framework | **Next.js 16** (App Router, `app/` directory) |
| Language | **TypeScript**, strict mode |
| Styling | **Tailwind CSS v4** + **shadcn/ui** (Radix primitives under the hood) |
| Forms | **react-hook-form** + **Zod v4** resolvers, always paired |
| HTTP | **axios**, one shared instance (`lib/api/http.ts`) |
| Icons | `@phosphor-icons/react` |
| Fonts | Space Grotesk (UI) + JetBrains Mono (data/code), via `next/font/google` |
| Theme | Dark only — `class="dark"` hardcoded on `<html>`, no light/dark toggle |

No state-management library (Redux/Zustand/etc.) — state is local `useState`/`useEffect` plus a handful of small React Contexts (see §4).

The app's **full design system** — colors, type scale, radii, layout patterns and utility classes — is documented in [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) at the repo root; read it first for anything visual.

---

## 3. Getting started

### Prerequisites
- Node.js (see `package.json` engines/Next 16 requirements — Node 20+ recommended)
- A running instance of the Step **backend** (separate repository), reachable over HTTP.

### Setup
```bash
npm install
cp .env.example .env
```

Edit `.env`:
```bash
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000   # base URL of the backend, no trailing slash, no /v1 suffix
```
`lib/api/http.ts` appends `/v1` itself (`baseURL: \`${NEXT_PUBLIC_BACKEND_URL}/v1\``).

### Run
```bash
npm run dev     # start the dev server (Turbopack) — http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

If the backend is unreachable, the app routes to `/service-unavailable` (503 status page) rather than showing a broken UI — see `components/status/service-unavailable-content.tsx`.

---

## 4. Project architecture

```
app/                    → routes (Next.js App Router) — thin, mostly re-export a component
  auth/                 → /auth/sign-in, sign-up, verify-otp, forgot-password, reset-password
  dashboard/            → /dashboard, apps, apps/[id], apps/[id]/update, apps/new,
                          users, activities, docs, settings
  pricing/, service-unavailable/, not-found.tsx, page.tsx (landing), layout.tsx, providers.tsx

components/             → all UI, organized by feature
  auth/                 → sign-in/up forms, OTP inputs, password reset, shared auth shell
  dashboard/
    apps/, users/, activities/, settings/, docs/   → one folder per dashboard section,
                                                      each usually split into a dev view + an admin view
    layout/             → sidebar, shell, mobile viewport gate, nav config
    overview/           → /dashboard home (dev overview vs admin overview)
  landing/, providers/, status/  → landing page sections, language provider, 404/503 pages
  ui/                   → shadcn/ui-derived primitives (button, dialog, select, calendar, pagination…)

contexts/               → React Contexts, one subfolder per concern
  auth/user-context.tsx      → current user (`useUser()`), backed by GET /v1/users/me
  app/app-token-context.tsx  → resolves an app from its secret token (used by /dashboard/users
                                 and /dashboard/activities when browsing a specific app's data)

lib/
  api/http.ts           → shared axios instance, JWT storage helpers, generic bilingual error mapper
  auth/client.ts         → login, verifyOtp, logout, forgotPassword, resetPassword
  user/client.ts         → register, list, me, get, update, delete, activate/deactivate, promote/demoteAdmin
  apps/client.ts         → create, list, get, getByToken, update, rotateToken, delete, activate/deactivate
  end-users/client.ts    → register, me, list, get, update, delete, activate/deactivate
  audit-logs/client.ts   → list, listForApp
  dictionaries/          → fr.ts / en.ts (UI copy) + dictionary.ts (DICT + getDict(lang))
  ui/accent.ts           → dev (indigo) vs admin (amber) accent helpers shared across components
  mock-data.ts, types.ts, utils.ts

types/                  → one file per backend resource — Zod schemas + inferred types
  user.ts, app.ts, end-user.ts, auth.ts, audit-log.ts

hooks/use-page-title.ts → sets document.title client-side (bilingual, reacts to language switch)

paths.ts                → typed registry of every route — always import routes from here, never
                           hardcode a path string in a <Link>/router.push/redirect
proxy.ts                → Next.js middleware (this Next version's convention, not middleware.ts) —
                           gates /auth/* vs /dashboard/* using the step_authenticated cookie
DESIGN_SYSTEM.md         → the app's full design system (colors, type scale, radii, layout patterns)
```

### Data flow, end to end
A typical screen follows this chain:
```
Zod schema (types/*.ts)
   ↑ parses response
API client (lib/[x]/client.ts)  — axios call via lib/api/http.ts, never throws
   ↑ { data?, error? }
Component (components/dashboard/**)  — react-hook-form + the matching Zod schema for any form
   ↑ reads bilingual copy via
lib/dictionaries (DICT[lang], fr.ts / en.ts)
```

**API clients never throw.** Every method returns `{ data?: T; error?: { fr: string; en: string } }`, so callers always render both the localized error and the happy path without try/catch scattered across components.

### Bilingual UI (FR/EN)
- A two-segment pill toggle (`components/ui/lang-toggle.tsx`) sits near the logo on every screen.
- Language state lives in `app/providers.tsx` (`LanguageProvider`, client component), persisted to `localStorage` under `step_lang`. Default is `en`.
- All copy — including API error messages — goes through `DICT[lang]` (`lib/dictionaries/dictionary.ts`), never a hardcoded string in a component.

### Auth-gating in three layers
1. **`proxy.ts`** — server-side, cookie-based, coarse (redirects before any React code runs).
2. **`contexts/auth/user-context.tsx`** — fetches the real user via `GET /v1/users/me` on mount.
3. **`components/dashboard/layout/dashboard-shell.tsx`** — the actual gate: renders nothing while loading, redirects to sign-in (clearing stale session state) if no user came back.

---

## 5. Conventions to follow when extending the code

These are enforced project-wide:

- **Routes**: always reference `paths.ts`, never a hardcoded string, in a `<Link href>`, `router.push`, or redirect.
- **Types**: one file per backend resource in `types/`, Zod v4 schema + `z.infer` exported type, matching the backend's schemas.
- **API clients**: one file per backend route group in `lib/[group]/client.ts`, parse every response with its Zod schema, never throw — return `{ data?, error? }` with bilingual `{ fr, en }` error messages.
- **Forms**: always `react-hook-form` + the matching Zod schema, no exceptions.
- **Contexts**: `contexts/[section]/file.tsx`.
- **JSDoc**: every function, class, and exported member gets a JSDoc comment, in English.
- **No `<table>`** for data — use CSS Grid rows (see any `*-table.tsx`/`*-row.tsx` pair for the pattern).
- **Monospace for all data** — emails, IPs, API keys and numeric stats always use `font-mono` (JetBrains Mono); Space Grotesk is for everything else.
- **Optimistic UI** for table-row mutations (block / delete / disable) — reflect the change immediately and roll back on an API error.
- **Real routes over client-side page state** — use `<Link>` and Next.js App Router segments, never in-page view switching.
- **Bilingual UI text** — all user-facing copy, including API error messages, ships in both `fr`/`en` via the `DICT`/`t()` dictionary; never a hardcoded string.
- **No light mode** — `class="dark"` is fixed on `<html>`.
- **OTP mock:** `123456` is the valid code in prototypes — to be replaced with real backend verification.
- Secret keys (`sk_live_…`) are generated server-side and must never be persisted client-side beyond the one-time reveal.

---

## 6. Known limitations

- **Mobile responsiveness** was not designed in this pass — below the `lg` breakpoint (1024px) the dashboard shows a "please use a larger screen" gate (`DashboardViewportGate`) instead of a responsive layout.
- There is currently no dedicated `/admin/*` route tree — admin and developer share `/dashboard/*`, differentiated by `user.is_admin` at render time (see §1). Splitting into separate route segments later would mean updating `paths.ts`, `proxy.ts`'s matcher, and the `*-page-content.tsx` switches.
