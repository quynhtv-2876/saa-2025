# Tasks: Login

**Frame**: `GzbNeVGJHz-Login`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2)
- **|**: File path affected by this task

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Download assets, configure fonts, design tokens, testing infra.

- [x] T001 Download media assets from MoMorph (saa-logo.png, root-further.png, vn-flag.svg, google-icon.svg) using `get_media_files` and save to `public/assets/login/` | public/assets/login/
- [x] T002 Download key visual background image using `get_media_file` with nodeId `662:14389`, convertType `jpg`, save to `public/assets/login/key-visual-bg.jpg` | public/assets/login/key-visual-bg.jpg
- [x] T003 [P] Install testing dependencies: `yarn add -D vitest @testing-library/react @testing-library/jest-dom jsdom` and create `vitest.config.ts` | vitest.config.ts
- [x] T004 [P] Update `globals.css` — add design tokens from design-style.md: colors (--color-bg-dark, --color-btn-login, --color-btn-login-hover, --color-btn-login-active, --color-text-white, --color-text-dark, --color-divider, --color-error), gradients, Montserrat font variables | src/app/globals.css
- [x] T005 [P] Update `layout.tsx` — load Montserrat + Montserrat Alternates via `next/font/google`, add CSS variables to body className, keep existing Geist fonts | src/app/layout.tsx
- [x] T006 [P] Create GoogleIcon inline SVG component from downloaded google-icon.svg | src/components/icons/GoogleIcon.tsx
- [x] T007 [P] Create ChevronDownIcon inline SVG component (standard chevron-down arrow) | src/components/icons/ChevronDownIcon.tsx
- [x] T008 [P] Create SpinnerIcon animated loading spinner SVG component | src/components/icons/SpinnerIcon.tsx
- [x] T009 [P] Create auth types: `AuthErrorCode` enum (unauthorized, oauth_cancelled, network, session_expired), error message map (Vietnamese), auth state types | src/types/auth.ts

---

## Phase 2: Foundation (Auth Infrastructure)

**Purpose**: Auth flow end-to-end — BLOCKS all user story work

**CRITICAL**: No user story work can begin until this phase is complete

- [x] T010 Update Supabase config — add `"http://localhost:3000/auth/callback"` to `additional_redirect_urls` array | supabase/config.toml
- [x] T011 Create root middleware — import createClient from `@/libs/supabase/middleware`, call `supabase.auth.getUser()` to refresh session, MUST return `supabaseResponse` (not NextResponse.next()), redirect auth users from `/login` to `/home`, redirect unauth users from protected routes to `/login`, configure matcher to exclude static files | src/middleware.ts
- [x] T012 Create OAuth callback route handler — extract `code` from searchParams, call `exchangeCodeForSession(code)`, validate email domain `@sun-asterisk.com`, handle all error cases (no code → oauth_cancelled, exchange fail → network, wrong domain → sign out + unauthorized), success → redirect `/home` | src/app/auth/callback/route.ts
- [x] T013 Replace default Next.js scaffold page with redirect to `/login` | src/app/page.tsx
- [x] T014 Create placeholder home page — minimal "Welcome to SAA 2025" with user email display and sign-out button, serves as redirect target after login | src/app/home/page.tsx

**Checkpoint**: `make up` starts Supabase. Auth callback flow works end-to-end. Authenticated users redirected from `/login` to `/home`. Unauthenticated users redirected from `/home` to `/login`.

---

## Phase 3: User Story 1 - Login with Google (Priority: P1) MVP

**Goal**: Complete login page with Google OAuth, error handling, and full responsive design

**Independent Test**: Navigate to `/login`, click "LOGIN With Google", complete OAuth, verify redirect to `/home`. Test all error states via `?error=` params.

### Layout Components (US1)

