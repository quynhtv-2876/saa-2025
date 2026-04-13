# Implementation Plan: Login

**Frame**: `GzbNeVGJHz-Login`
**Date**: 2026-04-08
**Last Reviewed**: 2026-04-08
**Spec**: `specs/GzbNeVGJHz-Login/spec.md`

---

## Summary

Implement the Login screen — a full-viewport dark landing page with Google OAuth via Supabase Auth. The page features a hero section with "ROOT FURTHER" branding, a "Login With Google" button, a language selector, and a copyright footer. Authentication uses redirect-based OAuth flow for Cloudflare Workers edge compatibility.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router)
**Primary Dependencies**: React 19, TailwindCSS v4, @supabase/ssr, @supabase/supabase-js
**Database**: Supabase (PostgreSQL) — no schema changes needed for login
**Testing**: Vitest + React Testing Library (unit) + Playwright (E2E, future)
**State Management**: Local component state only (no global store needed)
**API Style**: Next.js Route Handlers + Supabase Auth built-in endpoints

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] **Clean Code & Project Structure** — kebab-case files, PascalCase components, 2-space indent, single responsibility per file
- [x] **Test-First Development (TDD)** — TDD planned for auth callback route, middleware, and component behavior
- [x] **Responsive & Cross-Device** — Mobile/Tablet/Desktop breakpoints defined in design-style.md, touch targets ≥44px
- [x] **Secure Coding (OWASP)** — httpOnly cookies via @supabase/ssr, no localStorage tokens, input validation on callback, Supabase Auth exclusively
- [x] **Framework Best Practices** — Server Components by default, Client Components only for interactive elements, next/image, next/font, App Router

**Violations (if any)**:

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| Montserrat font (not Geist) | Figma design mandates Montserrat throughout. Geist is the scaffold default, not a design decision. | Keeping Geist — would not match design |

**Action**: Update `src/app/layout.tsx` to load Montserrat + Montserrat Alternates via `next/font/google`. Keep Geist as fallback but make Montserrat the primary display font. Update `globals.css` theme tokens.

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based — login-specific components under `src/components/login/`, shared layout components under `src/components/layout/`
- **Styling Strategy**: Tailwind v4 utilities + CSS variables in `globals.css` for design tokens from design-style.md
- **Data Fetching**: Server Component reads session from cookies and search params; Client Components handle user interactions only
- **Server vs Client split**:
  - Server Components: Login page layout (`page.tsx`), `HeroSection`, `Header`, `Footer`
  - Client Components: `LoginButton` (onClick + loading state), `LanguageSelector` (dropdown state), `ErrorToast` (auto-dismiss timer)

### Backend Approach

- **Auth Flow** (detailed):
  1. User clicks "LOGIN With Google"
  2. `LoginButton` (Client) calls `supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: '<origin>/auth/callback' } })`
  3. Supabase redirects browser to Google consent screen
  4. Google redirects back to Supabase Auth
  5. Supabase redirects to `/auth/callback?code=xxx`
  6. Route handler calls `supabase.auth.exchangeCodeForSession(code)` — this sets session cookies
  7. Route handler validates email domain (`@sun-asterisk.com`)
  8. On success → redirect to `/home`. On failure → redirect to `/login?error=unauthorized`

- **Middleware** (detailed):
  - Root `middleware.ts` uses `createClient` from `src/libs/supabase/middleware.ts`
  - On EVERY matched request: refresh session via `supabase.auth.getUser()` (this triggers cookie refresh)
  - **CRITICAL**: Must return `supabaseResponse` from the middleware utility (not `NextResponse.next()`), or cookies won't propagate
  - Auth redirect logic: if user has session + is on `/login` → redirect to `/home`. If no session + is on protected route → redirect to `/login`
  - **Matcher config**: `['/((?!_next/static|_next/image|favicon.ico|assets/|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)']` — excludes static files

- **Auth Callback Route** (`src/app/auth/callback/route.ts`):
  - Extract `code` from `searchParams`
  - If no code → redirect to `/login?error=oauth_cancelled`
  - Call `supabase.auth.exchangeCodeForSession(code)`
  - If exchange fails → redirect to `/login?error=network`
  - Check user email: if not `@sun-asterisk.com` → sign out + redirect to `/login?error=unauthorized`
  - On success → redirect to `/home`

### Integration Points

