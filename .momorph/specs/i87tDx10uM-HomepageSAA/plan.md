# Implementation Plan: Homepage SAA

**Frame**: `i87tDx10uM-HomepageSAA`
**Date**: 2026-04
**Spec**: `specs/i87tDx10uM-HomepageSAA/spec.md`

---

## Summary

Implement the Homepage SAA — the main authenticated landing page featuring a hero section with ROOT FURTHER branding and countdown timer, a 6-card awards grid, a Sun*Kudos promotional section, authenticated header with navigation, and floating widget button. The page is scrollable, content-heavy, and primarily static (no API calls — all content from typed constants and i18n translations).

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router)
**Primary Dependencies**: React 19, TailwindCSS v4, @supabase/ssr (auth only)
**Database**: None — no DB operations on this page
**State Management**: Local component state (countdown timer, CTA hover, locale)
**API Style**: No new API endpoints — static content + Supabase Auth (existing middleware)

---

## Constitution Compliance Check

- [x] **Clean Code & Project Structure** — feature components in `src/components/home/`, shared in `src/components/layout/`
- [x] **Test-First Development (TDD)** — TDD for countdown logic and award card navigation
- [x] **Responsive & Cross-Device** — Mobile/Tablet/Desktop per design-style.md
- [x] **Secure Coding (OWASP)** — Auth via existing middleware, no new API surface
- [x] **Framework Best Practices** — Server Components default, Client only for countdown + CTA hover
- [x] **Internationalization (i18n)** — All text from translations map, locale from cookie

**Violations**: None.

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Reuse `Header`, `Footer`, `LanguageSelector` from Login. Create new homepage-specific components in `src/components/home/`.
- **Server vs Client split**:
  - **Server Components**: Page layout, `AuthHeader`, `AuthFooter`, `AwardGrid`, `AwardCard`, `SunKudosSection`, `ContentBlock`, `EventInfo`, `SectionHeader`
  - **Client Components**: `Countdown` (setInterval), `CTAButtons` (hover state swap), `HomepageClient` (locale state wrapper), `WidgetButton` (click handler), `BottomNav` (mobile only)
- **Page pattern**: Same as Login — `page.tsx` (Server, metadata + locale from cookie) → `client.tsx` (Client, locale state + composition)

### Reuse Analysis

| Component | From Login | Reuse? | Modification |
|-----------|-----------|--------|-------------|
| `Header` | `src/components/layout/Header.tsx` | Reuse as-is | Pass nav children for auth pages |
| `Footer` | `src/components/layout/Footer.tsx` | Reuse as-is | Pass copyright from translations |
| `LanguageSelector` | `src/components/layout/LanguageSelector.tsx` | Reuse as-is | None |
| `HeroSection` | `src/components/login/HeroSection.tsx` | **No** | Homepage hero is different (countdown, event info, CTAs) |
| Icons (Google, Chevron, Spinner) | `src/components/icons/` | Reuse Google/Chevron | Add new arrow icon for CTA/card links |

### Key Technical Decisions

1. **Countdown timer**: Client Component with `useEffect` + `setInterval` (every 60 seconds). Event datetime from `NEXT_PUBLIC_EVENT_DATETIME` env var. Initial render shows "00" to prevent hydration mismatch.
2. **Digital Numbers font**: Load via `next/font/local` with font file in `public/fonts/`. Fallback to monospace.
3. **Award card data**: Typed constant array in `src/data/awards.ts` — not from API. Each entry has `slug`, `title`, `description`, `imageSrc`.
4. **CTA hover swap**: Track hover state in parent `CTAButtons` component. On hover of either button, both swap filled ↔ outline states.
5. **AuthHeader**: Compose existing `Header` with nav links, bell, language selector, and avatar as children. Not a new component — just different children passed.
6. **User avatar**: Display user's first initial as a circle (40x40px, gold border). Avatar image from `user.user_metadata.avatar_url` (Google OAuth provides this). Fallback to initial letter if no avatar URL. Clicking opens profile dropdown (placeholder for now — dropdown internals are out of scope).

---

## Project Structure

### New Files

