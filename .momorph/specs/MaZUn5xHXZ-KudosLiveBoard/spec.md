# Feature Specification: Sun* Kudos - Live Board

**Frame Name**: `Sun* Kudos - Live board`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**MoMorph Screen ID**: `MaZUn5xHXZ`
**Created**: 2026-04-13
**Last Reviewed**: 2026-04-13
**Status**: Reviewed

---

## Overview

The Kudos Live Board is the main page for the Sun*Kudos recognition system — a key new feature of SAA 2025. It displays a live feed of gratitude messages (kudos) sent between Sun* employees, a highlight carousel of top kudos, a spotlight board showing kudo recipients visually, personal stats, and a "Secret Box" gift system. This is the most interactive page in the application, with real-time data, filtering, carousel navigation, and social interactions (likes, sharing).

---

## User Scenarios & Testing

### User Story 1 - View Kudos Feed (Priority: P1)

As an authenticated Sun* employee, I want to see all kudos messages so that I can read recognition given by colleagues.

**Why this priority**: The kudos feed is the core content of this page.

**Independent Test**: Navigate to `/kudos` → verify "ALL KUDOS" section renders with kudo posts.

**Acceptance Scenarios**:

1. **Given** the user navigates to `/kudos`, **When** the page loads, **Then** the "ALL KUDOS" section displays a feed of kudo posts, each showing: sender avatar + name + department, recipient avatar + name + department, timestamp, "IDOL GIỜ TRẺ" label (or similar category), message content, hashtags, heart count, and "Copy Link" button.

2. **Given** the feed has multiple pages, **When** the user scrolls down, **Then** more kudos load (infinite scroll or pagination).

3. **Given** the user clicks a heart icon on a kudo, **Then** the heart count increments and the icon shows filled/active state.

4. **Given** the user clicks "Copy Link" on a kudo, **Then** the kudo's shareable link is copied to clipboard.

---

### User Story 2 - Highlight Kudos Carousel (Priority: P1)

As a user, I want to see the top highlighted kudos so that I can discover the most appreciated messages.

**Why this priority**: Highlight section is prominently placed above the feed.

**Acceptance Scenarios**:

1. **Given** the page loads, **Then** the "HIGHLIGHT KUDOS" section shows a carousel of 5 highlighted kudo cards.

2. **Given** the user clicks the right arrow, **Then** the carousel slides to the next card. Page indicator updates (e.g., "2/5").

3. **Given** the user is on the last card, **Then** the right arrow is disabled (no wrap-around).

4. **Given** the user clicks "Xem chi tiết" on a highlight card, **Then** the kudo detail view opens.

---

### User Story 3 - Filter Kudos (Priority: P1)

As a user, I want to filter kudos by hashtag or department so that I can find relevant messages.

**Acceptance Scenarios**:

1. **Given** the user clicks "Hashtag" dropdown, **Then** a list of available hashtags appears (from database).

2. **Given** the user selects a hashtag, **Then** the kudos feed and highlight carousel filter to show only kudos with that hashtag.

3. **Given** the user clicks "Phòng ban" dropdown, **Then** a list of departments appears (from database).

4. **Given** the user selects a department, **Then** the feed filters accordingly.

---

### User Story 4 - Personal Stats & Secret Box (Priority: P1)

As a user, I want to see my kudos stats and open secret boxes so that I can track my recognition.

**Acceptance Scenarios**:

1. **Given** the page loads, **Then** the right sidebar shows: "Số Kudos bạn nhận được", "Số Kudos bạn đã gửi", "Số tim bạn nhận được", "Số Secret Box bạn đã mở", "Số Secret Box chưa mở" — each with a numeric value.

2. **Given** the user clicks "Mở Secret Box" button, **Then** a Secret Box opening dialog appears.

3. **Given** the sidebar shows "10 SUNNER NHẬN QUÀ MỚI NHẤT", **Then** a list of 10 recent gift recipients is displayed with avatar, name, and department.

---

### User Story 5 - Write a Kudo (Priority: P1)