- **Existing Services**: `src/libs/supabase/` (client.ts, server.ts, middleware.ts) — all ready to use, no modifications needed
- **Shared Components**: Header and Footer designed for reuse — accept children/slots for different pages
- **API Contracts**: Supabase Auth built-in endpoints only — no custom API endpoints needed

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/GzbNeVGJHz-Login/
├── spec.md              # Feature specification
├── design-style.md      # Design specifications
├── plan.md              # This file
└── tasks.md             # Task breakdown (next step)
```

### New Files

| File | Type | Purpose |
|------|------|---------|
| `src/app/login/page.tsx` | Server Component | Login page — reads `?error=` params, composes layout |
| `src/app/auth/callback/route.ts` | Route Handler | OAuth callback — exchange code, validate email, redirect |
| `src/app/home/page.tsx` | Server Component | Placeholder home page (redirect target after login) |
| `src/middleware.ts` | Middleware | Root middleware — session refresh + auth redirects |
| `src/components/login/LoginButton.tsx` | Client Component | Google login button with loading/disabled states |
| `src/components/login/ErrorToast.tsx` | Client Component | Transient error messages with auto-dismiss |
| `src/components/login/HeroSection.tsx` | Server Component | Background image + gradient overlays + content layout |
| `src/components/layout/Header.tsx` | Server Component | Shared header (logo + language selector slot) |
| `src/components/layout/Footer.tsx` | Server Component | Shared footer (copyright) |
| `src/components/layout/LanguageSelector.tsx` | Client Component | Language dropdown with cookie persistence |
| `src/components/icons/GoogleIcon.tsx` | Component | Inline SVG Google icon |
| `src/components/icons/ChevronDownIcon.tsx` | Component | Inline SVG chevron icon |
| `src/components/icons/SpinnerIcon.tsx` | Component | Animated loading spinner SVG |
| `src/types/auth.ts` | Types | Error code enum, auth state types |
| `src/i18n/translations.ts` | Data | Simple key-value translation map for VN/EN/JP |
| `public/assets/login/saa-logo.png` | Asset | SAA 2025 logo (from MoMorph) |
| `public/assets/login/root-further.png` | Asset | ROOT FURTHER branding image (from MoMorph) |
| `public/assets/login/key-visual-bg.jpg` | Asset | Background hero image (from MoMorph, separate fetch) |
| `public/assets/login/vn-flag.svg` | Asset | Vietnam flag icon (from MoMorph) |

### Modified Files

| File | Changes |
|------|---------|
| `src/app/globals.css` | Add design tokens: Login colors (`--color-bg-dark`, `--color-btn-login`, etc.), gradients, Montserrat font variables. Keep existing Geist tokens. |
| `src/app/layout.tsx` | Add Montserrat + Montserrat Alternates via `next/font/google`. Add their CSS variables to `<body>` className. Keep Geist fonts. |
| `src/app/page.tsx` | Replace default Next.js scaffold with redirect: server-side redirect to `/login` (unauthenticated) or `/home` (authenticated). |
| `supabase/config.toml` | Add `/auth/callback` to `additional_redirect_urls`: `"http://localhost:3000/auth/callback"` |

### Media Assets to Download

| Asset | MoMorph Node ID | Format | Target Path | Notes |
|-------|-----------------|--------|-------------|-------|
| SAA Logo | `I662:14391;178:1033;178:1030` | PNG | `public/assets/login/saa-logo.png` | Available from `get_media_files` |
| ROOT FURTHER | `2939:9548` | PNG | `public/assets/login/root-further.png` | Available from `get_media_files` |
| VN Flag | `I662:14391;186:1696;186:1821;186:1709` | SVG | `public/assets/login/vn-flag.svg` | Available from `get_media_files` |
| Google Icon | `I662:14426;186:1766` | SVG | Inline as `GoogleIcon.tsx` | Download SVG, convert to React component |
| Chevron Down | N/A | SVG | Inline as `ChevronDownIcon.tsx` | Not in MoMorph — use standard chevron SVG |
| Key Visual BG | `662:14389` | JPG | `public/assets/login/key-visual-bg.jpg` | **NOT in `get_media_files` response** — use `get_media_file` with `nodeId: "662:14389"` and `convertType: "jpg"` |

### Dependencies

| Package | Version | Purpose | Status |
|---------|---------|---------|--------|
| `@supabase/ssr` | ^0.8.0 | Session management | Already installed |
| `@supabase/supabase-js` | ^2.90.1 | Supabase client | Already installed |
| `vitest` | ^3.x | Unit test runner | **To install** |
| `@testing-library/react` | ^16.x | React component testing | **To install** |
| `@testing-library/jest-dom` | ^6.x | DOM assertion matchers | **To install** |
| `jsdom` | ^26.x | DOM environment for Vitest | **To install** |

> **Note**: `next.config.ts` needs NO changes. All images are served from `/public/assets/` (local), not external URLs. No `remotePatterns` needed.

---

## Implementation Strategy

### Phase 0: Asset Preparation & Foundation

**Purpose**: Download media assets, configure fonts, design tokens, and testing infrastructure.

1. Download all media assets from MoMorph:
   - Use `get_media_files` for logo, root-further, vn-flag, google-icon
   - Use `get_media_file` with `nodeId: "662:14389"`, `convertType: "jpg"` for background image
   - Save to `public/assets/login/`
2. Install testing dependencies: `yarn add -D vitest @testing-library/react @testing-library/jest-dom jsdom`
3. Create `vitest.config.ts` at project root
4. Update `src/app/globals.css` — add Login design tokens from design-style.md (colors, gradients, spacing vars)
5. Update `src/app/layout.tsx` — load Montserrat + Montserrat Alternates via `next/font/google`, add CSS variables
6. Create SVG icon components: `GoogleIcon.tsx`, `ChevronDownIcon.tsx`, `SpinnerIcon.tsx`
7. Create `src/types/auth.ts` — error code types (`AuthErrorCode` enum), auth state types

**Checkpoint**: `yarn dev` runs, fonts load correctly, design tokens visible in inspector, `yarn test` runs (empty suite).

### Phase 1: Auth Infrastructure (US1 — Foundation)

**Purpose**: Set up the auth flow end-to-end. Everything else depends on this.

1. Update `supabase/config.toml` — add `"http://localhost:3000/auth/callback"` to `additional_redirect_urls`
2. Create `src/middleware.ts` — root middleware:
   ```
   - Import createClient from '@/libs/supabase/middleware'
   - Call supabase.auth.getUser() to refresh session
   - MUST return supabaseResponse (not NextResponse.next())
   - If user exists + path is /login → redirect to /home
   - If no user + path is protected → redirect to /login
   - Matcher: exclude _next/static, _next/image, favicon, assets, image files
   ```
3. Create `src/app/auth/callback/route.ts` — OAuth callback handler:
   ```
   - Extract 'code' from request URL searchParams
   - If no code → redirect /login?error=oauth_cancelled
   - Create server supabase client
   - Call supabase.auth.exchangeCodeForSession(code)
   - If exchange fails → redirect /login?error=network
   - Get user, check email ends with @sun-asterisk.com
   - If wrong domain → supabase.auth.signOut() + redirect /login?error=unauthorized
   - Success → redirect /home
   ```
4. Update `src/app/page.tsx` — replace scaffold with redirect logic (check session → `/home` or `/login`)
5. Create `src/app/home/page.tsx` — minimal placeholder: "Welcome to SAA 2025" with sign-out link

**Checkpoint**: `make up` starts Supabase. Click "Login With Google" (when button exists) → Google consent → callback → session set → redirect to `/home`. Visiting `/login` while authenticated → redirect to `/home`.

### Phase 2: Login Page UI (US1 — Core)

**Purpose**: Build the complete Login page UI per design-style.md.

1. Create `src/components/layout/Header.tsx` — shared header: fixed, semi-transparent, logo left, children slot right
2. Create `src/components/layout/Footer.tsx` — shared footer: copyright text, border-top on desktop
3. Create `src/components/login/HeroSection.tsx` — full-viewport container: background image + left gradient + bottom gradient + content (ROOT FURTHER image, description text)
4. Create `src/components/login/LoginButton.tsx` — Client Component:
   - Default state: golden button with "LOGIN With Google" + GoogleIcon
   - Loading state: spinner replaces icon, text "Đang xử lý...", disabled + opacity-70
   - onClick: set loading → construct absolute redirectTo URL from `window.location.origin + '/auth/callback'` → call `supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo } })`
   - ARIA: `role="button"`, `aria-label="Đăng nhập bằng Google"`
5. Create `src/components/login/ErrorToast.tsx` — Client Component:
   - Reads error code from prop (passed by page from searchParams)
   - Maps error code → Vietnamese message (from `src/types/auth.ts`)
   - Auto-dismiss after 5 seconds with fade-out animation
   - Keyboard: dismissible via Escape
6. Create `src/app/login/page.tsx` — Server Component:
   - Export metadata: `title: "Đăng nhập | SAA 2025"`, description
   - Read `searchParams.error` → pass to ErrorToast
   - Compose: HeroSection (with LoginButton inside), Header (with placeholder language slot), Footer, ErrorToast

**Checkpoint**: Login page renders pixel-perfect at 375px, 768px, 1024px, 1440px. Login button triggers Google OAuth redirect. Error toasts display for all `?error=` codes. Full auth flow works end-to-end.

### Phase 3: Language Selection (US2)

**Purpose**: Add language switching capability.

1. Create `src/i18n/translations.ts` — simple map:
   ```typescript
   export const translations = {
     vi: { heroDesc: '...', loginBtn: '...', copyright: '...' },
     en: { heroDesc: '...', loginBtn: '...', copyright: '...' },
     ja: { heroDesc: '...', loginBtn: '...', copyright: '...' },
   }
   ```
2. Create `src/components/layout/LanguageSelector.tsx` — Client Component:
   - Dropdown with VN flag + "VN" text + chevron
   - On click: toggle dropdown (animate open/close per design-style.md)
   - On select: set `locale` cookie, update displayed language code/flag
   - On outside click or Escape: close dropdown
   - ARIA: `role="button"`, `aria-haspopup="listbox"`, `aria-expanded`
3. Integrate LanguageSelector into Header
4. Update Login page components to read locale from cookie and use translations map
5. Implement cookie persistence (`locale` cookie, SameSite: Lax, Path: /, Max-Age: 365d)

**Checkpoint**: Language selector opens/closes with animation. Switching language updates all text on the page. Preference persists across page reload and new sessions.

### Phase 4: Polish & Accessibility

**Purpose**: Final quality, accessibility, and performance pass.

1. Keyboard navigation audit: Tab order (Language selector → Login button), Enter/Space triggers, Escape closes dropdown
2. Focus-visible indicators: Login button (`outline: 2px solid #FFEA9E offset 2px`), Language selector (`outline: 2px solid #FFFFFF offset 2px`)
3. Touch targets: verify Login button ≥44px on mobile (use `min-height: 44px`)
4. Full-viewport verification: no scroll on desktop/tablet, proper scroll on mobile < 700px
5. Image optimization: add explicit `sizes` prop to `next/image`, verify `priority` on above-fold images, compress bg image to ≤200KB
6. Font performance: verify no FOUT, check `next/font` preloading works
7. Run Lighthouse: target accessibility ≥ 90, performance ≥ 80