| File | Type | Purpose |
|------|------|---------|
| `src/app/home/client.tsx` | Client Component | Homepage client wrapper (locale state, composition) |
| `src/components/home/HomeHero.tsx` | Server Component | Hero section (bg, ROOT FURTHER, slots for countdown/info/CTAs) |
| `src/components/home/Countdown.tsx` | Client Component | Real-time countdown timer (Days/Hours/Minutes) |
| `src/components/home/EventInfo.tsx` | Server Component | Event date, location, broadcast info |
| `src/components/home/CTAButtons.tsx` | Client Component | "ABOUT AWARDS" + "ABOUT KUDOS" with hover swap |
| `src/components/home/ContentBlock.tsx` | Server Component | Root Further description paragraph |
| `src/components/home/SectionHeader.tsx` | Server Component | Reusable section caption + title |
| `src/components/home/AwardCard.tsx` | Server Component | Single award card (image, title, desc, link) |
| `src/components/home/AwardGrid.tsx` | Server Component | 3-col (desktop) / 2-col grid of AwardCards |
| `src/components/home/SunKudosSection.tsx` | Server Component | Kudos promotional block |
| `src/components/home/WidgetButton.tsx` | Client Component | Floating action button |
| `src/components/home/BottomNav.tsx` | Client Component | Mobile-only bottom navigation bar |
| `src/components/home/AuthHeaderNav.tsx` | Client Component | Nav links with active state for authenticated header |
| `src/components/icons/ArrowRightIcon.tsx` | Component | Arrow icon for CTA buttons and "Chi tiết" links |
| `src/components/icons/BellIcon.tsx` | Component | Notification bell icon |
| `src/components/icons/PencilIcon.tsx` | Component | Pencil icon for widget button |
| `src/data/awards.ts` | Data | Typed constant array of 6 award categories |
| `public/fonts/digital-numbers.woff2` | Font | Digital Numbers font for countdown |
| `public/assets/home/hero-bg.jpg` | Asset | Hero background image (compress ≤300KB) |
| `public/assets/home/root-further-small.png` | Asset | Small ROOT FURTHER logo for content section |
| `public/assets/home/award-top-talent.png` | Asset | Top Talent award badge image |
| `public/assets/home/award-top-project.png` | Asset | Top Project award badge image |
| `public/assets/home/award-top-project-leader.png` | Asset | Top Project Leader award badge image |
| `public/assets/home/award-best-manager.png` | Asset | Best Manager award badge image |
| `public/assets/home/award-signature-2025.png` | Asset | Signature 2025 - Creator award badge image |
| `public/assets/home/award-mvp.png` | Asset | MVP award badge image |
| `public/assets/home/kudos-bg.png` | Asset | Sun*Kudos section background image |
| `public/assets/home/kudos-logo.png` | Asset | KUDOS logo/text image |

### Modified Files

| File | Changes |
|------|---------|
| `src/app/home/page.tsx` | Replace placeholder with actual Homepage (Server Component, metadata, locale from cookie, pass user data to client) |
| `src/components/layout/Footer.tsx` | Extend to accept optional `navLinks` prop for authenticated pages (array of `{ label, href }`) while keeping backward compatibility with Login |
| `src/app/globals.css` | Add Homepage design tokens (card colors, nav active, countdown, kudos bg, shadows, gradients) |
| `src/app/layout.tsx` | Add Digital Numbers font via `next/font/local` |
| `src/i18n/translations.ts` | Extend with Homepage strings (hero, countdown labels, event info, section titles, award descriptions, kudos, footer nav links) |
| `.env.example` | Add `NEXT_PUBLIC_EVENT_DATETIME` |

### Dependencies

No new packages needed. All existing dependencies sufficient.

---

## Implementation Strategy

### Phase 0: Asset Preparation & Foundation

