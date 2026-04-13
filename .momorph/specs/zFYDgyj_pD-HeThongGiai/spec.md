# Feature Specification: Hệ thống giải (Awards Information)

**Frame ID**: `313:8437` (Desktop)
**Frame Name**: `Hệ thống giải`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**MoMorph Screen ID**: `zFYDgyj_pD`
**Created**: 2026-04-13
**Last Reviewed**: 2026-04-13
**Status**: Reviewed

---

## Overview

The Awards Information page displays the complete SAA 2025 award system. It features a hero banner, a sticky left sidebar navigation with 6 award categories, and detailed award cards showing each category's description, quantity, and prize value. The page also includes a Sun*Kudos promotional section. This is a content-heavy, read-only page with smooth scroll navigation between award sections.

---

## User Scenarios & Testing

### User Story 1 - View Award Categories (Priority: P1)

As an authenticated Sun* employee, I want to see all award categories with their details so that I understand the SAA 2025 award system.

**Why this priority**: This is the primary content page — users need to see award information.

**Independent Test**: Navigate to `/awards` → verify 6 award cards render with correct data (title, description, quantity, prize value).

**Acceptance Scenarios**:

1. **Given** the user is authenticated and navigates to `/awards`, **When** the page loads, **Then** the hero banner, section title, sidebar nav, and 6 award detail cards are displayed.

2. **Given** the user views the page, **Then** each award card shows: badge image, title, description paragraph, "Số lượng giải thưởng" with quantity + unit, and "Giá trị giải thưởng" with prize amount in VNĐ.

3. **Given** the user is NOT authenticated, **When** they navigate to `/awards`, **Then** they are redirected to `/login`.

**Award Data**:

| Award | Quantity | Unit | Prize (VNĐ) |
|-------|---------|------|-------------|
| Top Talent | 10 | Đơn vị | 7.000.000 |
| Top Project | 02 | Tập thể | 15.000.000 |
| Top Project Leader | 03 | Cá nhân | 7.000.000 |
| Best Manager | 01 | Cá nhân | 10.000.000 |
| Signature 2025 - Creator | 01 | Cá nhân / Tập thể | 5.000.000 (cá nhân) / 8.000.000 (tập thể) |
| MVP (Most Valuable Person) | 01 | - | 15.000.000 |

---

### User Story 2 - Sidebar Navigation (Priority: P1)

As a user, I want to quickly jump to a specific award category so that I can find the information I need.

**Why this priority**: Core navigation — the page is long, sidebar is the primary wayfinding tool.

**Independent Test**: Click sidebar nav items → verify smooth scroll to corresponding award section. Verify active indicator updates.

**Acceptance Scenarios**:

1. **Given** the user is on the awards page, **Then** a sticky left sidebar shows 6 navigation items: Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP.

2. **Given** the user clicks a sidebar nav item (e.g., "Best Manager"), **Then** the page smooth-scrolls to the corresponding award card section, and the sidebar item shows active state (gold text + underline indicator).

3. **Given** the user scrolls through award sections, **Then** the sidebar active indicator updates to reflect which section is currently in view (scroll-spy behavior).

4. **Given** the user navigates to `/awards#top-project-leader`, **Then** the page auto-scrolls to the Top Project Leader section and the sidebar highlights that item.

---

### User Story 3 - Navigate to Sun*Kudos (Priority: P2)

As a user, I want to access Sun*Kudos from the awards page.

**Why this priority**: Secondary navigation — promotes the Kudos feature.

**Acceptance Scenarios**:

1. **Given** the user scrolls to the bottom of the awards page, **Then** the Sun*Kudos promotional section is visible with title, description, and "Chi tiết" button.

2. **Given** the user clicks "Chi tiết", **Then** they navigate to `/kudos`.

---

### Edge Cases

- **Hash anchor not matching any award**: Ignore the hash, display page from top.
- **Sidebar on mobile**: Sidebar is hidden; award cards stack vertically with no sidebar nav (or collapsed into a dropdown).
- **Very long award descriptions**: Content flows naturally, no truncation on this page (unlike Homepage cards which truncate).

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | ID | Description | Interactions |
|-----------|-----|-------------|--------------|
| 3_Keyvisual | 313:8437 | Hero banner (ROOT FURTHER artwork) | Static |
| A_Title | 313:8453 | Section title "Hệ thống giải thưởng SAA 2025" | Static |
| B_Hệ thống giải | 313:8458 | Container for sidebar + awards grid | Layout container |
| C_Menu list | 313:8459 | Sticky left sidebar nav (6 items) | Click → scroll, scroll-spy |
| C.1-C.6 | 313:8460-8465 | Individual nav items | Click → smooth scroll, active state |
| D.1-D.6 | 313:8467-8510 | Award detail cards (image + content) | Static display, scroll target |
| D1_Sunkudos | 335:12023 | Sun*Kudos promo section | Click "Chi tiết" → /kudos |
| Header | (shared) | Authenticated header (Awards = active) | Same as Homepage |
| Footer | (shared) | Footer with nav links | Same as Homepage |