**Checkpoint**: All 7 acceptance scenarios from US1 pass manually. All 5 acceptance scenarios from US2 pass. Lighthouse accessibility ≥ 90.

---

### Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Supabase Google OAuth config missing | Medium | High | Verify env vars before Phase 1. Config.toml already has `[auth.external.google]` enabled. Need valid `GOOGLE_CLIENT_ID`/`SECRET` in `.env.development`. |
| Cloudflare edge incompatibility | Low | High | All code uses Web APIs only. `@supabase/ssr` is edge-compatible. Verify with `yarn preview` after Phase 2. |
| Background image too large (LCP) | Medium | Medium | Compress to ≤200KB (JPG quality 80). Use `next/image` with `fill` + `priority` + `sizes="100vw"`. |
| Montserrat font flash (FOUT) | Low | Low | `next/font/google` handles preloading automatically. Use `display: 'swap'` option. |
| `exchangeCodeForSession` fails silently | Low | High | Add explicit error handling with try/catch in callback route. Log errors server-side. |
| Middleware returns wrong response | Medium | High | MUST return `supabaseResponse` from middleware utility, not `NextResponse.next()`. Add integration test. |
| Background image not in `get_media_files` | Confirmed | Medium | Use `get_media_file` tool with explicit `nodeId: "662:14389"` and `convertType: "jpg"`. Fallback: extract from Figma frame screenshot. |