1. Download Homepage media assets from MoMorph: hero bg, 6 award card images, ROOT FURTHER logo (reuse from Login), kudos background/logo image
2. Source and add Digital Numbers font file to `public/fonts/`
3. Update `src/app/layout.tsx` — add Digital Numbers font via `next/font/local`
4. Update `src/app/globals.css` — add Homepage-specific design tokens (colors, gradients, shadows, effects from design-style.md)
5. Update `.env.example` — add `NEXT_PUBLIC_EVENT_DATETIME=2025-12-26T18:30:00+07:00`
6. Create `src/components/icons/ArrowRightIcon.tsx`, `BellIcon.tsx`, `PencilIcon.tsx`
7. Create `src/data/awards.ts` — typed constant with 6 award entries (slug, title, description, imageSrc)
8. Extend `src/i18n/translations.ts` — add all Homepage strings for vi/en/ja

**Checkpoint**: `yarn dev` runs, new fonts load, new tokens visible in inspector.

### Phase 1: Homepage Layout & Navigation (US1 + US4 Foundation)

1. Create `src/components/home/AuthHeaderNav.tsx` — Client Component: 3 nav links ("About SAA 2025", "Award Information", "Sun* Kudos") with active state (gold text + underline + text-shadow glow), hover state, `aria-current="page"`. Includes notification bell + user avatar on the right.
2. Create `src/app/home/client.tsx` — Client Component: locale state wrapper (same pattern as Login), composes Header (with AuthHeaderNav + LanguageSelector as children), all sections, Footer, BottomNav
3. Update `src/app/home/page.tsx` — Server Component: auth check via `createClient().auth.getUser()`, read locale from cookie, export metadata, render `HomepageClient`

**Checkpoint**: Homepage loads with authenticated header showing nav links, language selector, and footer. Active state on "About SAA 2025".

### Phase 2: Hero Section with Countdown (US1 Core)

1. Create `src/components/home/HomeHero.tsx` — Server Component: full-viewport hero with background image + gradient overlay, ROOT FURTHER logo, slots for countdown/event-info/CTAs
2. Create `src/components/home/Countdown.tsx` — Client Component:
   - Read `NEXT_PUBLIC_EVENT_DATETIME` env var
   - Calculate remaining days/hours/minutes
   - `useEffect` with `setInterval` every 60s for updates
   - Initial render: "00" for all (hydration-safe)
   - When expired: hide "Coming soon", show 00/00/00
   - Glass-morphism tiles: gradient bg + backdrop-blur + gold border
   - Digital Numbers font for digits, Montserrat for labels
3. Create `src/components/home/EventInfo.tsx` — Static event details (date, location, broadcast)

**Checkpoint**: Hero renders with countdown timer that updates in real-time. "Coming soon" hides when expired.

### Phase 3: CTA Buttons + Awards Grid (US2 + US3)

1. Create `src/components/home/CTAButtons.tsx` — Client Component: "ABOUT AWARDS" (filled) + "ABOUT KUDOS" (outline), hover swaps filled ↔ outline states, navigate to `/awards` and `/kudos`
2. Create `src/components/home/SectionHeader.tsx` — Reusable: caption + title (used for awards section)
3. Create `src/components/home/AwardCard.tsx` — Server Component: image (336x336 with gold border + glow shadow + mix-blend-mode:screen), title (24px/400 gold), description (16px/400 white, 2-line truncation), "Chi tiết" link with arrow icon. Entire card is a link to `/awards#{slug}`
4. Create `src/components/home/AwardGrid.tsx` — Server Component: 3-col desktop / 2-col tablet+mobile grid, maps over award data constant
5. Create `src/components/home/ContentBlock.tsx` — Root Further description paragraph

**Checkpoint**: All 6 award cards render. Click navigates to `/awards#{slug}`. CTA buttons work with hover swap. Content block displays.

### Phase 4: Sun*Kudos, Widget, Footer Nav, BottomNav (US3 + US5)

