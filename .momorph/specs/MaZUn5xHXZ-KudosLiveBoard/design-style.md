# Design Style: Sun* Kudos - Live Board

**Frame Name**: `Sun* Kudos - Live board`
**MoMorph Screen ID**: `MaZUn5xHXZ`
**Figma Link**: https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C/SAA-2025---Internal-Live-Coding
**Extracted At**: 2026-04-13

---

## Design Tokens

### Colors (extends existing tokens)

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-bg-dark | #00101A | 100% | Page background (shared) |
| --color-kudo-card-bg | rgba(255,255,255,0.05) | 5% | Kudo post card background |
| --color-kudo-card-border | rgba(255,255,255,0.1) | 10% | Kudo card border |
| --color-heart-active | #EF4444 | 100% | Filled heart (liked) |
| --color-heart-inactive | #FFFFFF | 100% | Outline heart (not liked) |
| --color-hashtag-bg | rgba(255,234,158,0.15) | 15% | Hashtag pill background |
| --color-hashtag-text | #FFEA9E | 100% | Hashtag pill text |
| --color-input-bg | rgba(255,255,255,0.08) | 8% | Input bar background |
| --color-input-border | rgba(255,255,255,0.2) | 20% | Input bar border |
| --color-spotlight-bg | rgba(0,16,26,0.9) | 90% | Spotlight board background |
| --color-stat-value | #FFEA9E | 100% | Stat numbers (gold) |
| --color-secret-box-btn | #FFEA9E | 100% | "Mở Secret Box" button bg |
| --color-filter-border | rgba(255,255,255,0.3) | 30% | Filter dropdown border |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Usage |
|------------|-------------|------|--------|-------------|-------|
| --text-section-title | Montserrat | 48px | 800 | 56px | "HIGHLIGHT KUDOS", "ALL KUDOS", "SPOTLIGHT BOARD" |
| --text-section-caption | Montserrat | 14px | 500 | 20px | "Sun* Annual Awards 2025" caption |
| --text-kudo-sender | Montserrat | 14px | 700 | 20px | Sender/recipient name in kudo card |
| --text-kudo-dept | Montserrat | 12px | 400 | 16px | Department text |
| --text-kudo-body | Montserrat | 14px | 400 | 22px | Kudo message content |
| --text-kudo-timestamp | Montserrat | 12px | 400 | 16px | Timestamp "10:00 - 10/30/2025" |
| --text-kudo-label | Montserrat | 12px | 700 | 16px | "IDOL GIỜ TRẺ" category label |
| --text-heart-count | Montserrat | 14px | 600 | 20px | Heart count "1,000" |
| --text-hashtag | Montserrat | 12px | 500 | 16px | Hashtag text "#Dedicated" |
| --text-stat-label | Montserrat | 14px | 400 | 20px | Stat label text |
| --text-stat-value | Montserrat | 20px | 700 | 28px | Stat number (gold) |
| --text-input-placeholder | Montserrat | 14px | 400 | 20px | Input bar placeholder |
| --text-spotlight-count | Montserrat | 32px | 700 | 40px | "388 KUDOS" total |
| --text-filter-btn | Montserrat | 14px | 500 | 20px | "Hashtag", "Phòng ban" dropdown labels |
| --text-page-indicator | Montserrat | 16px | 600 | 24px | Carousel "2/5" |

### Key Spacing

| Token Name | Desktop | Mobile | Usage |
|------------|---------|--------|-------|
| --spacing-page-x | 144px | 20px | Page horizontal padding |
| --spacing-feed-gap | 24px | 16px | Gap between kudo posts |
| --spacing-sidebar-width | 320px | 100% | Right sidebar width |
| --spacing-sidebar-gap | 32px | 0 | Gap between feed and sidebar |
| --spacing-card-padding | 24px | 16px | Kudo card internal padding |
| --spacing-carousel-gap | 24px | 16px | Gap between carousel cards |
| --spacing-section-gap | 64px | 40px | Gap between major sections |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-kudo-card | 12px | Kudo post card |
| --radius-input | 100px | Input bar (pill) |
| --radius-hashtag | 100px | Hashtag pill |
| --radius-filter-btn | 8px | Filter dropdown button |
| --radius-avatar | 100% | User avatars (circle) |
| --radius-spotlight | 16px | Spotlight board container |
| --radius-secret-box-btn | 8px | "Mở Secret Box" button |

---

## Layout Structure (ASCII) — Desktop

