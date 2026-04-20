# Tasks: Like Kudo

**Feature**: Like Kudo
**Spec**: `like-kudo`
**Created**: 2026-04-20

---

## Phase 1: API

- [x] T001 Create `src/types/kudo-api.ts` with `LikeKudoResponse = { liked: boolean; likeCount: number }`
- [x] T002 Create `src/app/api/kudos/[id]/like/route.ts` — POST handler: auth check, parse id, check existing like, toggle (insert or delete), return fresh count

## Phase 2: Client Integration

- [x] T003 Update `src/components/kudos/KudoCard.tsx` — internal `useState` for `isLiked`/`likeCount`/`isPending`; heart button calls API with optimistic update + rollback
- [x] T004 Remove `onLikeToggle` prop from KudoCard signature (now self-contained)
- [x] T005 Remove any `onLikeToggle` prop passing in callers (KudosFeed, HighlightKudos, client.tsx)

## Phase 3: Verification

- [x] T006 `yarn build` passes
- [x] T007 `yarn lint` zero errors
- [x] T008 Manual QA: click like on a kudo → DB row appears; click again → row deleted

---

## Dependencies

```
T001 → T002, T003 (shared type before API + client)
T002 → T008 (API must exist for manual test)
T003 → T004, T005 (KudoCard internal before cleaning callers)
```

## Summary

- **Total tasks**: 8
- **Phase 1 (API)**: 2
- **Phase 2 (Client)**: 3
- **Phase 3 (Verification)**: 3
