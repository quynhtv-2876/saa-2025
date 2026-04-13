# Feature Specification: Homepage SAA

**Frame ID**: `2167:9022` (Desktop) / `6885:8963` (Mobile)
**Frame Name**: `Homepage SAA` / `[iOS] Home`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**MoMorph Screen ID**: `i87tDx10uM` (Desktop) / `OuH1BUTYT0` (Mobile)
**Created**: 2026-04-13
**Last Reviewed**: 2026-04-13
**Status**: Reviewed

---

## Overview

The Homepage SAA is the main landing page for authenticated users of the Sun Annual Awards 2025 application. It features a hero section with "ROOT FURTHER" branding and a countdown timer to the event, an awards category grid showcasing 6 award types, a Sun*Kudos promotional section, and full navigation (header + footer). The page is the primary hub that connects users to Awards Information and Sun*Kudos features.

---

## User Scenarios & Testing

### User Story 1 - View Homepage with Countdown (Priority: P1)

As an authenticated Sun* employee, I want to see the event countdown and key information so that I know when SAA 2025 is happening.

**Why this priority**: This is the first screen users see after login — it must load correctly and display the countdown.

**Independent Test**: Login → verify redirect to `/home`, countdown displays and updates, hero section renders with ROOT FURTHER branding.

**Acceptance Scenarios**:

1. **Given** the user is authenticated, **When** they navigate to `/home`, **Then** the homepage renders with hero section (ROOT FURTHER, countdown, event info, CTA buttons), awards grid, Sun*Kudos section, and footer.

2. **Given** the event has not started, **When** the page loads, **Then** the countdown displays remaining days/hours/minutes with zero-padded 2-digit numbers, "Coming soon" subtitle is visible, and the timer updates in real-time (every minute).

3. **Given** the event start time has passed, **When** the page loads, **Then** the countdown shows "00" for all units and the "Coming soon" subtitle is hidden.

4. **Given** the user is NOT authenticated, **When** they navigate to `/home`, **Then** they are redirected to `/login` via middleware.

---

### User Story 2 - Navigate to Awards Information (Priority: P1)

As a user, I want to explore award categories so that I can learn about each award type.

**Why this priority**: Core navigation — connects users to the main content.

**Independent Test**: Click "ABOUT AWARDS" button or any award card "Chi tiết" link → verify navigation to `/awards` (with correct hash anchor for cards).

**Acceptance Scenarios**:

1. **Given** the user is on the homepage, **When** they click the "ABOUT AWARDS" CTA button, **Then** they navigate to the Awards Information page (`/awards`).

2. **Given** the user is on the homepage, **When** they click an award card's image, title, or "Chi tiết" link, **Then** they navigate to `/awards#{slug}` where `{slug}` is the kebab-case award name (e.g., `top-talent`, `top-project`), and the browser auto-scrolls to the corresponding award detail section.

3. **Given** the user hovers over an award card, **Then** the card shows a subtle lift effect with border/glow highlight.

4. **Given** the user sees the CTA buttons, **Then** "ABOUT AWARDS" is shown in filled/gold state and "ABOUT KUDOS" in outline state. **When** hovering over either button, **Then** both buttons swap: filled ↔ outline states.

**Award Slug Mapping**:

| Award Name | Slug |
|------------|------|
| Top Talent | `top-talent` |
| Top Project | `top-project` |
| Top Project Leader | `top-project-leader` |
| Best Manager | `best-manager` |
| Signature 2025 - Creator | `signature-2025-creator` |
| MVP (Most Valuable Person) | `mvp` |

---

### User Story 3 - Navigate to Sun*Kudos (Priority: P1)

As a user, I want to access the Sun*Kudos feature so that I can participate in the recognition movement.

**Why this priority**: Sun*Kudos is a key new feature of SAA 2025 — must be discoverable from the homepage.

**Independent Test**: Click "ABOUT KUDOS" button or Sun*Kudos section "Chi tiết" → verify navigation to `/kudos`.

**Acceptance Scenarios**:

1. **Given** the user is on the homepage, **When** they click the "ABOUT KUDOS" CTA button, **Then** they navigate to the Sun*Kudos page (`/kudos`).

2. **Given** the user is on the homepage, **When** they click the "Chi tiết" button in the Sun*Kudos promotional section, **Then** they navigate to `/kudos`.

---

### User Story 4 - Header Navigation (Priority: P1)

As a user, I want to navigate between main sections using the header so that I can access any part of the app.

**Why this priority**: Header navigation is used on every authenticated page — it's the primary wayfinding mechanism.

**Independent Test**: Verify all header links navigate correctly. Verify active state on "About SAA 2025". Verify bell, avatar, and language selector open overlays.

