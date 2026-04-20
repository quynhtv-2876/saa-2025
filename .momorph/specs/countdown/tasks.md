# Tasks: Event Countdown

**Feature**: Countdown
**Spec**: `countdown`
**Created**: 2026-04-20

---

## Phase 1: Activate

- [x] T001 Add `NEXT_PUBLIC_EVENT_DATETIME=2025-12-26T18:30:00+07:00` to `.env`

## Phase 2: Harden

- [x] T002 In `src/components/home/Countdown.tsx`, guard against invalid date string (`isNaN(target)`) — bail cleanly without setting interval

## Phase 3: Verify

- [x] T003 `yarn build` passes
- [x] T004 `yarn lint` zero errors
- [x] T005 Manual: homepage countdown shows real remaining time (not 00:00:00)
- [x] T006 Manual: past-date env value → zeros + no "Coming soon" subtitle
- [x] T007 Manual: unset env var → zeros + no console error

---

## Summary

- **Total tasks**: 7
- **Phase 1 (Activate)**: 1
- **Phase 2 (Harden)**: 1
- **Phase 3 (Verify)**: 5
