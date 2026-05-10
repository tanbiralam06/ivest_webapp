# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Dev server on :3000
npm run build     # Production build (run this to catch TS/lint errors)
npm run lint      # ESLint check
```

No test suite exists yet. Use `npm run build` to verify correctness.

## Backend

The backend runs separately at `http://localhost:3001` (Express + Drizzle + PostgreSQL).
Source is at `d:/ivest/ivest-backend/`. Start sequence:

```bash
# in ivest-backend/
docker compose up -d     # postgres on :5432
npm run db:migrate       # apply migrations
npm run dev              # backend on :3001
```

Seeded accounts (all password `password`): `chairman@ivest.com` (chairman), `arifa@ivest.com` (trustee), `imran@ivest.com` (volunteer), `sumaiya@ivest.com` (student). Student accounts from seed script use password `student123`.

## Architecture

### Route groups and role gating

```
app/
  (auth)/login/           — public
  (trustee)/              — layout guards: must be chairman or trustee
    home, discussions, meetings, decisions, student-stay, announcements, users
  (student)/              — layout guards: must be student or volunteer
    feed, profile
```

Each group layout (`app/(trustee)/layout.tsx`, `app/(student)/layout.tsx`) reads the Zustand auth store and calls `redirect()` server-side. Unauthenticated → `/login`. Wrong role → opposite group's root.

### Feature module convention

Every feature lives in `src/features/{name}/` with:
- `api.ts` — TanStack Query hooks (`useQuery` + `useMutation`) that call `apiFetch`
- `components/{FeatureName}Page.tsx` — the page component itself

The Next.js `app/` page files are thin: they just render the feature component. All logic lives in `features/`.

### Auth store and token lifecycle

`src/features/auth/store.ts` — Zustand store persisted to `localStorage` as `ivest-auth`.  
Holds: `user: AuthUser | null`, `accessToken`, `refreshToken`.

`src/lib/api.ts` — **all** backend calls go through `apiFetch<T>()`. It:
1. Reads `accessToken` from the auth store
2. On 401: fires one deduplicated refresh request (`POST /api/v1/auth/refresh`), updates the store, retries the original call
3. If refresh fails: throws `ApiError(401)` — the caller should redirect to login

**Critical:** `lib/api.ts` lazily imports the auth store via `await import('@/features/auth/store')` inside the async function body to break the circular dependency (store → api → store).

### React Query setup

`src/lib/query-client.ts`: `staleTime: 2min`, `retry: 1`, `refetchOnWindowFocus: false`.

All mutations call `queryClient.invalidateQueries({ queryKey: [...] })` on success — no manual cache updates.

`useTrusteeSummary()` refetches every 60 s automatically.

### Backend route mount points

Some backend routes differ from the feature name — double-check `app.ts` in the backend if a hook gets 404s:
- Trustee home summary → `/api/v1/home/summary` (not `/api/v1/trustee-home/...`)
- User management → `/api/v1/users`
- Student stay → `/api/v1/stay`
- Student profile → `/api/v1/profile`

### Styling

Tailwind CSS 4 via `@tailwindcss/postcss`. Theme variables are in `src/app/globals.css` — primary blue `#2e5cad`, sidebar dark `#1e3d7a`, warm background `#faf8f4`. Use `cn()` from `src/lib/utils.ts` (clsx + tailwind-merge) for conditional classes.

All shadcn components are in `src/components/ui/`. Shared domain components (StatusBadge, RoleBadge, RelativeTime, EmptyState, PageHeader) are in `src/components/common/`.

### Mobile layout

Trustee layout: sidebar on desktop, `MobileNavDrawer` (Sheet) on mobile triggered from TopBar hamburger.  
Student layout: sidebar on desktop, `StudentBottomNav` on mobile.  
Pattern: `hidden md:flex` / `md:hidden` for toggling between the two.

## Adding a new feature

1. `src/features/{name}/api.ts` — write Query hooks using `apiFetch`
2. `src/features/{name}/components/{Name}Page.tsx` — `"use client"` component
3. `src/app/(trustee or student)/{name}/page.tsx` — thin wrapper that renders the component
4. Add nav link to `TrusteeSidebar.tsx` or `StudentSidebar.tsx`
5. Add any new shared types to `src/types/index.ts`

## What's not built yet

- WebSocket client (backend has full WS infrastructure on 6 channels — not wired to frontend)
- Student profile page frontend (`/api/v1/profile` exists on backend)
- Create/edit forms for meetings, announcements, decisions (buttons currently `toast.info("coming soon")`)
- Expo mobile app