**Acceptance Scenarios**:

1. **Given** the user is on the homepage, **Then** the header shows: Logo, "About SAA 2025" (selected/active state), "Award Information", "Sun* Kudos", notification bell, language selector, user avatar.

2. **Given** "About SAA 2025" is the active nav item, **When** the user clicks it, **Then** the page scrolls to the top.

3. **Given** the user clicks "Award Information", **Then** they navigate to `/awards`.

4. **Given** the user clicks "Sun* Kudos", **Then** they navigate to `/kudos`.

5. **Given** the user clicks the notification bell, **Then** a notification panel opens.

6. **Given** the user clicks the user avatar, **Then** a profile dropdown opens (Profile, Sign out, Admin Dashboard for admins).

7. **Given** the user clicks the logo, **Then** the page navigates to `/home` (or scrolls to top if already on homepage).

---

### User Story 5 - Floating Widget Button (Priority: P2)

As a user, I want quick access to actions via the floating widget so that I can perform common tasks faster.

**Acceptance Scenarios**:

1. **Given** the user is on the homepage, **Then** a floating widget button (pill shape, golden background) is fixed at the bottom-right of the screen.

2. **Given** the user clicks the widget, **Then** a quick action menu opens.

---

### Edge Cases

- **Countdown reaches zero**: Timer shows 00/00/00, "Coming soon" hidden. No navigation change.
- **Event datetime not configured**: Fallback to showing 00/00/00 with "Coming soon" hidden.
- **No awards data**: Award cards should still render from static content (hardcoded categories).
- **Long award descriptions**: Truncate to 2 lines with ellipsis (...).

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | ID | Description | Interactions |
|-----------|-----|-------------|--------------|
| A1_Header | 2167:9091 | Navigation bar (logo, links, bell, lang, avatar) | Click links → navigate, active state |
| 3.5_Keyvisual | 2167:9027 | Hero section with ROOT FURTHER, bg image | Static visual |
| B1_Countdown | 2167:9035 | Countdown timer (Days/Hours/Minutes) | Real-time update |
| B2_Event Info | 2167:9053 | Event date, location, broadcast info | Static display |
| B3_CTA | 2167:9062 | "ABOUT AWARDS" + "ABOUT KUDOS" buttons | Click → navigate |
| B4_Content | 5001:14827 | Root Further description paragraph | Static text |
| C1_Header Awards | 2167:9069 | Section title "Hệ thống giải thưởng" | Static |
| C2_Award List | 5005:14974 | 6 award cards in 3-column grid (desktop) | Click → navigate, hover effect |
| D1_Sunkudos | 3390:10349 | Sun*Kudos promotional section | Click "Chi tiết" → navigate |
| 6_Widget Button | 5022:15169 | Floating action button (bottom-right) | Click → open menu |
| 7_Footer | 5001:14800 | Footer with logo, nav links, copyright | Click links → navigate |

> **See [design-style.md](design-style.md) for complete visual specifications.**

### Navigation Flow

- **Entry**: Redirect from `/login` after successful auth, or direct URL `/home`
- **Exits**:
  - "ABOUT AWARDS" / award cards → `/awards` or `/awards#{slug}`
  - "ABOUT KUDOS" / Sun*Kudos "Chi tiết" → `/kudos`
  - Header links → `/awards`, `/kudos`
  - Notification bell → notification panel (overlay)
  - User avatar → profile dropdown (overlay)
  - Widget button → action menu (overlay)

### Responsive Behavior

- **Desktop (≥1024px)**: Award cards in 3-column grid, full header with text links
- **Tablet (768-1023px)**: Award cards in 2-column grid, condensed header
- **Mobile (<768px)**: Award cards in 2-column grid, mobile header (logo + icons), bottom navigation bar, vertical stacking of sections

### Accessibility Requirements

