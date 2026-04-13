# Feature Specification: Login

**Frame ID**: `662:14387` (Desktop) / `6885:8963` (Mobile)
**Frame Name**: `Login` / `[iOS] Login`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**MoMorph Screen ID**: `GzbNeVGJHz` (Desktop) / `8HGlvYGJWq` (Mobile)
**Created**: 2026-04-08
**Last Reviewed**: 2026-04-08
**Status**: Reviewed

---

## Overview

The Login screen is the entry point of the SAA 2025 (Sun Annual Awards) application. It presents a full-viewport dark landing page with the "ROOT FURTHER" branding and a single "Login With Google" button as the primary call-to-action. The screen also includes a language selector (Vietnamese/other) in the header and a copyright footer.

This is a Google OAuth-only authentication flow — there are no traditional email/password form fields. Authentication uses **redirect-based OAuth** (not popup) for Cloudflare Workers edge compatibility.

---

## User Scenarios & Testing

### User Story 1 - Login with Google (Priority: P1)

As a Sun* employee, I want to log in using my Google account so that I can access the SAA 2025 platform quickly without creating a separate account.

**Why this priority**: This is the sole authentication method — without it, no user can access the application.

**Independent Test**: Navigate to `/login`, click "LOGIN With Google", complete Google OAuth, verify redirect to `/home`.

**Acceptance Scenarios**:

1. **Given** the user is on the Login page and not authenticated, **When** they click "LOGIN With Google", **Then** the browser redirects to the Google OAuth consent screen (redirect-based, not popup).

2. **Given** the user completes Google OAuth successfully with a valid `@sun-asterisk.com` email, **When** the OAuth callback returns to `/auth/callback`, **Then** a Supabase session is created via httpOnly cookie and the user is redirected to the Homepage (`/home`).

3. **Given** the user completes Google OAuth with a non-`@sun-asterisk.com` email, **When** the OAuth callback returns, **Then** the user is redirected back to `/login?error=unauthorized` and a toast/banner error message is displayed: "Vui lòng sử dụng email Sun* để đăng nhập." The login button returns to its default state.

4. **Given** the user cancels the Google OAuth flow or an OAuth error occurs, **When** the browser returns to `/login?error=oauth_cancelled`, **Then** the page displays normally with no persistent error. A transient toast MAY be shown: "Đăng nhập đã bị hủy."

5. **Given** the login button is clicked, **When** the browser is preparing to redirect to Google, **Then** the button shows a loading state (spinner icon replaces Google icon, text changes to "Đang xử lý...", button becomes disabled with `cursor: not-allowed` and reduced opacity).

6. **Given** the user is already authenticated (has valid Supabase session), **When** they navigate to `/login`, **Then** they are automatically redirected to `/home` via server-side middleware (no flash of login page).

7. **Given** the OAuth flow is in progress, **When** the user presses the browser back button, **Then** they return to the Login page in its default (non-loading) state.

---

### User Story 2 - Language Selection (Priority: P2)

As a user, I want to switch the display language so that I can use the application in my preferred language.

**Why this priority**: Enhances accessibility for non-Vietnamese speakers but not required for core login functionality.

**Independent Test**: Click the language selector, select a different language, verify the UI text updates.

**Acceptance Scenarios**:

1. **Given** the user is on the Login page, **When** they click the "VN" language selector, **Then** a dropdown overlay appears showing available languages (linked frame: `Dropdown-ngôn ngữ`, screen_id: `hUyaaugye2`).

2. **Given** the language dropdown is open, **When** the user selects a different language, **Then** the page text updates to the selected language, the selector shows the new language code + flag, and the dropdown closes.

3. **Given** the language dropdown is open, **When** the user clicks outside the dropdown or presses Escape, **Then** the dropdown closes without changing the language.

4. **Given** the user has selected a language, **When** they navigate to other pages after login, **Then** the selected language persists across the session (stored in cookie).

5. **Given** the user returns to the site in a new session, **When** the Login page loads, **Then** the language from the previous session's cookie is applied (or browser default locale as fallback).

> **Note**: Available languages and dropdown UI are defined in the `Dropdown-ngôn ngữ` frame spec. The exact language list (predicted: VN, EN, JP) should be confirmed from that spec.

---

### Edge Cases

