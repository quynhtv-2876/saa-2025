# Feature Specification: i18n Improvements

**Feature ID**: `i18n-improvements`
**Type**: Cross-cutting (no Figma screen)
**Created**: 2026-04-20
**Priority**: P1 (constitution compliance)

---

## Overview

The SAA 2025 app already supports vi/en/ja locales via a cookie + translation map (constitution principle VI). However, audit revealed violations and gaps that reduce i18n quality. This spec defines improvements to reach full i18n compliance across all screens.

**Target users**: End users (Sunner — Vietnamese/English/Japanese speakers) + future translators.

**Business context**: Sun* is a multi-national company. SAA 2025 is broadcast company-wide, so non-Vietnamese speakers must have equivalent UX.

---

## User Stories

### US1: All visible text is localized [P1]

**As a** non-Vietnamese-speaking user,
**I want** every visible text on every page to render in my selected language,
**So that** I can use the app without reading Vietnamese I don't understand.

#### Acceptance Scenarios

**Scenario 1 (Happy path)**
- Given I set language to English
- When I navigate to /kudos and open the Viết Kudo dialog
- Then every label, placeholder, button text, aria-label, and hint renders in English

**Scenario 2 (Edge case — aria-label)**
- Given I set language to Japanese
- When a screen reader reads any icon button
- Then the aria-label is Japanese (not hardcoded "Đăng nhập bằng Google" or "Notifications")

**Scenario 3 (Edge case — bottom nav)**
- Given I set language to Japanese
- When mobile BottomNav renders
- Then labels are ホーム / アワード / Kudos / プロフィール (not hardcoded English)

### US2: Relative time is localized [P1]

**As a** user,
**I want** timestamps like "2 ngày trước" / "2 days ago" / "2日前" to match my language,
**So that** kudo posts feel native.

#### Acceptance Scenarios

**Scenario 1**
- Given I set language to vi and a kudo was posted 2 hours ago
- When I view the kudo card
- Then time reads "2 giờ trước"

**Scenario 2**
- Given I set language to ja
- When I view the same kudo
- Then time reads "2時間前"

### US3: Translation keys cannot silently disappear [P2]

**As a** developer,
**I want** a runtime warning (dev only) when a translation key is accessed but missing,
**So that** missing translations don't render as empty strings in production.

#### Acceptance Scenarios

**Scenario 1**
- Given a key `foo` exists in vi but not en
- When code accesses `t.foo` with en locale
- Then dev console shows warning `[i18n] Missing key "foo" for locale "en"`; fallback renders vi value

### US4: Language switch persists across navigation [P1]

**As a** user,
**I want** my language choice to stay after I navigate to a new page,
**So that** I don't have to reselect on every page.

#### Acceptance Scenarios

**Scenario 1 (already works)**
- Given I switched to English on /home
- When I navigate to /kudos
- Then /kudos server-renders in English

**Scenario 2 (new — same-page consistency)**
- Given I switch from vi to ja on /kudos
- When the header updates to Japanese
- Then the hero, feed, sidebar, and dialog also immediately update to Japanese (no page refresh needed)

### US5: Language flags visually match the language [P3]

**As a** user,
**I want** each language option in the selector to show its own flag (VN/US-UK/JP),
**So that** I can identify the language by flag at a glance.

#### Acceptance Scenarios

**Scenario 1**
- Given I open the language selector
- When I see the three options
- Then vi shows 🇻🇳, en shows 🇬🇧 or 🇺🇸, ja shows 🇯🇵

---

## Functional Requirements

| FR# | Requirement |
|-----|-------------|
| FR1 | All hardcoded user-visible strings (including aria-labels) MUST come from `translations.ts` |
| FR2 | `formatTimeAgo()` MUST accept a locale and return localized relative time |
| FR3 | A `useTranslation()` hook MUST exist to reduce prop-drilling of `t` through components |
| FR4 | Missing translation keys MUST log a dev-mode console warning and fall back to the default locale (vi) |
| FR5 | Language switch MUST update cookie AND trigger server re-render (via `router.refresh()`) to keep server-fetched data consistent |
| FR6 | A pre-commit lint rule or test MUST catch hardcoded Vietnamese strings in `.tsx` files |
| FR7 | Flag assets MUST be added for en (GB) and ja (JP) — replace placeholder VN flag |
| FR8 | All three locales MUST have identical key sets (enforced by `TranslationStrings` TS interface + a test) |
| FR9 | Page `<title>` and `<meta description>` MUST be localized per page using Next.js `generateMetadata` reading the locale cookie |

---

## Out of Scope (v1)

- Moving to next-intl / i18next (simple map is sufficient at current scale)
- RTL support (no target locales use RTL)
- Server-side locale detection via `Accept-Language` header (cookie is explicit opt-in)
- Currency formatting (no prices shown)
- Pluralization rules (rarely needed — a few cases handled manually via conditional)

---

## Data Requirements

**No DB changes.** All translations remain in `src/i18n/translations.ts`.

**New keys to add** (non-exhaustive — see tasks for full list):
- `ariaLoginGoogle`, `ariaSelectLanguage`, `ariaNotifications`, `ariaQuickActions`
- `ariaPrevious`, `ariaNext`, `ariaRemoveRecipient`, `ariaRemoveImage`, `ariaRemoveHashtag`
- `bottomNavHome`, `bottomNavAwards`, `bottomNavKudos`, `bottomNavProfile`
- `timeToday`, `timeYesterday`, `timeDaysAgo` (template with `{count}`), `timeHoursAgo`, `timeMinutesAgo`, `timeMonthsAgo`, `timeJustNow`

---

## API Requirements

None. Pure FE refactor.

---

## State Management

- Locale continues living in `useState` at page-root client components
- New `useTranslation()` hook via React Context wrapping children with `{ locale, t, setLocale }`
- `setLocale` triggers: cookie update → `router.refresh()` → server re-renders with new cookie

---

## Non-Functional Requirements

- No visible flicker when switching language
- No layout shift (string lengths vary between languages; components must be flex-friendly)
- Bundle impact: zero new dependencies
- Performance: `router.refresh()` is soft (fetches server components, keeps client state)