- **Tab order**: Header links (Logo → About SAA → Awards → Kudos → Bell → Language → Avatar) → CTA buttons → Award cards (row by row) → Sun*Kudos "Chi tiết" → Footer links
- **Focus indicators**: All interactive elements MUST show `outline: 2px solid #FFEA9E; outline-offset: 2px` on `focus-visible`
- **Keyboard**: Enter/Space activates buttons and links. Award cards are tabbable as link groups.
- **Screen reader**: Award card images have descriptive alt text (e.g., `alt="Top Talent award badge"`). Countdown has `aria-live="polite"` region. Section headings use semantic `<h2>` tags.
- **ARIA**: Nav links have `aria-current="page"` for active state. Notification bell has `aria-label="Thông báo"`. Widget button has `aria-label="Menu hành động nhanh"`.
- **Color contrast**: White (#FFF) on #00101A = 19.5:1 (AAA). Gold (#FFEA9E) on #00101A = 14.7:1 (AAA). All pass WCAG AA.

---

## Requirements

### Functional Requirements

- **FR-001**: Page MUST require authentication. Unauthenticated users MUST be redirected to `/login`.
- **FR-002**: Countdown timer MUST calculate remaining time to a configurable event datetime (ISO-8601 env variable) and update in real-time (every minute).
- **FR-003**: When countdown reaches zero, "Coming soon" text MUST be hidden and timer MUST show 00/00/00.
- **FR-004**: Award cards MUST navigate to `/awards#{slug}` on click (image, title, or "Chi tiết").
- **FR-005**: CTA buttons MUST navigate to `/awards` and `/kudos` respectively.
- **FR-006**: Header nav MUST show active state (yellow text + underline) for current page.
- **FR-007**: Award card descriptions MUST truncate at 2 lines with ellipsis.
- **FR-008**: Page MUST be fully responsive (mobile/tablet/desktop).
- **FR-009**: All text MUST come from the i18n translations map.

### Technical Requirements

- **TR-001**: Countdown event datetime MUST be configurable via environment variable (e.g., `NEXT_PUBLIC_EVENT_DATETIME`).
- **TR-002**: Page MUST be a Server Component with countdown as a Client Component (needs `setInterval`).
- **TR-003**: Award card data MUST be defined as a typed constant array (not fetched from API at this stage).
- **TR-004**: Reuse shared Header and Footer components from Login screen implementation.
- **TR-005**: Header MUST be extended with navigation links, notification, and user avatar for authenticated pages.
- **TR-006**: Countdown digits use a **Digital Numbers** font (not Montserrat) — load via `next/font/local` or a web font source.
- **TR-007**: Award card images have `mix-blend-mode: screen` and gold glow shadow — these are CSS effects on top of static image assets.

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| Supabase Auth `getUser()` | - | Verify authentication in middleware | Exists |
| No new API endpoints | - | All content is static/client-side at this stage | - |

---

## State Management

### Local Component State (Client Components)
- `countdown`: `{ days: number, hours: number, minutes: number }` — updated every minute via `setInterval`
- `isCountdownExpired`: Boolean — hides "Coming soon" when true
- `ctaHovered`: `'awards' | 'kudos' | null` — tracks which CTA is hovered to swap filled/outline states

### Server State
- `user`: Supabase session — checked in middleware and server component
- `locale`: Cookie value — read server-side for i18n SSR

### Loading States
- **Page load**: Server-rendered HTML appears immediately (SSR). Countdown initializes on client hydration.
- **Images**: Award card images and hero bg use `next/image` with `priority` for above-fold, `loading="lazy"` for below-fold. Skeleton/placeholder not needed (dark bg serves as natural placeholder).
- **Countdown hydration**: Show "00" for all units until client `useEffect` calculates real values (prevents hydration mismatch).

---

## Success Criteria

- **SC-001**: Countdown updates every minute and shows correct remaining time.
- **SC-002**: All 6 award cards render with image, title, description (truncated), and "Chi tiết" link.
- **SC-003**: All navigation links work correctly (header, CTA buttons, award cards, footer).
- **SC-004**: Page renders correctly at mobile (375px), tablet (768px), and desktop (1440px).
- **SC-005**: Active nav state shows on "About SAA 2025" when on homepage.

---

## Out of Scope

- Notification panel internals (separate spec)
- Profile dropdown internals (separate spec: `z4sCl3_Qtk`)
- Widget button menu internals (separate spec)
- Awards Information page (separate screen)
- Sun*Kudos page (separate screen)
- Dynamic award data from API (future — currently static)

---

## Dependencies

- [x] Login screen implemented (shared Header, Footer, LanguageSelector)
- [x] Constitution v1.1.0 (Montserrat font, i18n, dark theme)
- [x] Screen flow documented (`.momorph/contexts/SCREENFLOW.md`)
- [ ] Header component extended with nav links for authenticated pages
- [ ] Award card media assets downloaded from MoMorph
- [ ] Digital Numbers font sourced for countdown

---

## Notes

- The Header on the homepage is significantly more complex than the Login header — it adds navigation links with active states, notification bell, and user avatar. The existing Header component needs to be extended or a new AuthenticatedHeader variant created.
- Award categories are hardcoded (6 fixed categories) — no API needed at this stage.
- The countdown timer's target datetime should be configurable via `NEXT_PUBLIC_EVENT_DATETIME` environment variable.
- The mobile design shows a bottom navigation bar (SAA 2025, Awards, Kudos, Profile) — this is not present on desktop and needs separate handling.
- The "Root Further" content section (B4) contains a long Vietnamese paragraph about the event theme — this is static content and should come from translations.