As a user, I want to send a kudo to a colleague so that I can express gratitude.

**Acceptance Scenarios**:

1. **Given** the user clicks the input bar "Hôm nay, bạn muốn gửi lời cảm ơn...", **Then** a write kudo dialog opens (separate screen spec: `ihQ26W78P2`).

---

### User Story 6 - Spotlight Board (Priority: P2)

As a user, I want to see a visual overview of kudo recipients so that I can see who is most recognized.

**Acceptance Scenarios**:

1. **Given** the page loads, **Then** the "SPOTLIGHT BOARD" section displays a visual word-cloud/diagram showing recipient names with total "388 KUDOS" count.

2. **Given** the user clicks a name on the spotlight, **Then** that person's profile opens.

3. **Given** the user uses the search bar, **Then** results filter the spotlight display.

---

### Edge Cases

- **No kudos data**: Show empty state with "Chưa có lời cảm ơn nào" message.
- **Long kudo messages**: Truncate at ~3 lines with "xem thêm" expand option.
- **Hashtag overflow**: Hashtags wrap to next line, scrollable on mobile.
- **Secret Box count = 0**: "Mở quà" button disabled.
- **Spotlight with many names**: Pan/zoom controls available.

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | ID | Description | Interactions |
|-----------|-----|-------------|--------------|
| A_KV Kudos | 2940:13437 | Hero banner with KUDOS branding | Static |
| A.1_Button ghi nhận | 2940:13449 | Input bar (pill) to open write kudo dialog | Click → open dialog |
| B_Highlight | 2940:13451 | Highlight kudos carousel section | Arrows, page indicator |
| B.1_Header | - | Section title + filter dropdowns | Filter controls |
| B.2_Carousel | - | 5 highlight kudo cards | Slide, arrows |
| B.3_KUDO card | - | Highlight kudo card | View detail, copy link |
| B.5_Pagination | - | Carousel page indicator + arrows | Navigation |
| B.6_Spotlight Header | - | "SPOTLIGHT BOARD" section title | Static |
| B.7_Spotlight | - | Word cloud/diagram of recipients | Click name → profile, pan/zoom |
| C_All Kudos | - | Kudos feed section | Scroll, like, copy |
| C.3_KUDO Post | - | Individual kudo post in feed | Like, copy link, avatar click |
| D_Right Sidebar | - | Stats + Secret Box + Recent gifts | "Mở quà" button |
| Header | (shared) | Sun* Kudos = active | Navigation |
| Footer | (shared) | Same as Homepage | Navigation |

> **See [design-style.md](design-style.md) for complete visual specifications.**

### Layout Structure

- **Main content area**: 2-column — feed left + stats sidebar right (desktop)
- **Hero**: Full-width banner with KUDOS branding + input bar + search
- **Highlight**: Full-width carousel section
- **Spotlight**: Full-width visual board
- **All Kudos**: 2-column — kudo feed left + sidebar right

### Responsive Behavior

- **Desktop (≥1024px)**: 2-column layout (feed + sidebar), full carousel
- **Tablet (768-1023px)**: Single column, sidebar collapses below feed
- **Mobile (<768px)**: Single column, simplified spotlight, smaller cards

### Accessibility

- **Carousel**: Arrow buttons with `aria-label`, page indicator with `aria-live="polite"`
- **Kudo cards**: Semantic article elements, heart button `aria-label="Thả tim"`
- **Filters**: Dropdowns with `aria-haspopup`, `aria-expanded`
- **Sidebar stats**: Use `<dl>` for stat label/value pairs

---

## Requirements

### Functional Requirements

