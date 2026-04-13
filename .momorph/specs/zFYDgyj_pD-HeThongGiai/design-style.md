# Design Style: Hệ thống giải (Awards Information)

**Frame ID**: `313:8437` (Desktop)
**Frame Name**: `Hệ thống giải`
**MoMorph Screen ID**: `zFYDgyj_pD`
**Figma Link**: https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C/SAA-2025---Internal-Live-Coding
**Extracted At**: 2026-04-13

---

## Design Tokens

### Colors (extends Homepage tokens)

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-bg-dark | #00101A | 100% | Page background (shared) |
| --color-header-bg | #0B0F12 | 80% | Header bg (shared) |
| --color-text-white | #FFFFFF | 100% | Primary text |
| --color-text-gold | #FFEA9E | 100% | Award titles, active nav, section title, prize values |
| --color-text-secondary | rgba(255,255,255,0.7) | 70% | Award descriptions, secondary text |
| --color-nav-active | #FFEA9E | 100% | Active sidebar item (gold text + underline) |
| --color-nav-hover | rgba(255,255,255,0.1) | 10% | Sidebar item hover |
| --color-card-bg | rgba(255,255,255,0.03) | 3% | Award card background (subtle) |
| --color-card-divider | rgba(255,255,255,0.1) | 10% | Divider between award cards |
| --color-divider | #2E3940 | 100% | Footer border (shared) |
| --color-kudos-bg | #0F0F0F | 100% | Sun*Kudos section (shared) |
| --color-sidebar-indicator | #FFEA9E | 100% | Sidebar active underline/dot |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Usage |
|------------|-------------|------|--------|-------------|-------|
| --text-section-title | Montserrat | 57px | 700 | 64px | "Hệ thống giải thưởng SAA 2025" (desktop) |
| --text-section-title-mobile | Montserrat | 32px | 700 | 40px | Section title (mobile) |
| --text-section-caption | Montserrat | 14px | 500 | 20px | "Sun* Annual Awards 2025" caption |
| --text-award-name | Montserrat | 36px | 700 | 44px | Award section heading (e.g., "Top Talent") |
| --text-award-desc | Montserrat | 16px | 700 | 24px | Award description paragraph (letter-spacing: 0.5px, justified) |
| --text-prize-label | Montserrat | 14px | 500 | 20px | "Số lượng giải thưởng:", "Giá trị giải thưởng:" |
| --text-prize-value | Montserrat | 32px | 700 | 40px | Prize amount "7.000.000 VNĐ" (gold) |
| --text-prize-quantity | Montserrat | 32px | 700 | 40px | Quantity number "10" (gold) |
| --text-prize-unit | Montserrat | 14px | 400 | 20px | Unit label "Đơn vị", "Cá nhân", "Tập thể" |
| --text-prize-note | Montserrat | 14px | 400 | 20px | "cho mỗi giải thưởng" note |
| --text-sidebar-item | Montserrat | 14px | 500 | 20px | Sidebar nav item (inactive) |
| --text-sidebar-active | Montserrat | 14px | 700 | 20px | Sidebar nav item (active, gold) |
| --text-nav-link | Montserrat | 14px | 700 | 20px | Header nav links (shared) |

### Key Spacing

| Token Name | Desktop | Tablet | Mobile | Usage |
|------------|---------|--------|--------|-------|
| --spacing-page-x | 144px | 60px | 20px | Page horizontal padding (shared) |
| --spacing-sidebar-width | 178px | 0 (hidden) | 0 (hidden) | Left sidebar width |
| --spacing-sidebar-gap | 80px | - | - | Gap between sidebar and content |
| --spacing-content-width | 856px | 100% | 100% | Award card content area width |
| --spacing-card-gap | 80px | 60px | 40px | Gap between award cards (vertical) |
| --spacing-card-internal | 40px | 32px | 24px | Gap between image and content within card |
| --spacing-prize-gap | 24px | 20px | 16px | Gap between prize label and value |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-card-image | 24px | Award badge image corners |
| --radius-kudos | 16px | Sun*Kudos section card |
| --border-card-image | 0.955px solid #FFEA9E | Award badge gold border |
| --border-sidebar-active | 2px solid #FFEA9E | Sidebar active underline |

