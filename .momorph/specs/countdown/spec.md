# Feature Specification: Event Countdown

**Feature ID**: `countdown`
**Parent Screen**: Homepage (`i87tDx10uM-Homepage`)
**Figma Node**: `B1_Countdown time` (id `2167:9035`)
**Created**: 2026-04-20
**Priority**: P1

---

## Overview

Homepage hero shows a live countdown to the SAA 2025 event start time (26/12/2025 - 18:30 GMT+7). Displays days, hours, minutes remaining. The target datetime is configured via an env variable so it can be adjusted without code changes.

**Current state**: `Countdown` component exists with correct UI but renders `00:00:00` because `NEXT_PUBLIC_EVENT_DATETIME` env var is missing in `.env`.

**Target users**: All visitors on the homepage (authenticated or not).

**Business context**: Builds anticipation for the event; "Coming soon" subtitle creates urgency.

---

## User Stories

### US1: Live countdown to event [P1]

**As a** Sunner viewing the homepage,
**I want** to see how many days/hours/minutes remain until SAA 2025 starts,
**So that** I know when to tune in.

#### Acceptance Scenarios

**Scenario 1 (Happy path — future event)**
- Given `NEXT_PUBLIC_EVENT_DATETIME=2025-12-26T18:30:00+07:00` and current time is 2025-12-20T10:00:00+07:00
- When I open `/home`
- Then I see `06 : 08 : 30` (6 days, 8 hours, 30 minutes) with "Sắp diễn ra" subtitle

**Scenario 2 (Auto-update per minute)**
- Given countdown shows `00:00:01` (1 minute left)
- When I wait 60 seconds
- Then countdown shows `00:00:00`

**Scenario 3 (Event expired — past target)**
- Given current time is after the event datetime
- When the page renders
- Then countdown shows `00 : 00 : 00` AND the "Sắp diễn ra" subtitle is hidden

**Scenario 4 (Env var missing)**
- Given `NEXT_PUBLIC_EVENT_DATETIME` is not set
- When the page renders
- Then countdown shows `00 : 00 : 00` AND "Sắp diễn ra" subtitle is hidden (treat as expired — no target to count down to)

### US2: No hydration mismatch [P1]

**As a** developer,
**I want** the countdown to render identically on server and client on initial load,
**So that** React doesn't throw hydration warnings.

#### Acceptance Scenarios

**Scenario 1**
- Given SSR renders the countdown
- When the page hydrates on the client
- Then initial SSR output is `00 : 00 : 00` (no Date.now() mismatch); real values populate in `useEffect` after mount

---

## Functional Requirements

| FR# | Requirement |
|-----|-------------|
| FR1 | Countdown MUST read target datetime from `NEXT_PUBLIC_EVENT_DATETIME` (ISO-8601 format) |
| FR2 | Display MUST show 3 segments: days, hours, minutes with labels `DAYS`, `HOURS`, `MINUTES` |
| FR3 | Each segment MUST be zero-padded to 2 digits (`05` not `5`) |
| FR4 | Countdown MUST update every 60 seconds |
| FR5 | When target is reached or passed, display MUST show `00 : 00 : 00` and hide the "Sắp diễn ra / Coming soon" subtitle |
| FR6 | When env var is missing or invalid, behavior MUST match expired state (no subtitle, all zeros) — no crash |
| FR7 | Initial SSR render MUST be deterministic (`00 : 00 : 00`) to avoid hydration mismatch |
| FR8 | The `.env.example` already documents the variable with the canonical SAA 2025 start time |
| FR9 | `.env` (local dev) MUST include the event datetime variable |

---

## Out of Scope

- Seconds unit (Figma spec is minute precision only)
- Animation between digit changes
- Countdown on other pages (Figma only shows on homepage hero)
- Timezone selector (target is GMT+7 fixed)

---

## UI/UX Requirements

Visual already matches Figma. No design changes.

**Layout**:
```
Sắp diễn ra
┌──┐┌──┐   ┌──┐┌──┐   ┌──┐┌──┐
│ 0││ 6│ : │ 0││ 8│ : │ 3││ 0│
└──┘└──┘   └──┘└──┘   └──┘└──┘
 DAYS       HOURS      MINUTES
```

**Responsive**:
- Mobile: tile 33×52px, text 24px
- Desktop (lg): tile 51×82px, text 36px

**Accessibility**:
- Tile digits inside `<span>` with `tabular-nums` for consistent width
- Screen readers announce the countdown on mount; no aria-live needed (change rate is 1/minute)

---

## Data Requirements

None — target is a single env var read at build/runtime.

---

## API Requirements

None — pure client computation.

---

## State Management

- `remaining` state (`{ days, hours, minutes }`) — local to component
- `mounted` flag — distinguishes initial SSR from post-hydration calculation
- `setInterval` runs client-side only; cleaned up on unmount

---

## Non-Functional Requirements

- Zero network requests (no API calls)
- Zero CPU when tab is backgrounded (setInterval keeps running but browser throttles; acceptable)
- No hydration warnings in console