### Estimated Complexity

- **Frontend**: Medium — 6 new components, responsive at 3 breakpoints, gradient overlays, animations
- **Backend**: Low — 1 route handler, 1 middleware, standard Supabase patterns
- **Testing**: Low-Medium — testing infra setup needed (Vitest), then straightforward unit tests

---

## Integration Testing Strategy

### Test Scope

- [x] **Component interactions**: LoginButton → OAuth redirect, ErrorToast auto-dismiss, LanguageSelector dropdown
- [x] **External dependencies**: Supabase Auth (Google OAuth flow), Cookie management
- [x] **User workflows**: Full login flow (button → Google → callback → redirect → home)

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | Button loading state, error toast from URL params, language switch |
| App ↔ External API | Yes | Supabase OAuth initiation, callback code exchange, session validation |
| App ↔ Data Layer | No | No database operations on login page |
| Cross-platform | Yes | Responsive rendering at 375px, 768px, 1024px, 1440px |

### Test Scenarios Outline

1. **Happy Path**
   - [ ] Login button click calls `signInWithOAuth` with correct provider and redirectTo
   - [ ] Auth callback exchanges code and creates session via `exchangeCodeForSession`
   - [ ] Auth callback with valid Sun* email redirects to `/home`
   - [ ] Authenticated user on `/login` is redirected to `/home` by middleware
   - [ ] Page renders correctly at all breakpoints (snapshot or visual)

