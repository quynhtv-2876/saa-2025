# Feature Specification: Like Kudo

**Feature ID**: `like-kudo`
**Parent Screen**: Kudos Live Board (`MaZUn5xHXZ-KudoLiveBoard`)
**Created**: 2026-04-20
**Priority**: P1

---

## Overview

On the Kudos Live Board, every kudo card displays a **heart button** + like count. Currently the heart has UI only — clicking does nothing. This feature wires it to the DB so users can like/unlike kudos and see real-time counts.

**Target users**: All authenticated Sunners viewing the Kudos feed.

**Business context**: Likes are the primary social signal for kudos. Without them, there's no way to amplify outstanding recognition. The `kudo_likes` table and RLS policies already exist in the schema — this feature turns data into UX.

---

## User Stories

### US1: Toggle like on a kudo [P1]

**As a** Sunner viewing the Kudos feed,
**I want** to click the heart button on a kudo to like it (and click again to unlike),
**So that** I can express agreement and boost recognition for my colleagues.

#### Acceptance Scenarios

**Scenario 1 (Happy path — like)**
- Given I view a kudo I haven't liked (heart outline, count N)
- When I click the heart
- Then the heart fills red, count becomes N+1, and a `kudo_likes` row is inserted for my user

**Scenario 2 (Happy path — unlike)**
- Given I view a kudo I already liked (heart filled, count N)
- When I click the heart
- Then the heart becomes outline, count becomes N-1, and my `kudo_likes` row is deleted

**Scenario 3 (Optimistic UI)**
- Given slow network
- When I click the heart
- Then the UI updates immediately without waiting for the server response

**Scenario 4 (Rollback on error)**
- Given my like request fails (network error or server 500)
- When the error returns
- Then the UI reverts to the previous state (not-liked or liked) and shows an unobtrusive error

**Scenario 5 (Idempotent double-click)**
- Given I double-click the heart rapidly
- When both clicks are processed
- Then the final state matches a single toggle (not two)

### US2: Persist like state across navigation [P1]

**As a** Sunner,
**I want** my likes to remain after I refresh the page or come back later,
**So that** my feedback isn't lost.

#### Acceptance Scenarios

**Scenario 1**
- Given I liked 3 kudos yesterday
- When I open the Kudos Live Board today
- Then all 3 hearts are filled and counts include my likes

### US3: Show total like count per kudo [P1]

**As a** Sunner,
**I want** to see how many people liked each kudo,
**So that** I know which kudos resonate most.

#### Acceptance Scenarios

**Scenario 1**
- Given a kudo has 42 likes across all users
- When any user views it
- Then the count displays "42" next to the heart

---

## Functional Requirements

| FR# | Requirement |
|-----|-------------|
| FR1 | A `POST /api/kudos/[id]/like` endpoint MUST toggle the like for the authenticated user (insert if absent, delete if present) |
| FR2 | The endpoint MUST return `{ liked: boolean, likeCount: number }` reflecting the new state |
| FR3 | Kudos Live Board MUST fetch kudos with the current user's like status included (derived from `kudo_likes`) |
| FR4 | Clicking the heart MUST update UI optimistically before the server responds |
| FR5 | On request failure, UI MUST revert to the previous state |
| FR6 | Rapid consecutive clicks MUST be debounced or queued so the final DB state matches UI |
| FR7 | The count MUST be sourced from DB (`COUNT(kudo_likes)`) not local state (except during optimistic update) |
| FR8 | Only authenticated users can like; anonymous users MUST NOT see the heart as clickable (FR enforced by RLS: `kudo_likes: users can like` policy) |
| FR9 | Aria-label MUST toggle between `t.ariaLike` and `t.ariaUnlike` (already implemented) |

---

## Out of Scope (v1)

- Like leaderboards / "most liked kudo" views
- Notifications to sender when their kudo gets liked
- Undo toast ("Unliked — Undo?")
- Like history page

---

## UI/UX Requirements

Visual is unchanged — existing [KudoCard.tsx](src/components/kudos/KudoCard.tsx) heart button and count already match Figma. This feature wires up behavior only.

**Interactions**:
- Heart fill color: `#EF4444` (red-500) when liked, outline + `white/60` when not
- Hover: slight color shift (existing)
- Click: immediate fill/unfill transition (no animation required v1)
- Tap target: entire button (heart + count) is clickable

**Accessibility**:
- Aria-pressed reflects liked state
- Keyboard focusable
- Screen reader announces count change

---

## Data Requirements

**Existing tables** (no schema changes):

- `kudo_likes (id, kudo_id, user_id, created_at)` — UNIQUE (kudo_id, user_id)
- RLS: `kudo_likes: users can like` (INSERT where user_id = auth.uid()), `kudo_likes: users can unlike own` (DELETE where user_id = auth.uid()), `kudo_likes: anyone can read`

**Derived data**:
- `likeCount` per kudo = `COUNT(*) FROM kudo_likes WHERE kudo_id = ?`
- `isLiked` per (kudo, user) = `EXISTS (SELECT 1 FROM kudo_likes WHERE kudo_id = ? AND user_id = auth.uid())`

The existing `kudo_with_details` view already exposes `like_count`. Need to join `kudo_likes` to also compute `is_liked` per current user.

---

## API Requirements

| Endpoint | Method | Purpose | Response |
|----------|--------|---------|----------|
| `/api/kudos/[id]/like` | POST | Toggle like for current user | `{ liked: boolean, likeCount: number }` |

**Request**: No body (user ID from session cookie).

**Response codes**:
- `200` — toggle succeeded
- `401` — not authenticated
- `404` — kudo not found
- `500` — DB error

---

## State Management

- **KudoCard** (client component) owns `isLiked` + `likeCount` local state for optimistic updates
- On click: update local state → POST to API → on success, reconcile with server response; on failure, revert
- Parent `KudosFeed` passes initial `isLiked`/`likeCount` from server-fetched kudo

---

## Non-Functional Requirements

- Optimistic UI response < 16ms (no loading spinner needed)
- API response < 300ms P95 (single DB toggle)
- Rapid-click debounce: ignore clicks while a request is in-flight for that kudo
