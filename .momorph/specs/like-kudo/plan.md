# Implementation Plan: Like Kudo

**Feature**: `like-kudo`
**Spec**: `spec.md`
**Created**: 2026-04-20

---

## Constitution Compliance

| Requirement | Constitution Rule | Status |
|-------------|-------------------|--------|
| TypeScript strict | Principle I | ✅ |
| Server Component default | Principle V | ✅ KudoCard remains client (already) |
| Supabase SSR auth | Principle IV | ✅ Session from httpOnly cookie |
| RLS for data access | Principle V | ✅ Use existing `kudo_likes` policies |
| OWASP validation | Principle IV | ✅ Kudo ID parsed + type-checked, no SQL concat |
| i18n | Principle VI | ✅ `ariaLike` / `ariaUnlike` already translated |

## Architecture Decisions

### 1. Single toggle endpoint (not separate like + unlike)

**Decision**: One `POST /api/kudos/[id]/like` that detects current state and toggles. Avoids client having to know current state to choose method.

```
POST /api/kudos/42/like
→ if kudo_likes row exists for (42, auth.uid): DELETE it, return { liked: false, likeCount: ... }
→ else: INSERT, return { liked: true, likeCount: ... }
```

### 2. Server returns authoritative count

**Decision**: API response includes fresh `likeCount` computed via `SELECT COUNT(*)`. Client reconciles its optimistic count with the server value. Prevents drift when multiple users like simultaneously.

### 3. Optimistic UI with rollback

**Decision**: On click, immediately flip `isLiked` + adjust `likeCount ± 1`. Fire request. On failure, revert both. On success, reconcile `likeCount` with server value (keep optimistic `isLiked` since server agrees).

### 4. In-flight lock per kudo

**Decision**: Local `isPending` state per KudoCard. While `true`, heart button ignores clicks. Prevents double-submission.

### 5. Initial `isLiked` from server-fetched kudos

**Decision**: Currently Kudos Live Board uses mock data. Real DB wiring is out of scope for this task (user mentioned this explicitly in prior conversation). For now:
- If the kudo comes from mock, `isLiked` is seeded from mock
- When API integration for Kudos Live Board happens later, the server will compute `isLiked` per current user

This means: **the API works against real DB, but the feed still uses mock data**. Clicking a heart on a mock kudo with `id=1` will actually write to DB (kudo_id=1 row may not exist, so FK will fail). **Test plan**: seed kudo row 1-8 in `supabase/seed.sql` (already done) so API calls succeed.

### 6. Type safety

**Decision**: Export API response type `LikeKudoResponse = { liked: boolean; likeCount: number }`. Both client and server import it.

## Project Structure

### New Files

| File | Purpose |
|------|---------|
| `src/app/api/kudos/[id]/like/route.ts` | POST toggle endpoint |
| `src/types/kudo-api.ts` | Shared types (`LikeKudoResponse`) |

### Modified Files

| File | Changes |
|------|---------|
| `src/components/kudos/KudoCard.tsx` | Add `useState` for `isLiked`/`likeCount`/`isPending`; wire heart button `onClick` to call API with optimistic update + rollback |
| `src/components/kudos/KudosFeed.tsx` | No change (KudoCard self-contained) |
| `src/components/kudos/HighlightKudos.tsx` | No change |
| `src/app/kudos/client.tsx` | Remove `onLikeToggle` prop passing (now internal to KudoCard) |

### Dependencies

None. Use built-in `fetch`.

## Implementation Approach

### Phase 1: API endpoint
- Create `POST /api/kudos/[id]/like` — auth check, parse id, check existing like, toggle, return fresh count

### Phase 2: Client integration
- Shared type file
- KudoCard: local state + optimistic update + API call + rollback
- In-flight lock

### Phase 3: Verification
- Build + lint
- Manual QA: click heart, check DB row appears; click again, row deleted; rapid double-click deduped; simulate API failure → UI reverts

## Testing Strategy

| Type | Focus |
|------|-------|
| Manual | Click like → verify DB insert; click unlike → verify DB delete |
| Manual | Rapid double-click → exactly one DB operation |
| Manual | Airplane mode → UI reverts after timeout |
| Unit (optional, no test runner) | Skip — covered by manual |

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Race condition: two tabs toggle simultaneously | Medium | Server returns authoritative count; UI reconciles |
| Mock kudo IDs don't exist in DB | High | Seed kudos 1-8 already in `supabase/seed.sql` |
| UNIQUE constraint violation on re-insert | Low | Toggle endpoint checks existence first |
| RLS blocks unauthenticated user | Expected | Returns 401; button should not render for anon (but entire `/kudos` is auth-gated) |

## Open Questions

- [ ] Should `kudo_with_details` view be updated to include `is_liked` per user? → **Decision**: Not needed for this task since feed is still mock. Handle when wiring feed to real DB.