1. Create `src/components/home/SunKudosSection.tsx` — 2-column layout: text left (caption, title, description, "Chi tiết" button) + KUDOS image right. Dark bg (#0F0F0F), rounded 16px
2. Create `src/components/home/WidgetButton.tsx` — Client Component: fixed bottom-right, pill shape (105x64 / 100px radius), golden bg, pencil + SAA icons, click opens menu (placeholder)
3. Create `src/components/home/BottomNav.tsx` — Client Component: mobile-only bottom navigation (SAA 2025, Awards, Kudos, Profile), hidden on md+
4. Update `Footer` component to accept optional `navLinks` prop: `Array<{ label: string; href: string }>`. When provided, render logo + nav links + copyright in flex row (desktop) / stacked (mobile). When not provided (Login page), render copyright-only as before. Pass nav links from HomepageClient: `[{ label: t.navAboutSAA, href: '/home' }, { label: t.navAwards, href: '/awards' }, { label: t.navKudos, href: '/kudos' }, { label: t.navRules, href: '/rules' }]`

**Checkpoint**: Full page scrollable. All sections render. Widget button fixed at bottom-right. Mobile bottom nav visible.

### Phase 5: Polish & Accessibility

1. Keyboard navigation audit: tab order matches spec, Enter/Space on all interactive elements
2. Focus-visible indicators: gold outline on all interactive elements
3. ARIA: `aria-current="page"` on active nav, `aria-live="polite"` on countdown, `aria-label` on bell/widget
4. Screen reader: semantic headings (`<h2>` for sections), descriptive alt text on award images
5. Responsive verification: 375px, 768px, 1024px, 1440px
6. Image optimization: `priority` for above-fold, `sizes` attributes, compressed award images

**Checkpoint**: Lighthouse accessibility ≥ 90. All acceptance scenarios pass.

---

### Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Digital Numbers font unavailable/licensing | Medium | Medium | Fallback to monospace (`font-variant-numeric: tabular-nums`). Use CSS `@font-face` with local file. |
| Hero bg image too large (page is scrollable, not reusing Login bg) | Medium | Medium | Compress to ≤300KB. Use `next/image` with `priority` + explicit `sizes`. |
| Countdown hydration mismatch | Low | High | Always render "00" on server, calculate real values only in `useEffect`. |
| CTA hover swap complex on mobile (no hover) | Low | Low | On mobile, show default states only (no swap). Use `@media (hover: hover)` for swap behavior. |
| Award card image blend mode compatibility | Low | Medium | `mix-blend-mode: screen` is widely supported. Fallback: remove blend mode, still looks good. |

### Estimated Complexity

- **Frontend**: Medium-High — 13 new components, countdown logic, hover swap, responsive grid, mobile bottom nav
- **Backend**: None — no API changes
- **Testing**: Low — mostly static content, countdown is the main logic to test

---

## Integration Testing Strategy

### Test Scenarios

1. **Countdown**: Verify timer calculates correct remaining time. Verify "00" when expired. Verify "Coming soon" hides.
2. **Navigation**: All CTA, award card, header, and footer links navigate correctly.
3. **Responsive**: Grid 3-col → 2-col at breakpoints. Bottom nav visible only on mobile.
4. **Auth**: Unauthenticated user redirected to `/login`. Authenticated user sees homepage.

---

## Dependencies & Prerequisites

### Required Before Start

- [x] Login screen implemented (Header, Footer, LanguageSelector reusable)
- [x] Constitution v1.1.0
- [x] Spec + design-style reviewed (2 rounds)
- [x] SCREENFLOW.md updated
- [ ] Digital Numbers font file sourced
- [ ] Homepage media assets downloaded from MoMorph
- [ ] `NEXT_PUBLIC_EVENT_DATETIME` set in `.env.development`

---

## Next Steps

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation (Phase 0 → 1 → 2 → 3 → 4 → 5)

---

## Notes

- **No new API endpoints**: Everything on this page is static content. Award data is a typed constant. Countdown reads an env var.
- **Existing Header/Footer reuse**: Don't create new AuthHeader/AuthFooter components. Instead, pass different children (nav links, bell, avatar) to the existing `<Header>` component.
- **Mobile bottom nav is new**: This component doesn't exist in the Login screen. It's mobile-only and contains 4 items (SAA 2025, Awards, Kudos, Profile).
- **Award card images**: Each award has a unique badge image inside a golden ring. The ring/glow is CSS (border + box-shadow + blend-mode), but the badge artwork is a static image asset from MoMorph.
- **Event datetime**: Use `NEXT_PUBLIC_EVENT_DATETIME` env var with ISO-8601 format. If not set, countdown shows 00/00/00 with "Coming soon" hidden.