- **FR-001**: Page MUST require authentication.
- **FR-002**: Kudos feed MUST load from Supabase with pagination.
- **FR-003**: Highlight carousel MUST display top 5 kudos by heart count.
- **FR-004**: Filters (Hashtag, Phòng ban) MUST query from Supabase and filter results.
- **FR-005**: Heart/like MUST update in real-time (optimistic UI + Supabase update).
- **FR-006**: Personal stats MUST reflect current user's data.
- **FR-007**: "10 SUNNER NHẬN QUÀ MỚI NHẤT" MUST show recent gift recipients.
- **FR-008**: Input bar click MUST open write kudo dialog.
- **FR-009**: "Mở Secret Box" MUST open gift dialog.
- **FR-010**: Header nav MUST show "Sun* Kudos" as active.
- **FR-011**: All text MUST come from i18n translations.

### Technical Requirements

- **TR-001**: Kudos data MUST be fetched from Supabase `kudos` table (predicted).
- **TR-002**: Real-time updates via Supabase Realtime subscriptions (predicted).
- **TR-003**: Carousel MUST use CSS scroll-snap or a lightweight carousel approach.
- **TR-004**: Spotlight board MAY use a canvas/SVG-based visualization or CSS grid with positioned elements.
- **TR-005**: Reuse AuthHeaderNav, Footer, LanguageSelector, WidgetButton, BottomNav.
- **TR-006**: Database schema required for: `kudos`, `kudos_likes`, `secret_boxes`, `hashtags`, `departments`.

---

## API Dependencies (Predicted)

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| `/api/kudos` | GET | Fetch kudos feed (paginated, filtered) | **New** |
| `/api/kudos/highlights` | GET | Fetch top 5 highlighted kudos | **New** |
| `/api/kudos` | POST | Create new kudo | **New** |
| `/api/kudos/:id/like` | POST | Like/unlike a kudo | **New** |
| `/api/kudos/stats` | GET | Get current user's stats | **New** |
| `/api/secret-boxes` | GET | Get user's secret box status | **New** |
| `/api/secret-boxes/:id/open` | POST | Open a secret box | **New** |
| `/api/hashtags` | GET | List available hashtags | **New** |
| `/api/departments` | GET | List departments | **New** |
| `/api/gifts/recent` | GET | Get 10 recent gift recipients | **New** |

---

## State Management

### Local Component State (Client)

- `highlightIndex`: number — current carousel position
- `selectedHashtag`: string | null — active hashtag filter
- `selectedDepartment`: string | null — active department filter
- `kudosFeed`: KudoPost[] — loaded kudo posts
- `userStats`: Stats object — personal counters
- `locale`: Locale — language state

### Server State

- `user`: Supabase session
- Supabase queries for kudos, stats, hashtags, departments

---

## Success Criteria

- **SC-001**: Kudos feed loads and displays posts with all metadata.
- **SC-002**: Carousel navigates between 5 highlighted kudos.
- **SC-003**: Filters work correctly and update feed + highlights.
- **SC-004**: Personal stats display correct values.
- **SC-005**: Heart/like works with optimistic UI.

---

## Out of Scope

- Write Kudo dialog internals (separate spec: `ihQ26W78P2`)
- Secret Box opening dialog internals (separate spec)
- User profile page (separate spec)
- Real-time WebSocket subscription (can use polling initially)
- Spotlight board complex visualization (can simplify to a grid initially)

---

## Dependencies

- [x] Homepage + Awards implemented (shared components)
- [x] Constitution v1.1.0
- [ ] Database schema for kudos, likes, secret boxes
- [ ] API endpoints (listed above — need to be created)
- [ ] Write Kudo dialog (separate screen)

---

## Notes

- This is the FIRST page that requires **real API endpoints and database**. All previous pages were static content.
- The Kudos feed is similar to a social media feed — consider infinite scroll with cursor-based pagination.
- The Spotlight Board is visually complex — for MVP, use a simpler grid of names. The word-cloud/diagram can be a future enhancement.
- Secret Box is a gamification feature — opening reveals a random reward.
- The "10 SUNNER NHẬN QUÀ MỚI NHẤT" sidebar is a real-time leaderboard that should update periodically.
- Hashtags are user-generated and stored in the database (e.g., #Dedicated, #Inspiring, #Dedicated).
- The right sidebar is fixed/sticky on desktop, stacked below feed on mobile.