> **See [design-style.md](design-style.md) for complete visual specifications.**

### Navigation Flow

- **Entry**: From Homepage "ABOUT AWARDS" button, award card "Chi tiết" links (`/awards#{slug}`), or header "Award Information" link
- **Internal**: Sidebar nav items → smooth scroll to award sections (C.1→D.1, C.2→D.2, etc.)
- **Exits**: Sun*Kudos "Chi tiết" → `/kudos`, Header links → `/home`, `/kudos`

### Layout Structure

- **2-column layout**: Sticky left sidebar (navigation) + right content area (award cards stacked vertically)
- **Sidebar**: Fixed position on desktop, hidden on mobile
- **Award cards**: Full-width in the content area, stacked with spacing between them

### Responsive Behavior

- **Desktop (≥1024px)**: 2-column layout — sticky sidebar left + award cards right
- **Tablet (768-1023px)**: Sidebar may collapse or become a horizontal scroll/dropdown
- **Mobile (<768px)**: Single column, no sidebar, award cards stack vertically

### Accessibility Requirements

- **Tab order**: Header → Sidebar nav items (top to bottom) → Award card content → Sun*Kudos "Chi tiết" → Footer
- **Focus indicators**: Gold outline on sidebar items and "Chi tiết" button
- **Keyboard**: Enter/Space on sidebar items triggers scroll. Arrow keys may cycle sidebar items.
- **Screen reader**: Section headings use `<h2>` for award names, sidebar uses `<nav>` with `aria-label="Danh mục giải thưởng"`
- **ARIA**: Active sidebar item has `aria-current="true"`. Award sections have `id` attributes matching slugs for hash navigation.

---

## Requirements

### Functional Requirements

- **FR-001**: Page MUST require authentication (middleware redirect to `/login`).
- **FR-002**: Page MUST display 6 award categories with image, title, description, quantity, unit, and prize value.
- **FR-003**: Sticky sidebar MUST navigate to award sections via smooth scroll on click.
- **FR-004**: Sidebar MUST update active indicator based on scroll position (scroll-spy).
- **FR-005**: Page MUST support hash anchor navigation (`/awards#slug`) with auto-scroll on load.
- **FR-006**: Header nav MUST show "Award Information" as active (gold + underline).
- **FR-007**: Page MUST be fully responsive (mobile/tablet/desktop).
- **FR-008**: All text MUST come from the i18n translations map.

### Technical Requirements

- **TR-001**: Award data MUST be defined as a typed constant (same data source as Homepage award cards, extended with full descriptions and prize details).
- **TR-002**: Sidebar scroll-spy MUST use `IntersectionObserver` for performance.
- **TR-003**: Smooth scroll MUST use `element.scrollIntoView({ behavior: 'smooth' })`.
- **TR-004**: Reuse `AuthHeaderNav`, `Footer`, `LanguageSelector` from Homepage.
- **TR-005**: Page layout is Server Component; sidebar scroll-spy and hash handling are Client Components.

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| None | - | All content is static (typed constants) | - |

---

## State Management

### Local Component State (Client Components)

- `activeSection`: String — which award section is currently in viewport (for sidebar highlight)
- `locale`: Locale — language state (same pattern as Homepage)

### Server State

- `user`: Supabase session — auth check

### Loading States

- **Page load**: SSR renders all content immediately. Scroll-spy initializes on client hydration.
- **Hash navigation**: On mount, check `window.location.hash` and scroll to matching section.

---

## Success Criteria

- **SC-001**: All 6 award cards display correct data (title, quantity, prize).
- **SC-002**: Sidebar click scrolls to correct section with smooth animation.
- **SC-003**: Scroll-spy updates sidebar active indicator as user scrolls.
- **SC-004**: Hash navigation (`/awards#best-manager`) scrolls to correct section on page load.
- **SC-005**: "Award Information" shows as active in header nav.

---

## Out of Scope

- Award voting or interaction (read-only page)
- Dynamic award data from API (static constants for now)
- Sidebar on mobile (defer — may implement as horizontal tabs or dropdown in future)

---

## Dependencies

- [x] Homepage implemented (shared AuthHeaderNav, Footer, LanguageSelector)
- [x] Award data constant (`src/data/awards.ts`) — needs extension with full descriptions and prize details
- [x] Constitution v1.1.0
- [x] SCREENFLOW.md (being updated)
- [ ] Award detail media assets downloaded from MoMorph

---

## Notes

- This page shares the same award data as Homepage but shows **full descriptions** instead of 2-line truncated versions. The `src/data/awards.ts` file needs to be extended with `fullDescription`, `quantity`, `unit`, and `prizeValue` fields.
- The sidebar is the most complex new component — it needs scroll-spy via `IntersectionObserver` and smooth scroll on click.
- Signature 2025 - Creator has **two prize tiers** (individual: 5M, team: 8M) unlike other awards which have a single prize.
- The page layout is a 2-column sticky sidebar pattern — different from Login (full-viewport) and Homepage (single-column scroll).