- [x] T015 [P] [US1] Create Header component — fixed position, semi-transparent bg (#0B0F12/80%), backdrop-blur, logo left + children slot right, responsive padding (px:144 desktop / px:60 tablet / px:20 mobile), z-index:10 | src/components/layout/Header.tsx
- [x] T016 [P] [US1] Create Footer component — copyright text "Bản quyền thuộc về Sun* (c) 2025", border-top on desktop/tablet, responsive padding and typography (Montserrat Alternates desktop / Montserrat mobile), flex center | src/components/layout/Footer.tsx

### Login Components (US1)

- [x] T017 [P] [US1] Create HeroSection component — full-viewport container with bg-dark, background key visual image (next/image fill + priority), left gradient overlay (desktop only), bottom gradient overlay, ROOT FURTHER logo image (responsive: 451x200 desktop / 350x155 tablet / 247x109 mobile), description text, children slot for login button | src/components/login/HeroSection.tsx
- [x] T018 [P] [US1] Create LoginButton client component — golden bg (#FFEA9E), "LOGIN With Google" text + GoogleIcon, loading state (SpinnerIcon + "Đang xử lý..." + disabled + opacity-70), onClick calls `supabase.auth.signInWithOAuth` with absolute redirectTo URL, hover/active/focus-visible states per design-style.md, double-click prevention, ARIA attributes | src/components/login/LoginButton.tsx
- [x] T019 [P] [US1] Create ErrorToast client component — reads error code prop, maps to Vietnamese message from auth types, auto-dismiss after 5s with fade-out animation, dismissible via Escape key, positioned fixed top-24 center z-30 | src/components/login/ErrorToast.tsx

### Login Page (US1)

- [x] T020 [US1] Create login page — Server Component, export metadata (title: "Đăng nhập | SAA 2025"), read searchParams.error, compose HeroSection + LoginButton + Header (with placeholder right slot) + Footer + ErrorToast, full-viewport layout (overflow hidden desktop, auto mobile) | src/app/login/page.tsx

### Responsive & Visual Polish (US1)

- [x] T021 [US1] Verify responsive rendering at all breakpoints — test login page at 375px, 768px, 1024px, 1440px widths, verify all design-style.md values match (spacing, typography, border-radius, component sizes) | src/app/login/page.tsx

**Checkpoint**: Login page renders pixel-perfect at all breakpoints. Login button triggers Google OAuth. All error toasts display correctly. Full auth flow works end-to-end (button → Google → callback → /home).

---

## Phase 4: User Story 2 - Language Selection (Priority: P2)

**Goal**: Language switching with dropdown and cookie persistence

**Independent Test**: Click language selector, choose different language, verify text updates and persists across reload.

- [x] T022 [P] [US2] Create translations map — key-value objects for vi/en/ja with all Login page strings (heroDesc, loginBtn, copyright, errorMessages) | src/i18n/translations.ts
- [x] T023 [US2] Create LanguageSelector client component — dropdown with VN flag + "VN" text + ChevronDownIcon, click toggles dropdown with animation (opacity + translateY, 200ms ease-out), chevron rotates 180deg on open, outside click and Escape closes dropdown, on select sets `locale` cookie (SameSite:Lax, Path:/, Max-Age:365d) and updates display, hover bg (white/10%), ARIA (role=button, aria-haspopup=listbox, aria-expanded), focus-visible outline | src/components/layout/LanguageSelector.tsx
- [x] T024 [US2] Integrate LanguageSelector into Header — replace placeholder right slot with LanguageSelector component | src/components/layout/Header.tsx
- [x] T025 [US2] Update Login page components to use translations — read locale from cookie server-side, pass to client components, update HeroSection description text, LoginButton text, Footer copyright text | src/app/login/page.tsx

**Checkpoint**: Language selector opens/closes with animation. Switching language updates all page text. Preference persists across page reload and new sessions.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility, performance, final quality

- [x] T026 [P] Audit keyboard navigation — verify tab order (LanguageSelector → LoginButton), Enter/Space triggers actions, Escape closes dropdown, focus-visible indicators match design-style.md (btn: #FFEA9E outline, lang: #FFFFFF outline) | src/components/
- [x] T027 [P] Verify touch targets — ensure LoginButton min-height 44px on mobile (design shows 40px, constitution requires 44px), verify language selector touch area | src/components/login/LoginButton.tsx
- [x] T028 [P] Optimize images — add explicit `sizes` attribute to all next/image components, verify `priority` on above-fold images (bg, root-further, logo), compress key-visual-bg.jpg to ≤200KB | src/components/login/HeroSection.tsx
- [x] T029 [P] Verify full-viewport layout — no scrollbar on desktop/tablet (overflow:hidden), allow scroll on mobile if viewport height < 700px (min-height:100vh + overflow-y:auto) | src/app/login/page.tsx
- [x] T030 Verify font loading — no FOUT with Montserrat, next/font preloading works, font variables applied correctly at all breakpoints | src/app/layout.tsx

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundation (Phase 2)**: Depends on T004, T005, T009 from Setup (design tokens, fonts, auth types)
- **US1 (Phase 3)**: Depends on Phase 2 completion (auth infra must work first)
- **US2 (Phase 4)**: Depends on Phase 3 completion (login page must exist to add language to)
- **Polish (Phase 5)**: Depends on Phase 4 completion (all features must be built)

### Within Each Phase

- Tasks marked [P] can run in parallel
- Non-[P] tasks must run sequentially in listed order
- Each phase checkpoint MUST pass before moving to next phase

### Parallel Opportunities

**Phase 1 — Maximum parallelism (7 parallel tasks)**:
- T003 + T004 + T005 + T006 + T007 + T008 + T009 can all run in parallel (different files, no dependencies)
- T001 and T002 run first (assets needed by T006)

**Phase 2 — Limited parallelism**:
- T010 must run first (Supabase config)
- T011 and T012 can run in parallel (middleware and callback are independent files)
- T013 and T014 can run in parallel after T011

**Phase 3 — Good parallelism**:
- T015 + T016 + T017 + T018 + T019 can all run in parallel (independent components)
- T020 depends on all above (composes them)
- T021 depends on T020

**Phase 4 — Some parallelism**:
- T022 runs first (translations data)
- T023 depends on T022
- T024 + T025 depend on T023

**Phase 5 — Maximum parallelism**:
- T026 + T027 + T028 + T029 can all run in parallel
- T030 runs last (final verification)

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 (Setup) + Phase 2 (Foundation)
2. Complete Phase 3 (US1 — Login with Google)
3. **STOP and VALIDATE**: Test full auth flow end-to-end manually
4. Deploy if ready — Login with Google works, language selector is placeholder

### Incremental Delivery

1. Phase 1 + 2 → Auth infra works
2. Phase 3 (US1) → Login page works → Test → Deploy MVP
3. Phase 4 (US2) → Language selector works → Test → Deploy
4. Phase 5 → Polish → Final test → Deploy

---

## Notes

- Commit after each task or logical group
- Run `yarn dev` after each component creation to verify rendering
- Run `yarn lint` before committing
- Mark tasks complete as you go: `[x]`
- Media download URLs expire in 10 minutes — do T001 + T002 first in Phase 1
- The `get_media_file` tool is needed for the background image (T002) since it's not in `get_media_files` response