2. **Error Handling**
   - [ ] `/login?error=unauthorized` renders toast: "Vui lòng sử dụng email Sun*..."
   - [ ] `/login?error=oauth_cancelled` renders toast that auto-dismisses after 5s
   - [ ] `/login?error=network` renders toast: "Không thể kết nối..."
   - [ ] `/login?error=session_expired` renders toast: "Phiên đăng nhập đã hết hạn..."
   - [ ] Auth callback with no `code` param redirects to `/login?error=oauth_cancelled`
   - [ ] Auth callback with invalid code redirects to `/login?error=network`
   - [ ] Auth callback with non-Sun* email signs out + redirects to `/login?error=unauthorized`

3. **Edge Cases**
   - [ ] Double-click on login button only triggers one `signInWithOAuth` call
   - [ ] Login button returns to default state if user navigates back
   - [ ] Language selector keyboard: Enter opens, Escape closes
   - [ ] Language cookie persists and is read on next page load
   - [ ] Middleware correctly passes through for static assets and `/auth/callback`

### Mocking Strategy

| Dependency | Strategy | Rationale |
|------------|----------|-----------|
| Supabase Auth | Mock `signInWithOAuth` and `exchangeCodeForSession` | Don't need real Google OAuth in unit tests |
| Cookie storage | Mock via testing library / jsdom | Control locale and session state |
| `next/navigation` | Mock `redirect` and `useSearchParams` | Standard Next.js testing pattern |

### Tooling & Framework

- **Unit tests**: Vitest + React Testing Library + jsdom
- **E2E tests**: Playwright (future phase — not in initial scope)
- **CI integration**: Add `"test": "vitest run"` to `package.json` scripts

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved (status: Reviewed)
- [x] `design-style.md` complete with pixel-perfect values
- [ ] Supabase Google OAuth provider configured — `config.toml` already has `[auth.external.google] enabled = true`. Need valid `GOOGLE_CLIENT_ID`/`SECRET` in `.env.development`.
- [ ] `.env.development` populated — run `make up` which auto-creates from `.env.example` and fills Supabase URLs
- [ ] `make up` runs successfully (Docker + Supabase local containers)
- [ ] Google Cloud Console: OAuth consent screen configured, `http://localhost:3000/auth/callback` in authorized redirect URIs

### External Dependencies

- Docker (for Supabase local)
- Google Cloud Console OAuth credentials
- MoMorph media files (time-limited URLs — download in Phase 0)

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following task order (Phase 0 → 1 → 2 → 3 → 4)

---

## Notes

- **Font migration**: Montserrat replaces Geist as the primary display font. Keep both loaded — Geist may still be used by other pages. Evaluate project-wide after more screens are implemented.
- **No database schema changes**: Login uses Supabase Auth's built-in `auth.users` table. No custom profiles table needed for US1.
- **Language selector (US2) is self-contained**: Cookie-based, simple translations map. No full i18n library. Can be deferred without blocking US1.
- **Shared components**: Header and Footer accept `children` props for flexibility across pages (login page has language selector, other pages may have navigation).
- **Media URLs expire**: MoMorph download URLs expire in 10 minutes. Must download during Phase 0 implementation, not during planning. For the background image, use `get_media_file` with `nodeId: "662:14389"`.
- **Root page redirect**: The existing `src/app/page.tsx` (default Next.js scaffold) will be replaced with a redirect — either to `/login` or `/home` depending on auth state. This is handled by middleware, so the root page can simply redirect to `/login`.
