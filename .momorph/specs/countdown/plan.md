# Implementation Plan: Event Countdown

**Feature**: `countdown`
**Spec**: `spec.md`
**Created**: 2026-04-20

---

## Constitution Compliance

| Requirement | Status |
|-------------|--------|
| TypeScript strict (I) | ✅ |
| Client component for browser API (V) | ✅ `useEffect` + `setInterval` |
| Design tokens only (III) | ✅ uses `--color-text-gold`, `--font-montserrat` |
| `NEXT_PUBLIC_*` prefix for client env (IV) | ✅ `NEXT_PUBLIC_EVENT_DATETIME` |
| i18n (VI) | ✅ labels come from `t` (daysLabel/hoursLabel/minutesLabel/comingSoon) |

## Architecture Decisions

### 1. Client-only computation, SSR shows zeros

**Decision**: Keep current pattern. Server renders deterministic `00:00:00` (no `Date.now()` on server). `useEffect` post-mount computes real remaining and schedules updates. Prevents hydration mismatch since server and client both start with zeros.

### 2. Invalid/missing env → treat as expired

**Decision**: If `NEXT_PUBLIC_EVENT_DATETIME` is absent or `new Date(str)` yields `NaN`, skip the interval and keep zeros. Subtitle stays hidden (same as expired state). No error UI — countdown is non-critical.

### 3. Minute-precision updates

**Decision**: `setInterval(..., 60000)` matches Figma spec. Do NOT poll every second — wasteful and flickers the display (minute value only changes once per minute anyway).

### 4. Sync timing on mount

**Decision**: Immediately call `calcRemaining` inside `useEffect` on mount (current behavior). Don't wait 60s for first update.

### 5. No extra container logic

**Decision**: Component already accepts labels as props from parent (`comingSoonText`, `daysLabel`, etc.). Keep API. Parent (homepage) passes from `t.*`.

## Project Structure

### Modified Files

| File | Changes |
|------|---------|
| `.env` | Add `NEXT_PUBLIC_EVENT_DATETIME=2025-12-26T18:30:00+07:00` (value matches `.env.example`) |
| `src/components/home/Countdown.tsx` | Minor: handle `NaN` from invalid date string (robustness); rest already correct |

### Files Already Correct

- `src/app/home/client.tsx` — passes `t.comingSoon`, `t.days`, `t.hours`, `t.minutes` ✅
- `src/i18n/translations.ts` — `comingSoon`, `days`, `hours`, `minutes` keys exist in all 3 locales ✅
- `.env.example` — documents the variable ✅

### Dependencies

None.

## Implementation Approach

### Phase 1: Fix env
- Add `NEXT_PUBLIC_EVENT_DATETIME` to `.env`

### Phase 2: Harden component
- Guard against `NaN` target (invalid ISO string)
- Ensure interval is skipped cleanly when target invalid

### Phase 3: Verify
- Dev server: countdown shows real remaining time
- Set target to past date → zeros + no subtitle
- Unset env var → zeros + no subtitle, no console errors
- Build + lint pass

## Testing Strategy

| Type | Focus |
|------|-------|
| Manual | Load homepage → countdown shows correct time |
| Manual | Edit `.env` target to past date → zeros + subtitle hidden |
| Manual | Unset env var → zeros + no errors |

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Dev forgets to restart Next.js after `.env` change | Low | Note in task — `yarn dev` must be restarted to pick up new `NEXT_PUBLIC_*` |
| Timezone confusion | Low | ISO-8601 includes offset (`+07:00`); `new Date()` parses correctly |
| `setInterval` drift over long sessions | Negligible | Minute precision is tolerant; interval resyncs on each tick |
