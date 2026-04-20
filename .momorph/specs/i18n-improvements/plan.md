# Implementation Plan: i18n Improvements

**Feature**: `i18n-improvements`
**Spec**: `spec.md`
**Created**: 2026-04-20

---

## Constitution Compliance

| Requirement | Constitution Rule | Status |
|-------------|-------------------|--------|
| All user-facing text from translations | Principle VI | Fix violations (aria-labels, BottomNav, formatTimeAgo) |
| Server Components default | Principle V | generateMetadata uses server cookie |
| No new dependencies | Technology Stack | Use built-in Intl API + React Context |
| Shared components | Principle V | `useTranslation()` hook in `src/i18n/` |
| TypeScript strict | Principle I | Strong types for keys + params |

## Architecture Decisions

### 1. React Context for locale (replaces prop drilling)

Currently every page client.tsx declares `const [locale, setLocale] = useState()` and passes `t`, `locale`, `setLocale` through props. This is verbose and hard to scale.

**Decision**: Introduce `I18nProvider` at the root of each client-rendered page. Components consume via `useTranslation()` hook.

```tsx
// Before
<KudoCard t={t} locale={locale} />

// After
const { t, locale } = useTranslation();
```

### 2. Missing-key fallback with dev warnings

**Decision**: Wrap the translation lookup in a Proxy (dev only) that logs missing keys and falls back to `vi`.

```ts
function getTranslation(locale: Locale): TranslationStrings {
  const base = translations[locale];
  if (process.env.NODE_ENV !== 'development') return base;
  return new Proxy(base, {
    get(target, key: string) {
      if (!(key in target) || target[key as keyof TranslationStrings] === undefined) {
        console.warn(`[i18n] Missing key "${key}" for locale "${locale}"`);
        return translations.vi[key as keyof TranslationStrings] ?? key;
      }
      return target[key as keyof TranslationStrings];
    },
  }) as TranslationStrings;
}
```

### 3. Localized relative time

**Decision**: Use `Intl.RelativeTimeFormat` instead of hardcoded English strings.

```ts
export function formatTimeAgo(iso: string, locale: Locale): string {
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  const diffSec = (Date.now() - new Date(iso).getTime()) / 1000;
  // pick largest unit → return rtf.format(-value, unit)
}
```

### 4. Language switch triggers `router.refresh()`

**Decision**: After setting the cookie, call `router.refresh()` so server components re-render with the new locale. Client state updates instantly for unchanged trees.

### 5. Metadata localization

**Decision**: Convert `export const metadata` to `export async function generateMetadata()` in root layout. Read cookie via `next/headers`, return localized `title`/`description`.

### 6. Lint rule for hardcoded Vietnamese

**Decision**: Add a simple ESLint custom rule or grep-based CI check to fail on Vietnamese characters (`[À-ỹ]`) inside JSX text and string literals, with an allow-list for `translations.ts`. Start with a pragma-based approach: `// i18n-ignore`.

## Project Structure

### New Files

| File | Purpose |
|------|---------|
| `src/i18n/I18nProvider.tsx` | React Context provider + `useTranslation` hook |
| `src/i18n/format-time.ts` | Localized relative time formatter |
| `src/i18n/get-server-locale.ts` | Helper: read locale cookie in server components |
| `src/i18n/translations.test.ts` | Test: all locales have identical keys |
| `public/assets/login/gb-flag.svg` | English flag asset |
| `public/assets/login/jp-flag.svg` | Japanese flag asset |

### Modified Files

| File | Changes |
|------|---------|
| `src/i18n/translations.ts` | Add ~20 new keys (aria-labels, BottomNav, timeUnits). Export helper `getTranslation(locale)` |
| `src/app/layout.tsx` | Add `generateMetadata()` reading cookie, localize title+description |
| `src/app/home/client.tsx` | Wrap children with I18nProvider, remove prop drilling |
| `src/app/kudos/client.tsx` | Same |
| `src/app/awards/client.tsx` | Same |
| `src/app/login/client.tsx` | Same |
| `src/components/layout/LanguageSelector.tsx` | Call `router.refresh()` after cookie set; update aria-label key |
| `src/components/home/BottomNav.tsx` | Consume `useTranslation`, replace hardcoded labels |
| `src/components/home/AuthHeaderNav.tsx` | Replace `aria-label="Notifications"` |
| `src/components/home/WidgetButton.tsx` | Replace `aria-label="Quick actions"` |
| `src/components/login/LoginButton.tsx` | Replace hardcoded Vietnamese aria-label |
| `src/components/kudos/KudoCard.tsx` | Replace `formatTimeAgo` with localized version |
| `src/components/kudos/HighlightKudos.tsx` | Localize prev/next aria-labels |
| `src/components/kudos/RecipientSearch.tsx` | Localize "Remove recipient" aria-label |
| `src/components/kudos/ImageUploader.tsx` | Localize remove-image aria-label |
| `src/components/kudos/HashtagSelector.tsx` | Localize remove-hashtag aria-label |

### Dependencies

None. Use built-in `Intl.RelativeTimeFormat` + React Context.

## Implementation Approach

### Phase 1: Foundation (no visual change)
- Add new translation keys to all 3 locales
- Create `I18nProvider` + `useTranslation` hook
- Create `formatTimeAgo(iso, locale)` using Intl
- Add fallback wrapper with dev warnings
- Add flag SVGs

### Phase 2: Fix violations (US1)
- Replace aria-labels throughout components
- Localize BottomNav, widget button, prev/next carousel
- Replace `KudoCard.formatTimeAgo` with localized version (US2)

### Phase 3: State refactor (US4)
- Replace prop drilling in page client.tsx with I18nProvider
- Wire `router.refresh()` into LanguageSelector

### Phase 4: Metadata + tests (FR9, FR8, US3)
- Add `generateMetadata()` to root layout
- Add test `translations.test.ts` — all locales have identical key sets
- Wire dev Proxy warnings

### Phase 5: Polish
- Add en/ja flags
- Manual QA: switch all 3 locales on each page, verify all text changes
- Build + lint clean

## Testing Strategy

| Type | Focus | Coverage |
|------|-------|----------|
| Unit | `formatTimeAgo` with all 3 locales + edge cases (now, 1m, 1h, 1d, 1mo, 1y) | 100% |
| Unit | `translations.ts` — all locales have identical key set | 100% |
| Manual | Switch locale on each page, verify no hardcoded text remains | All 5 screens |

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Missing keys after adding many new ones | Medium | Type safety + test catches before merge |
| `router.refresh()` causing visible flicker | Low | Tested manually on slow network; locale state updates client-side immediately |
| Intl.RelativeTimeFormat not supported in edge runtime | Low | Cloudflare Workers support it (V8 engine) |
| Context provider breaking existing prop-based components | Medium | Migrate incrementally; keep prop fallback temporarily |

## Open Questions

- [ ] Should "Kudos" stay untranslated (brand term) or be translated in ja? → **Decision**: Keep "Kudos" as brand term across all locales
- [ ] Flag for English — GB or US? → **Decision**: GB (simpler, globally recognized)
