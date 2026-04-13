# Tasks: Homepage SAA

**Frame**: `i87tDx10uM-HomepageSAA`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1-US5)
- **|**: File path affected by this task

---

## Phase 1: Setup (Assets, Fonts, Tokens, Data)

**Purpose**: Download assets, configure fonts, extend design tokens, create data constants and translations.

- [x] T001 Download Homepage media assets from MoMorph: hero-bg, 6 award badge images, root-further-small, kudos-bg, kudos-logo. Save to `public/assets/home/` | public/assets/home/
- [x] T002 [P] Source Digital Numbers font file (woff2) and save to `public/fonts/digital-numbers.woff2` | public/fonts/digital-numbers.woff2
- [x] T003 [P] Update layout.tsx — add Digital Numbers font via `next/font/local` with CSS variable `--font-digital` | src/app/layout.tsx
- [x] T004 [P] Update globals.css — add Homepage design tokens: --color-btn-outline-border (#998C5F), --color-text-gold (#FFEA9E), --color-text-secondary (rgba(255,255,255,0.7)), --color-card-bg, --color-kudos-bg (#0F0F0F), --color-nav-active, --color-nav-hover, --shadow-card-image, --shadow-widget, --shadow-nav-active, --gradient-hero-overlay, --gradient-countdown-tile, --effect-countdown-blur, --effect-card-blend | src/app/globals.css
- [x] T005 [P] Create ArrowRightIcon inline SVG component (24x24, currentColor stroke) | src/components/icons/ArrowRightIcon.tsx
- [x] T006 [P] Create BellIcon inline SVG component (24x24, notification bell, supports badge dot) | src/components/icons/BellIcon.tsx
- [x] T007 [P] Create PencilIcon inline SVG component (24x24, for widget button) | src/components/icons/PencilIcon.tsx
- [x] T008 [P] Create awards data constant — typed array of 6 entries with slug, title, description, imageSrc for each award category (Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 Creator, MVP) | src/data/awards.ts
- [x] T009 [P] Extend translations.ts — add Homepage strings for vi/en/ja: hero section (comingSoon, countdown labels DAYS/HOURS/MINUTES), event info (date, location, broadcast), CTA buttons, section headers, award descriptions, kudos section, footer nav links (navAboutSAA, navAwards, navKudos, navRules), bottom nav labels | src/i18n/translations.ts
- [x] T010 [P] Update .env.example — add `NEXT_PUBLIC_EVENT_DATETIME=2025-12-26T18:30:00+07:00` | .env.example

---

## Phase 2: Foundation (Layout + Auth Navigation)

**Purpose**: Homepage layout shell with authenticated header — BLOCKS all content phases

**CRITICAL**: No user story content can begin until header nav + page shell are working

- [x] T011 Create AuthHeaderNav client component — 3 nav links ("About SAA 2025", "Award Information", "Sun* Kudos") with active state detection from `usePathname()`, gold text + underline + text-shadow glow for active, hover bg white/10%, `aria-current="page"` on active link. Include notification bell (BellIcon with badge), user avatar (40x40px circle, image from `user.user_metadata.avatar_url` or initial letter fallback, gold border), all wrapped in flex row with gap | src/components/home/AuthHeaderNav.tsx
- [x] T012 Extend Footer component — add optional `navLinks` prop: `Array<{ label: string; href: string }>`. When provided, render flex row with logo + nav links + copyright. When not provided (Login), render copyright-only. Backward compatible. Also add optional `logo` boolean prop to show SAA logo in footer | src/components/layout/Footer.tsx
- [x] T013 Create HomepageClient client component — locale state wrapper (same pattern as Login client.tsx), receives `initialLocale` and `user` props, composes Header (with AuthHeaderNav + LanguageSelector as children), all page sections, extended Footer with navLinks, BottomNav (mobile) | src/app/home/client.tsx
- [x] T014 Update home page.tsx — Server Component: auth check via createClient().auth.getUser(), redirect to /login if no user, read locale from cookie, export metadata ({title: "Trang chủ | SAA 2025"}), render HomepageClient with initialLocale + user | src/app/home/page.tsx

**Checkpoint**: Homepage loads with authenticated header (nav links + bell + avatar + language selector), footer with nav links, and empty content area. Active state on "About SAA 2025".

---

## Phase 3: User Story 1 - Homepage with Countdown (Priority: P1) MVP

**Goal**: Hero section with ROOT FURTHER branding, countdown timer, and event info

**Independent Test**: Navigate to `/home` → hero renders, countdown shows remaining time, updates every minute, "Coming soon" visible/hidden based on event date.

### Hero Components (US1)

- [x] T015 [P] [US1] Create HomeHero server component — full-viewport section with background image (next/image fill + priority), gradient overlay (linear-gradient 12deg per design-style.md), ROOT FURTHER logo image, children slots for countdown/event-info/CTAs. Responsive padding: px-[20px] mobile / px-[60px] tablet / px-[144px] desktop | src/components/home/HomeHero.tsx
- [x] T016 [P] [US1] Create Countdown client component — reads `NEXT_PUBLIC_EVENT_DATETIME` env var, calculates days/hours/minutes remaining, `useEffect` with `setInterval` every 60s, initial render "00" for all (hydration-safe). Glass tiles: gradient bg + backdrop-blur(16.64px) + 0.5px solid #FFEA9E border + 8px radius. Digital Numbers font for digits (49px/400 desktop, 36px/400 mobile). Montserrat 12px/600 uppercase for labels. "Coming soon" subtitle visible when countdown > 0, hidden when expired. Gap: 40px desktop / 12px mobile between units | src/components/home/Countdown.tsx
- [x] T017 [P] [US1] Create EventInfo server component — static display of event date ("Thời gian: 26/12/2025"), location ("Địa điểm: Âu Cơ Art Center"), broadcast note ("Tường thuật trực tiếp qua sóng Livestream"). Montserrat 14px/400, white text. All text from translations | src/components/home/EventInfo.tsx

### Page Composition (US1)

- [x] T018 [US1] Integrate hero components into HomepageClient — add HomeHero with Countdown + EventInfo inside, below header. Verify full-viewport hero section renders correctly | src/app/home/client.tsx

**Checkpoint**: Hero renders with countdown, event info. Timer updates every minute. "Coming soon" toggles correctly.

---

## Phase 4: User Story 2 + 3 - Awards + Kudos Navigation (Priority: P1)

**Goal**: CTA buttons, awards grid with 6 cards, Sun*Kudos section, content block

**Independent Test**: Click "ABOUT AWARDS" → /awards. Click award card → /awards#slug. Click "ABOUT KUDOS" or Kudos "Chi tiết" → /kudos. CTA hover swap works.

### CTA + Content Components (US2+US3)

- [x] T019 [P] [US2] Create CTAButtons client component — "ABOUT AWARDS" (filled gold bg #FFEA9E, dark text) + "ABOUT KUDOS" (outline, 1px solid #998C5F, gold text). Hover swaps filled↔outline. Use `@media (hover: hover)` for swap (no swap on mobile). 276x60px, Montserrat 22px/700, radius 8px, gap 40px. ArrowRightIcon (24x24) after text. Navigate to /awards and /kudos via next/link | src/components/home/CTAButtons.tsx
- [x] T020 [P] [US2] Create SectionHeader server component — reusable: accepts `caption` (14px/500) and `title` (57px/700 desktop, 32px/700 mobile, letter-spacing -0.25px) props. Used for "Hệ thống giải thưởng" section | src/components/home/SectionHeader.tsx
- [x] T021 [P] [US2] Create AwardCard server component — props: slug, title, description, imageSrc. Image: 336x336 with 24px radius, 0.955px solid #FFEA9E border, box-shadow gold glow, mix-blend-mode:screen. Title: Montserrat 24px/400 gold. Description: 16px/400 white, 2-line truncation (line-clamp-2). "Chi tiết" link: 16px/500 white + ArrowRightIcon. Entire card wraps in next/link to `/awards#{slug}`. Hover: subtle lift (translateY -4px) + glow intensifies | src/components/home/AwardCard.tsx
- [x] T022 [P] [US2] Create AwardGrid server component — maps over awards data constant, renders AwardCards in responsive grid: 3-col desktop (justify-between on 1224px container), 2-col tablet (gap 40px), 2-col mobile (gap 16px). Row gap: 80px desktop / 40px tablet / 24px mobile | src/components/home/AwardGrid.tsx
- [x] T023 [P] [US2] Create ContentBlock server component — Root Further description with small ROOT FURTHER logo + "/ /" separator, long Vietnamese paragraph, English quote ("A tree with deep roots fears no storm"), second paragraph. Montserrat 16px/400 white, line-height 28px. All text from translations | src/components/home/ContentBlock.tsx
- [x] T024 [P] [US3] Create SunKudosSection server component — 2-column layout: left (caption "Phong trào ghi nhận" 14px/500, title "Sun* Kudos" 32px/700 gold, description, "Chi tiết" button with ArrowRightIcon → /kudos), right (KUDOS logo image). Dark bg #0F0F0F, radius 16px, 1120px max-width | src/components/home/SunKudosSection.tsx

### Page Integration (US2+US3)

- [x] T025 [US2] Integrate all sections into HomepageClient — add CTAButtons inside HomeHero (below EventInfo), then ContentBlock, then SectionHeader + AwardGrid, then SunKudosSection. Page is scrollable. Verify correct section ordering | src/app/home/client.tsx

**Checkpoint**: All 6 award cards render. CTA buttons navigate correctly with hover swap. Sun*Kudos section with "Chi tiết" → /kudos. Content block displays.

---

## Phase 5: User Story 4 + 5 - Widget + Mobile Nav (Priority: P1+P2)

**Goal**: Floating widget button and mobile bottom navigation

**Independent Test**: Widget visible bottom-right on all screen sizes. Mobile bottom nav visible only on <768px.

- [x] T026 [P] [US5] Create WidgetButton client component — fixed bottom-right (24px offset), pill 105x64px, radius 100px, golden bg #FFEA9E, box-shadow gold glow, z-index 20. Icons: PencilIcon + "/" + SAA logo icon (or small image). Click: placeholder (log or no-op for now, menu internals out of scope). `aria-label="Menu hành động nhanh"` | src/components/home/WidgetButton.tsx
- [x] T027 [P] [US4] Create BottomNav client component — mobile-only (hidden md+), fixed bottom-0, 4 items: "SAA 2025" (home icon), "Awards" (trophy icon), "Kudos" (heart icon), "Profile" (user icon). Active state from pathname. Navigate via next/link. bg: #00101A, border-top: 1px solid #2E3940, height ~56px | src/components/home/BottomNav.tsx
- [x] T028 [US4] Integrate WidgetButton + BottomNav into HomepageClient — WidgetButton as fixed overlay (all screens), BottomNav at bottom (mobile only). Verify BottomNav hidden on md+ | src/app/home/client.tsx

**Checkpoint**: Widget floats bottom-right. Mobile bottom nav visible on small screens, hidden on tablet+.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility, performance, responsive fine-tuning

- [x] T029 [P] Audit keyboard navigation — verify tab order: Header links → CTA buttons → Award cards (row by row) → Kudos "Chi tiết" → Footer links. Enter/Space activates all interactive elements | src/components/home/
- [x] T030 [P] Add ARIA attributes — `aria-current="page"` on active nav link, `aria-live="polite"` on Countdown region, `aria-label` on bell ("Thông báo"), widget ("Menu hành động nhanh"), avatar ("Menu tài khoản"). Screen reader: semantic `<h2>` for section headings, descriptive alt on award images | src/components/home/
- [x] T031 [P] Add focus-visible indicators — all interactive elements: `outline: 2px solid #FFEA9E; outline-offset: 2px`. Gold outline on buttons, links, cards | src/components/home/
- [x] T032 [P] Optimize images — `priority` on hero bg + ROOT FURTHER logo, `loading="lazy"` on award cards below fold, explicit `sizes` attributes on all next/image, compress hero-bg ≤300KB, award images ≤100KB each | src/components/home/
- [x] T033 [P] Verify responsive at all breakpoints — test at 375px, 768px, 1024px, 1440px. Check: award grid columns (2→2→3), header nav (hidden→condensed→full), bottom nav (visible→hidden→hidden), countdown tile sizes, CTA button sizes, section spacing | src/app/home/
- [x] T034 Verify full page scroll behavior — page scrolls smoothly, header stays fixed, widget stays fixed, footer at bottom of content (not viewport), no horizontal overflow | src/app/home/client.tsx

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundation (Phase 2)**: Depends on T003-T004 (fonts, tokens) + T009 (translations) + T005-T007 (icons)
- **US1 Hero (Phase 3)**: Depends on Phase 2 completion (header + page shell)
- **US2+US3 Awards+Kudos (Phase 4)**: Depends on Phase 3 (hero section exists to place CTAs in)
- **US4+US5 Widget+MobileNav (Phase 5)**: Can run parallel to Phase 4 (independent fixed elements)
- **Polish (Phase 6)**: Depends on all previous phases

### Within Each Phase

- Tasks marked [P] can run in parallel
- Non-[P] tasks must run sequentially in listed order

### Parallel Opportunities

**Phase 1 — Maximum parallelism (9 parallel tasks)**:
- T002 + T003 + T004 + T005 + T006 + T007 + T008 + T009 + T010 (all independent files)
- T001 runs first (assets needed by other tasks)

**Phase 2 — Some parallelism**:
- T011 + T012 parallel (different files)
- T013 depends on T011 + T012
- T014 depends on T013

**Phase 3 — Good parallelism**:
- T015 + T016 + T017 all parallel (independent components)
- T018 depends on all above

**Phase 4 — Maximum parallelism (6 parallel)**:
- T019 + T020 + T021 + T022 + T023 + T024 all parallel
- T025 depends on all above

**Phase 5 — Good parallelism**:
- T026 + T027 parallel
- T028 depends on both

**Phase 6 — All parallel except T034**:
- T029 + T030 + T031 + T032 + T033 parallel
- T034 runs last

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 (Setup) + Phase 2 (Foundation)
2. Complete Phase 3 (US1 — Hero + Countdown)
3. **STOP and VALIDATE**: Homepage loads with hero, countdown works, header nav works
4. Continue Phase 4 + 5 → full page

### One-Shot Delivery (User's preference)

1. Phase 1 → 2 → 3 → 4 → 5 → 6 in sequence
2. Build + lint check after each phase
3. Full verification at the end

---

## Notes

- Commit after each phase
- Run `yarn build` after each phase to verify
- Media download URLs from MoMorph expire in 10 minutes — do T001 first
- Digital Numbers font may need to be sourced externally (Google Fonts, Font Squirrel, or similar)
- Reuse existing Header/Footer/LanguageSelector components — don't recreate them
- Award card images have CSS effects (border + shadow + blend-mode) — the badge artwork inside is a static image
- CTA hover swap only on `@media (hover: hover)` — no swap on touch devices
- All user-facing text from `src/i18n/translations.ts` per constitution i18n principle