### Shadows & Effects

| Token Name | Value | Usage |
|------------|-------|-------|
| --shadow-card-image | `0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287` | Award badge gold glow |
| --effect-card-blend | `mix-blend-mode: screen` | Award badge image overlay |

---

## Layout Structure (ASCII) — Desktop

```
┌───────────────────────────────────────────────────────────────────┐
│  Page (100vw, scrollable, bg: #00101A)                            │
│                                                                   │
│  ┌── Header (fixed, top:0, z:10, h:80px) ─────────────────────┐ │
│  │ Logo | About SAA | Awards [active] | Kudos | Bell Lang Av   │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                                                                   │
│  ┌── Keyvisual Hero (w:100%, ~400px) ──────────────────────────┐ │
│  │  ROOT FURTHER artwork + gradient overlay                     │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                                                                   │
│  ┌── Section Title ────────────────────────────────────────────┐ │
│  │  "Sun* Annual Awards 2025" (caption)                        │ │
│  │  "Hệ thống giải thưởng SAA 2025" (title, 57px gold)        │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                                                                   │
│  ┌── 2-Column Layout (px:144) ─────────────────────────────────┐ │
│  │  ┌── Sidebar (200px, sticky) ──┐  ┌── Content ───────────┐ │ │
│  │  │ ● Top Talent [active]       │  │ ┌── D.1 Top Talent ┐ │ │ │
│  │  │   Top Project               │  │ │ [Image] [Content] │ │ │ │
│  │  │   Top Project Leader        │  │ │ Qty: 10 Đơn vị    │ │ │ │
│  │  │   Best Manager              │  │ │ Prize: 7M VNĐ     │ │ │ │
│  │  │   Signature 2025            │  │ └────────────────────┘ │ │ │
│  │  │   MVP                       │  │         gap: 80px      │ │ │
│  │  │                             │  │ ┌── D.2 Top Project ┐ │ │ │
│  │  │                             │  │ │ [Image] [Content] │ │ │ │
│  │  │                             │  │ │ Qty: 02 Tập thể   │ │ │ │
│  │  │                             │  │ │ Prize: 15M VNĐ    │ │ │ │
│  │  │                             │  │ └────────────────────┘ │ │ │
│  │  │                             │  │         ...            │ │ │
│  │  │                             │  │ ┌── D.6 MVP ────────┐ │ │ │
│  │  │                             │  │ │ [Image] [Content] │ │ │ │
│  │  │                             │  │ │ Qty: 01            │ │ │ │
│  │  │                             │  │ │ Prize: 15M VNĐ    │ │ │ │
│  │  │                             │  │ └────────────────────┘ │ │ │
│  │  └─────────────────────────────┘  └────────────────────────┘ │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                                                                   │
│  ┌── Sun*Kudos Section ───────────────────────────────────────┐  │
│  │  "Phong trào ghi nhận" / "Sun* Kudos" / desc / [Chi tiết] │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│  ┌── Footer ──────────────────────────────────────────────────┐  │
│  │  Logo | About SAA | Awards | Kudos | Tiêu chuẩn | ©2025   │  │
│  └────────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### C_Menu List — Sidebar Navigation

| Property | Desktop | Mobile |
|----------|---------|--------|
| **Node ID** | 313:8459 | - |
| width | 200px | Hidden |
| position | sticky, top: 100px | - |
| layout | flex column, gap: 8px | - |
| item font (inactive) | Montserrat 14px/500, white | - |
| item font (active) | Montserrat 14px/700, gold (#FFEA9E) | - |
| active indicator | Left border 2px solid #FFEA9E or underline | - |
| hover | bg: rgba(255,255,255,0.1), rounded | - |
| item padding | 8px 12px | - |
| icon | Small dot/bullet before text | - |

### D.1-D.6 — Award Detail Cards

| Property | Desktop | Mobile |
|----------|---------|--------|
| layout | 2-column: image left (336x336) + content right | Stacked: image top + content below |
| image | 336x336, border: 0.955px solid #FFEA9E, radius: 24px, shadow: gold glow, mix-blend-mode: screen | Same, scaled |
| gap | 40px between image and content | 24px |
| title | Montserrat 36px/700, white, line-height: 44px | 24px/700 |
| description | Montserrat 16px/700, white, line-height: 24px, letter-spacing: 0.5px, text-align: justify | 14px/400 |
| qty label | "Số lượng giải thưởng:" Montserrat 14px/500, white | same |
| qty value | Montserrat 32px/700, gold (#FFEA9E) | 24px/700 |
| qty unit | Montserrat 14px/400, white | same |
| prize label | "Giá trị giải thưởng:" Montserrat 14px/500, white | same |
| prize value | Montserrat 32px/700, gold (#FFEA9E) | 24px/700 |
| prize note | "cho mỗi giải thưởng" Montserrat 14px/400, white/70% | same |
| card spacing | 80px between cards (vertical) | 40px |
| section id | `id="top-talent"`, `id="top-project"`, etc. | same |

### A_Title — Section Header

| Property | Desktop | Mobile |
|----------|---------|--------|
| caption | "Sun* Annual Awards 2025" Montserrat 14px/500, gold | same |
| title | "Hệ thống giải thưởng SAA 2025" Montserrat 57px/700, gold, letter-spacing: -0.25px | 32px/700 |

---

## Responsive Specifications

### Breakpoints

| Name | Min Width | Tailwind |
|------|-----------|----------|
| Mobile | 0 | default |
| Tablet | 768px | `md:` |
| Desktop | 1024px | `lg:` |

### Key Responsive Changes

| Component | Mobile | Tablet | Desktop |
|-----------|--------|--------|---------|
| Sidebar | Hidden | Hidden or horizontal tabs | Sticky left column (200px) |
| Award cards | Stacked (image top, content below) | 2-column (image left, content right) | 2-column |
| Section title | 32px | 42px | 57px |
| Prize/qty values | 24px | 28px | 32px |
| Card gap | 40px | 60px | 80px |
| Image size | 100% width, aspect-ratio 1:1 | 280px | 336px |

---

## Implementation Mapping

| Design Element | Node ID | React Component |
|----------------|---------|-----------------|
| Hero Banner | 313:8437 | `<AwardsHero />` (reuse HomeHero pattern) |
| Section Title | 313:8453 | `<SectionHeader />` (reuse from Homepage) |
| Sidebar Nav | 313:8459 | `<AwardsSidebar />` (Client Component — scroll-spy) |
| Award Card | D.1-D.6 | `<AwardDetailCard />` (Server Component) |
| Sun*Kudos | 335:12023 | `<SunKudosSection />` (reuse from Homepage) |
| Header | (shared) | `<Header />` + `<AuthHeaderNav />` (reuse) |
| Footer | (shared) | `<Footer />` with navLinks (reuse) |

---

## Notes

- The page reuses many components from Homepage (Header, Footer, SectionHeader, SunKudosSection)
- The main new component is `<AwardsSidebar />` with scroll-spy behavior
- Award cards on this page show FULL descriptions and prize details, unlike Homepage which shows truncated 2-line cards
- The 2-column sticky sidebar layout is unique to this page
- Award badge images are the same as Homepage (`award-bg.png` + individual name images)
- Prize values use large gold typography (32px/700) — visually prominent
- Signature 2025 has a unique layout with TWO prize tiers (individual + team)