```
┌────────────────────────────────────────────────────────────────┐
│  Page (100vw, scrollable, bg: #00101A)                          │
│                                                                 │
│  ┌── Header (fixed, "Sun* Kudos" active) ──────────────────┐  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌── Hero Banner (KUDOS branding) ─────────────────────────┐  │
│  │  "Hệ thống ghi nhận và cảm ơn" + KUDOS logo            │  │
│  │  [Input bar: "Hôm nay, bạn muốn gửi..."]               │  │
│  │  [Search: "Tìm kiếm profile Sunner"]                    │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌── Highlight Kudos ──────────────────────────────────────┐  │
│  │  "Sun* Annual Awards 2025" | "HIGHLIGHT KUDOS"          │  │
│  │  [Hashtag ▼] [Phòng ban ▼]                              │  │
│  │  ← [Card1] [Card2] [Card3*] [Card4] [Card5] →          │  │
│  │        ← 2/5 →                                          │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌── Spotlight Board ──────────────────────────────────────┐  │
│  │  "388 KUDOS" + word cloud/diagram of recipient names    │  │
│  │  [Pan/Zoom] [Search]                                    │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌── All Kudos (2-column) ─────────────────────────────────┐  │
│  │  ┌── Feed (left) ──────┐  ┌── Sidebar (right) ──────┐  │  │
│  │  │ "ALL KUDOS"          │  │ Stats:                  │  │  │
│  │  │ ┌── Kudo Post ────┐ │  │  Kudos received: 25    │  │  │
│  │  │ │ Sender → Recip  │ │  │  Kudos sent: 25        │  │  │
│  │  │ │ Timestamp/Label │ │  │  Hearts: 25            │  │  │
│  │  │ │ Message content │ │  │  SecretBox opened: 25  │  │  │
│  │  │ │ #hashtags       │ │  │  SecretBox pending: 25 │  │  │
│  │  │ │ ❤ 1,000 CopyLink│ │  │  [Mở Secret Box]      │  │  │
│  │  │ └─────────────────┘ │  │                        │  │  │
│  │  │ ┌── Kudo Post ────┐ │  │ 10 SUNNER NHẬN QUÀ    │  │  │
│  │  │ │ ...              │ │  │  • Huỳnh Dương Xuân   │  │  │
│  │  │ └─────────────────┘ │  │  • ...                 │  │  │
│  │  └─────────────────────┘  └─────────────────────────┘  │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌── Footer ───────────────────────────────────────────────┐  │
│  └─────────────────────────────────────────────────────────┘  │
│  [Widget Button] (fixed, bottom-right)                         │
└────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### Kudo Post Card

| Property | Desktop | Mobile |
|----------|---------|--------|
| bg | rgba(255,255,255,0.05) | same |
| border | 1px solid rgba(255,255,255,0.1) | same |
| radius | 12px | 8px |
| padding | 24px | 16px |
| Sender/Recipient | Avatar (40x40 circle) + Name (14px/700) + Dept (12px/400) |
| Arrow between | Small arrow icon connecting sender → recipient |
| Timestamp | 12px/400, white/50% |
| Label | "IDOL GIỜ TRẺ" — 12px/700, gold bg pill |
| Message | 14px/400, white, line-height 22px |
| Hashtags | Pills: bg rgba(255,234,158,0.15), text #FFEA9E, 12px/500, radius full |
| Heart | Icon (outline/filled) + count (14px/600), click toggles |
| Copy Link | Text link + icon, 14px/500 |

### Highlight Carousel Card

| Property | Value |
|----------|-------|
| width | ~380px per card |
| Same structure as kudo post but with "Xem chi tiết" link |
| Carousel arrows | 40x40 circle buttons with chevron icons |
| Page indicator | "2/5" centered below carousel |

### Right Sidebar

| Property | Value |
|----------|-------|
| width | 320px desktop |
| Stats | Label (14px/400) + value (20px/700 gold) per row |
| "Mở Secret Box" | Gold button (#FFEA9E), dark text, 8px radius |
| Recent gifts | Avatar (32x32) + name (14px/500) + dept (12px/400), up to 10 items |
| Sticky | top: 100px on desktop |

### Filter Dropdowns

| Property | Value |
|----------|-------|
| "Hashtag" / "Phòng ban" | Button with border, 14px/500, chevron icon |
| Dropdown | Dark bg, border, list of options |

---

## Responsive Specifications

| Component | Mobile | Tablet | Desktop |
|-----------|--------|--------|---------|
| Layout | Single column | Single column | 2-column (feed + sidebar) |
| Sidebar | Below feed, full width | Below feed | Sticky right (320px) |
| Carousel | Horizontal scroll, 1 card visible | 2 cards visible | 3 cards visible |
| Spotlight | Simplified / hidden | Scaled | Full diagram |
| Input bar | Full width | Full width | Full width |

---

## Implementation Mapping

| Design Element | React Component |
|----------------|-----------------|
| Hero Banner | `<KudosHero />` |
| Input Bar | `<KudoInputBar />` (Client) |
| Search Bar | `<SunnerSearch />` (Client) |
| Highlight Section | `<HighlightKudos />` (Client) |
| Highlight Card | `<HighlightCard />` |
| Carousel Controls | `<CarouselNav />` (Client) |
| Filter Dropdowns | `<KudosFilters />` (Client) |
| Spotlight Board | `<SpotlightBoard />` (Client) |
| All Kudos Feed | `<KudosFeed />` (Client) |
| Kudo Post Card | `<KudoPost />` |
| Right Sidebar | `<KudosSidebar />` (Client) |
| Stats Panel | `<StatsPanel />` |
| Secret Box Button | `<SecretBoxButton />` (Client) |
| Recent Gifts | `<RecentGifts />` |
| Header | `<Header />` + `<AuthHeaderNav />` (reuse) |
| Footer | `<Footer />` with navLinks (reuse) |

---

## Notes

- This is the FIRST page requiring real database/API integration (not static content)
- The page has 3 major interactive sections: Carousel + Feed + Sidebar
- Most components need to be Client Components due to interactivity
- The Spotlight Board is visually complex — MVP can use a simpler name grid
- Kudo posts resemble social media posts — consider using a post/card component pattern
- Hashtags are dynamic (from DB), not hardcoded
- The "Mở Secret Box" feature is a gamification element unique to this page
- Heart/like needs optimistic UI for good UX
- The search bar in the hero section searches for Sunner profiles, not kudos