- **Google OAuth service unavailable**: Display a user-friendly error banner at the top of the hero section: "Không thể kết nối với Google. Vui lòng thử lại sau." Button returns to default state.
- **Browser blocks popups**: Not applicable — this implementation uses redirect-based OAuth, not popups.
- **Network interruption during OAuth**: The OAuth callback route handles errors gracefully. If the callback URL contains an error parameter, redirect to `/login?error=network` and display an appropriate message.
- **Extremely slow connection**: Button loading state persists. No client-side timeout — the browser redirect handles the loading experience.
- **Double-click prevention**: Button is disabled immediately on first click. Re-enabled only if the user navigates back.
- **Deep link with error params**: `/login?error=session_expired` → display "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại."

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Node ID (Desktop) | Node ID (Mobile) | Description | Interactions |
|-----------|-------------------|-------------------|-------------|--------------|
| A_Header | 662:14391 | 6885:8972 | Fixed header with semi-transparent dark bg | Always visible at top |
| A.1_Logo | I662:14391;186:2166 | 6885:8977 | Sun Annual Awards 2025 logo | Non-interactive |
| A.2_Language | I662:14391;186:1601 | 6885:8976 | Language selector (VN + flag + chevron) | Click → open dropdown overlay |
| B_Bìa | 662:14393 | - | Hero section with bg image and content | Static container |
| B.1_Key Visual | 2939:9548 | 6885:8967 | "ROOT FURTHER" branding image | Non-interactive |
| B.2_Content | 662:14753 | 6885:8968 | Description text (2 lines) | Non-interactive |
| B.3_Login | 662:14426 | 6885:8969 | "LOGIN With Google" button with Google icon | Click → Google OAuth redirect |
| D_Footer | 662:14447 | 6885:8970 | Copyright footer with border-top (desktop) | Non-interactive |

> **See [design-style.md](design-style.md) for complete visual specifications, colors, typography, spacing, and component states.**

### Navigation Flow

- **Entry points**: Direct URL `/login`, unauthenticated redirect from any protected route, deep link with error params
- **Exit points**: 
  - Successful Google OAuth → `/home` (Homepage SAA)
  - Language selector click → Language Dropdown (overlay on current page)
- **Triggers**: "LOGIN With Google" button click, Language selector click

### Visual Requirements

- **Responsive breakpoints**: Mobile (<768px), Tablet (768-1023px), Desktop (≥1024px)
- **Animations/Transitions**: Button hover/active states (150ms ease-in-out), language dropdown open/close (200ms ease-out), loading spinner rotation
- **Full viewport**: The page MUST fill the full viewport height with no scrollbar on desktop. On mobile, content is positioned absolutely and may require scroll only if viewport height < 700px.

### Accessibility Requirements

