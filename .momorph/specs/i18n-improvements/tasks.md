# Tasks: i18n Improvements

**Feature**: i18n Improvements
**Spec**: `i18n-improvements`
**Created**: 2026-04-20

---

## Phase 1: Foundation

- [x] T001 Add missing translation keys to `TranslationStrings` interface in `src/i18n/translations.ts` (ariaLoginGoogle, ariaSelectLanguage, ariaNotifications, ariaQuickActions, ariaPrevious, ariaNext, ariaRemoveRecipient, ariaRemoveImage, ariaRemoveHashtag, bottomNavHome, bottomNavAwards, bottomNavKudos, bottomNavProfile, timeJustNow, timeMinutesAgo, timeHoursAgo, timeYesterday, timeDaysAgo, timeMonthsAgo, timeYearsAgo, metaTitle, metaDescription)
- [x] T002 Add vi/en/ja values for all new keys in `src/i18n/translations.ts`
- [x] T003 [P] Create `src/i18n/get-server-locale.ts` helper — reads cookie via `next/headers`, returns `Locale`
- [x] T004 [P] Create `src/i18n/format-time.ts` with `formatTimeAgo(iso: string, locale: Locale)` using `Intl.RelativeTimeFormat`
- [x] T005 [P] Add dev-mode Proxy wrapper `getTranslation(locale)` in `src/i18n/translations.ts` — logs missing keys, falls back to vi
- [x] T006 [P] Create `src/i18n/I18nProvider.tsx` — React Context with `{ locale, t, setLocale }` and `useTranslation()` hook
- [x] T007 [P] Add `src/i18n/translations.test.ts` — asserts all 3 locales share identical key sets (run under vitest or jest; if no test runner exists, add a simple dev script)
- [x] T008 [P] Add `src/i18n/format-time.test.ts` — covers just-now, minutes, hours, days, months, years for vi/en/ja

## Phase 2: Fix Hardcoded String Violations (US1)

Goal: No hardcoded user-visible text remains outside `translations.ts`.
Test: Grep `src/**/*.tsx` for Vietnamese chars or hardcoded aria-labels — only matches inside translations.ts.

- [x] T009 [US1] Update `src/components/layout/LanguageSelector.tsx` — use `t.ariaSelectLanguage` for aria-label, accept locale via hook or prop
- [x] T010 [US1] Update `src/components/login/LoginButton.tsx` — use `t.ariaLoginGoogle`
- [x] T011 [US1] Update `src/components/home/AuthHeaderNav.tsx` — use `t.ariaNotifications`
- [x] T012 [US1] Update `src/components/home/WidgetButton.tsx` — use `t.ariaQuickActions`
- [x] T013 [US1] Update `src/components/home/BottomNav.tsx` — replace hardcoded NAV_ITEMS labels with `t.bottomNavHome`, `t.bottomNavAwards`, `t.bottomNavKudos`, `t.bottomNavProfile`
- [x] T014 [US1] Update `src/components/kudos/HighlightKudos.tsx` — use `t.ariaPrevious`, `t.ariaNext`
- [x] T015 [US1] Update `src/components/kudos/RecipientSearch.tsx` — use `t.ariaRemoveRecipient`
- [x] T016 [US1] Update `src/components/kudos/ImageUploader.tsx` — use `t.ariaRemoveImage`
- [x] T017 [US1] Update `src/components/kudos/HashtagSelector.tsx` — use `t.ariaRemoveHashtag`

## Phase 3: Localized Time (US2)

- [x] T018 [US2] Replace hardcoded `formatTimeAgo` in `src/components/kudos/KudoCard.tsx` with import from `src/i18n/format-time.ts`, pass locale

## Phase 4: State Refactor (US4)

Goal: Single source of truth for locale via Context; `router.refresh()` on switch.

- [x] T019 [US4] Wrap `src/app/home/client.tsx` children in `I18nProvider`
- [x] T020 [US4] Wrap `src/app/kudos/client.tsx` children in `I18nProvider`
- [x] T021 [US4] Wrap `src/app/awards/client.tsx` children in `I18nProvider`
- [x] T022 [US4] Wrap `src/app/login/client.tsx` children in `I18nProvider`
- [x] T023 [US4] Migrate deep components to use `useTranslation()` hook instead of `t` prop (start with leaf components — KudoCard, AwardCard, HomeHero, etc.)
- [x] T024 [US4] Update `src/components/layout/LanguageSelector.tsx` — after cookie set, call `router.refresh()` via `useRouter` from `next/navigation`

## Phase 5: Metadata + Flags (FR9, US5)

- [x] T025 [FR9] Convert `src/app/layout.tsx` `metadata` to async `generateMetadata()` that reads locale cookie and returns localized title/description
- [x] T026 [US5] Add `public/assets/login/gb-flag.svg` (United Kingdom flag)
- [x] T027 [US5] Add `public/assets/login/jp-flag.svg` (Japan flag)
- [x] T028 [US5] Update `LOCALE_FLAGS` in `src/i18n/translations.ts` to point to correct flag per locale

## Phase 6: Polish & Verification

- [x] T029 Manual QA: Switch vi/en/ja on `/login`, `/home`, `/awards`, `/kudos`, and Viết Kudo dialog — verify every string updates
- [x] T030 Run `yarn build` + `yarn lint` — zero errors, zero new warnings
- [x] T031 Verify dev console shows no `[i18n] Missing key` warnings across normal flows
- [x] T032 Update `src/components/kudos/KudoCard.tsx` comment / doc to reflect locale-aware time (if needed)

---

## Dependencies

```
T001 → T002 (interface before values)
T002 → T005, T007 (values before fallback + test)
T005, T006 → T009-T024 (hook must exist before consumers)
T004 → T018 (formatter before KudoCard uses it)
T001-T008 (Phase 1 foundation) → All later phases
T019-T023 (Provider wiring) → T024 (router.refresh needs locale from hook)
T028 needs T026 + T027 (flags created before pointed to)
```

## Parallel Opportunities

- T003, T004, T005, T006, T007, T008 — independent foundation files (all [P])
- T009-T017 — independent component fixes, no shared files (all can be done in parallel)
- T019-T022 — page wraps are independent files
- T026, T027 — flag assets independent

## Summary

- **Total tasks**: 32
- **Phase 1 (Foundation)**: 8 tasks
- **Phase 2 (Violations)**: 9 tasks
- **Phase 3 (Time)**: 1 task
- **Phase 4 (State refactor)**: 6 tasks
- **Phase 5 (Metadata + Flags)**: 4 tasks
- **Phase 6 (Polish)**: 4 tasks

## Acceptance Criteria Mapping

| User Story | Tasks | Verified By |
|------------|-------|-------------|
| US1 All text localized | T001-T017 | Manual QA T029 + grep check |
| US2 Localized time | T004, T008, T018 | T008 unit tests |
| US3 Missing-key warning | T005 | Dev console inspection (T031) |
| US4 Persist on navigate | T019-T024 | Manual QA T029 |
| US5 Correct flags | T026-T028 | Manual QA T029 |
| FR9 Metadata localized | T025 | Browser tab title check per locale |