- **Color contrast**: White (#FFFFFF) text on dark (#00101A) background = contrast ratio ~19.5:1 (passes WCAG AAA)
- **Button text**: Dark (#00101A) text on yellow (#FFEA9E) background = contrast ratio ~14.7:1 (passes WCAG AAA)
- **Touch targets**: Login button height ≥44px on all breakpoints (60px desktop, 40px mobile — mobile is borderline, pad to 44px with touch area)
- **Tab order**: Logo (skip) → Language selector → Login button
- **Focus indicators**: 
  - Login button: `outline: 2px solid #FFEA9E; outline-offset: 2px` on focus-visible
  - Language selector: `outline: 2px solid #FFFFFF; outline-offset: 2px` on focus-visible
- **Keyboard handling**:
  - Login button: `Enter` or `Space` triggers OAuth redirect
  - Language selector: `Enter` or `Space` opens dropdown, `Escape` closes dropdown
- **ARIA attributes**:
  - Login button: `role="button"`, `aria-label="Đăng nhập bằng Google"`
  - Language selector: `role="button"`, `aria-haspopup="listbox"`, `aria-expanded="false|true"`, `aria-label="Chọn ngôn ngữ"`
- **Screen reader**: Logo image has `alt="Sun Annual Awards 2025"`, ROOT FURTHER image has `alt="ROOT FURTHER - Sun Annual Awards 2025"`

---

## Requirements

### Functional Requirements

- **FR-001**: System MUST authenticate users exclusively via Google OAuth using Supabase Auth with redirect-based flow.
- **FR-002**: System MUST redirect authenticated users from `/login` to `/home` via server-side middleware (no client-side flash).
- **FR-003**: System MUST display a loading state on the login button during OAuth redirect preparation.
- **FR-004**: System MUST handle OAuth errors gracefully — redirect back to `/login?error={code}` and display localized error messages.
- **FR-005**: System MUST support language switching via dropdown overlay. Available languages are determined by the dropdown component spec.
- **FR-006**: System MUST persist the selected language preference in a cookie across sessions.
- **FR-007**: System MUST display the login page in full-viewport mode (no scroll on desktop, minimal scroll on small mobile).
- **FR-008**: System MUST be fully responsive across mobile (<768px), tablet (768-1023px), and desktop (≥1024px) breakpoints.
- **FR-009**: System MUST display appropriate error messages for URL query params: `error=unauthorized`, `error=oauth_cancelled`, `error=network`, `error=session_expired`.

### Technical Requirements

- **TR-001**: Use Supabase Auth `signInWithOAuth({ provider: 'google', options: { redirectTo: '/auth/callback' } })` for authentication.
- **TR-002**: Use `@supabase/ssr` for secure session management with httpOnly cookies.
- **TR-003**: All media assets (logo, key visual, icons) MUST be loaded via `next/image` with proper sizing and `priority` for above-the-fold images.
- **TR-004**: The login page layout MUST be a Server Component. The login button and language selector MUST be Client Components (need `onClick` / state).
- **TR-005**: The page MUST be edge-compatible for Cloudflare Workers deployment (no Node.js-only APIs).
- **TR-006**: Use **Montserrat** (primary) and **Montserrat Alternates** (footer desktop) fonts loaded via `next/font/google`. This differs from the project's default Geist font — the constitution should be updated to reflect this design requirement.
- **TR-007**: Page MUST include SEO metadata: `<title>Đăng nhập | SAA 2025</title>`, `<meta name="description" content="Đăng nhập vào Sun Annual Awards 2025">`.

### Key Entities

- **User Session**: Managed by Supabase Auth, stored in httpOnly cookies via `@supabase/ssr` middleware.
- **Language Preference**: Stored in a `locale` cookie (`SameSite: Lax`, `Path: /`, `Max-Age: 365 days`).
- **Error State**: Transient, derived from URL query parameter `error`. No persistent storage.

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| Supabase Auth `/auth/v1/authorize` | GET | Initiate Google OAuth redirect | Exists (Supabase built-in) |
| Supabase Auth `/auth/v1/callback` | GET | Handle OAuth callback from Google | Exists (Supabase built-in) |
| `/auth/callback` (Next.js route) | GET | Exchange auth code for session, set cookies, redirect to `/home` or `/login?error=...` | **New** |
| `/login` (Next.js page) | GET | Render login page, handle `?error=` query params | **New** |

---

## State Management

### Local Component State (Client Components)

- `isLoading`: Boolean — tracks OAuth redirect preparation (LoginButton component)
- `isDropdownOpen`: Boolean — language dropdown visibility (LanguageSelector component)
- `errorMessage`: String | null — derived from URL `?error=` param, displayed as toast/banner (LoginPage component)

### Server/Middleware State

- `session`: Supabase user session — checked in middleware to redirect authenticated users away from `/login`
- `locale`: Cookie value — read server-side to determine initial language for SSR

### Global State Needs

- None required for the Login page. Session and locale are managed via cookies/middleware.

### Loading & Error States

| State | Trigger | UI Change |
|-------|---------|-----------|
| Default | Page load | Login button active, no error |
| Loading | Button click | Button disabled, spinner, "Đang xử lý..." |
| Error: unauthorized | `?error=unauthorized` | Toast: "Vui lòng sử dụng email Sun* để đăng nhập." |
| Error: oauth_cancelled | `?error=oauth_cancelled` | Toast: "Đăng nhập đã bị hủy." (auto-dismiss 5s) |
| Error: network | `?error=network` | Toast: "Không thể kết nối. Vui lòng thử lại." |
| Error: session_expired | `?error=session_expired` | Toast: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại." |

---

## Success Criteria

### Measurable Outcomes

- **SC-001**: User can complete Google OAuth login in exactly 1 click (button click → redirect → callback → homepage).
- **SC-002**: Login page LCP (Largest Contentful Paint) under 2.5 seconds on 4G connection.
- **SC-003**: Language switch takes effect immediately without full page reload.
- **SC-004**: All interactive elements are keyboard-accessible (Tab, Enter, Space, Escape).
- **SC-005**: Page passes Lighthouse accessibility audit score ≥ 90.
- **SC-006**: No layout shift (CLS = 0) — images use explicit width/height, fonts preloaded.

---

## Out of Scope

- Email/password authentication (not in design)
- User registration flow (Google OAuth handles this via Supabase)
- "Remember me" functionality (session persistence handled by Supabase cookies)
- Social login providers other than Google
- Admin login flow
- Language dropdown component internals (separate spec: screen_id `hUyaaugye2`)
- Error page screens (403, 404 — separate specs exist)

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [x] Screen flow documented (`.momorph/contexts/SCREENFLOW.md`)
- [ ] Media assets downloaded from MoMorph (logos, key visual, icons)
- [ ] Language dropdown component spec created (screen_id: `hUyaaugye2`)

---

## Notes

- The login screen uses Google OAuth exclusively — there is no email/password form. The entire authentication flow is delegated to Supabase Auth.
- The "ROOT FURTHER" title is an image asset, not rendered text. It MUST be loaded from MoMorph media files via `next/image`.
- **Font decision required**: The design uses **Montserrat** throughout, which differs from the project's default Geist font. This MUST be resolved before implementation — either update the constitution to use Montserrat project-wide, or load both font families.
- The language selector links to the "Dropdown-ngôn ngữ" frame (screen_id: `hUyaaugye2`) — this dropdown component spec should be created separately before implementing US2.
- The background key visual is a large decorative image with specific positioning. Use `next/image` with `fill`, `object-cover`, and appropriate `object-position` values from design-style.md.
- OAuth MUST use redirect-based flow (not popup) for Cloudflare Workers edge compatibility.
