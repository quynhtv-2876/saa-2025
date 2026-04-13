# Design Style: Homepage SAA

**Frame ID**: `2167:9022` (Desktop)
**Frame Name**: `Homepage SAA` / `[iOS] Home`
**MoMorph Screen ID**: `i87tDx10uM` (Desktop) / `OuH1BUTYT0` (Mobile)
**Figma Link**: https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C/SAA-2025---Internal-Live-Coding
**Extracted At**: 2026-04-13

---

## Design Tokens

### Colors (extends Login tokens)

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-bg-dark | #00101A | 100% | Page background (same as Login) |
| --color-header-bg | #0B0F12 | 80% | Header bg (same as Login) |
| --color-btn-primary | #FFEA9E | 100% | CTA buttons, widget button |
| --color-btn-outline | transparent | - | "ABOUT KUDOS" button (border only) |
| --color-btn-outline-border | #998C5F | 100% | Outline button border |
| --color-text-white | #FFFFFF | 100% | Primary text |
| --color-text-gold | #FFEA9E | 100% | Active nav link, accent text |
| --color-text-secondary | rgba(255,255,255,0.7) | 70% | Descriptions, secondary text |
| --color-card-bg | rgba(255,255,255,0.05) | 5% | Award card background |
| --color-card-border | rgba(255,234,158,0.2) | 20% | Award card border/glow on hover |
| --color-divider | #2E3940 | 100% | Footer border (same as Login) |
| --color-kudos-bg | #0F0F0F | 100% | Sun*Kudos section card bg |
| --color-countdown-bg | rgba(255,255,255,0.1) | 10% | Countdown tile background |
| --color-nav-hover | rgba(255,255,255,0.1) | 10% | Nav link hover bg |
| --color-nav-active | #FFEA9E | 100% | Active nav text + underline |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Breakpoint | Usage |
|------------|-------------|------|--------|-------------|------------|-------|
| --text-hero-title | Montserrat | ~80px | 800 | 1.1 | Desktop | ROOT FURTHER (image, not text) |
| --text-countdown-number | Digital Numbers | 49px | 400 | 1 | Desktop | Countdown digits (special font) |
| --text-countdown-number | Digital Numbers | 36px | 400 | 1 | Mobile | Countdown digits (special font) |
| --text-countdown-label | Montserrat | 12px | 600 | 1 | Desktop | DAYS/HOURS/MINUTES |
| --text-coming-soon | Montserrat | 16px | 500 | 24px | Desktop | "Coming soon" subtitle |
| --text-event-info | Montserrat | 14px | 400 | 20px | Desktop | Event date/location |
| --text-cta-button | Montserrat | 22px | 700 | 28px | Desktop | ABOUT AWARDS / ABOUT KUDOS |
| --text-section-caption | Montserrat | 14px | 500 | 20px | Desktop | "Sun* annual awards 2025" |
| --text-section-title | Montserrat | 57px | 700 | 64px | Desktop | "Hệ thống giải thưởng" (letter-spacing: -0.25px) |
| --text-section-title | Montserrat | 32px | 700 | 40px | Mobile | Section title |
| --text-card-title | Montserrat | 24px | 400 | 32px | Desktop | Award card title (Regular, gold color) |
| --text-card-desc | Montserrat | 16px | 400 | 24px | Desktop | Award card description (letter-spacing: 0.5px) |
| --text-card-link | Montserrat | 14px | 600 | 20px | Desktop | "Chi tiết" link |
| --text-body | Montserrat | 16px | 400 | 28px | Desktop | Root Further content paragraph |
| --text-body | Montserrat | 14px | 400 | 24px | Mobile | Content paragraph |
| --text-nav-link | Montserrat | 14px | 700 | 20px | Desktop | Header nav links (letter-spacing: 0.1px) |
| --text-footer-link | Montserrat | 14px | 500 | 20px | Desktop | Footer nav links |
| --text-kudos-title | Montserrat | 32px | 700 | 40px | Desktop | "Sun* Kudos" title |

### Key Spacing

| Token Name | Desktop | Tablet | Mobile | Usage |
|------------|---------|--------|--------|-------|
| --spacing-page-x | 144px | 60px | 20px | Page horizontal padding (same as Login) |
| --spacing-section-gap | 120px | 80px | 40px | Gap between major sections |
| --spacing-card-row-gap | 80px | 40px | 24px | Gap between award card ROWS (vertical) |
| --spacing-card-col-gap | justify-between | 40px | 16px | Gap between cards in a row (desktop uses space-between on 1224px container with 336px cards) |
| --spacing-card-internal | 24px | 20px | 16px | Card image-to-text gap |
| --spacing-countdown-gap | 40px | 24px | 12px | Gap between countdown units |
| --spacing-cta-gap | 40px | 24px | 16px | Gap between CTA buttons |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-card-image | 24px | Award card image (with 0.955px solid #FFEA9E border) |
| --radius-btn-cta | 8px | CTA buttons |
| --radius-countdown-tile | 8px | Countdown number tiles (0.5px solid #FFEA9E border) |
| --radius-widget | 100px | Floating widget (pill) |
| --radius-kudos | 16px | Kudos section card |
| --radius-notification | 100px | Notification badge dot |

### Shadows & Effects

| Token Name | Value | Usage |
|------------|-------|-------|
| --shadow-card-image | `0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287` | Award card image gold glow |
| --shadow-widget | `0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287` | Widget button glow |
| --shadow-nav-active | `text-shadow: 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287` | Active nav link glow |
| --effect-countdown-blur | `backdrop-filter: blur(16.64px)` | Countdown tile glass effect |
| --effect-card-blend | `mix-blend-mode: screen` | Award card image overlay mode |

### Gradients (extends Login)

| Token Name | Value | Usage |
|------------|-------|-------|
| --gradient-hero-overlay | `linear-gradient(12deg, #00101A 23.7%, rgba(0,18,29,0.46) 38.34%, rgba(0,19,32,0) 48.92%)` | Hero cover overlay |
| --gradient-countdown-tile | `linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.10) 100%)` | Countdown tile glass fill (opacity:0.5) |

---

## Layout Structure (ASCII) — Desktop

```
┌──────────────────────────────────────────────────────────────────┐
│  Page (100vw, scrollable, bg: #00101A)                           │
│                                                                  │
│  ┌── A1_Header (fixed, top:0, z:10, h:80px) ────────────────┐  │
│  │ Logo | About SAA [active] | Awards | Kudos | Bell Lang Av │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌── Hero Section (100vh, relative) ─────────────────────────┐  │
│  │ BG Image + Gradients                                       │  │
│  │                                                             │  │
│  │  ROOT FURTHER (large branding image)                       │  │
│  │                                                             │  │
│  │  "Coming soon"                                             │  │
│  │  ┌──────┐ ┌──────┐ ┌──────┐                               │  │
│  │  │  20  │ │  20  │ │  20  │  Countdown tiles              │  │
│  │  │ DAYS │ │HOURS │ │ MIN  │                                │  │
│  │  └──────┘ └──────┘ └──────┘                                │  │
│  │                                                             │  │
│  │  Thời gian: 26/12/2025  Địa điểm: Âu Cơ Art Center       │  │
│  │  Tường thuật trực tiếp qua sống Livestream                 │  │
│  │                                                             │  │
│  │  [ABOUT AWARDS →] [ABOUT KUDOS →]                          │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌── B4_Content (Root Further Description) ──────────────────┐  │
│  │  ROOT FURTHER logo (small) + "/ /"                         │  │
│  │  Long Vietnamese paragraph about the event theme           │  │
│  │  English quote: "A tree with deep roots fears no storm"    │  │
│  │  Second paragraph about the initiative                     │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌── C_Awards Section ───────────────────────────────────────┐  │
│  │  "Sun* annual awards 2025" (caption)                       │  │
│  │  "Hệ thống giải thưởng" (section title)                   │  │
│  │                                                             │  │
│  │  ┌─────────┐ ┌─────────┐ ┌─────────┐                     │  │
│  │  │Top      │ │Top      │ │Top Proj │  Row 1 (3 cards)    │  │
│  │  │Talent   │ │Project  │ │Leader   │                      │  │
│  │  │Chi tiết │ │Chi tiết │ │Chi tiết │                      │  │
│  │  └─────────┘ └─────────┘ └─────────┘                     │  │
│  │                                                             │  │
│  │  ┌─────────┐ ┌─────────┐ ┌─────────┐                     │  │
│  │  │Best     │ │Signature│ │MVP      │  Row 2 (3 cards)    │  │
│  │  │Manager  │ │2025     │ │         │                      │  │
│  │  │Chi tiết │ │Chi tiết │ │Chi tiết │                      │  │
│  │  └─────────┘ └─────────┘ └─────────┘                     │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌── D_Sun*Kudos Section ────────────────────────────────────┐  │
│  │  "Phong trào ghi nhận" (caption)                           │  │
│  │  "Sun* Kudos" (title)                                      │  │
│  │  Description + KUDOS image                                 │  │
│  │  [Chi tiết →]                                              │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌── 7_Footer ───────────────────────────────────────────────┐  │
│  │  Logo | About SAA | Awards | Kudos | Tiêu chuẩn | ©2025  │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                  │
│  [Widget Button] (fixed, bottom-right, z:20)                    │
└──────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### A1_Header — Authenticated Navigation Bar

Extends Login Header with additional elements:

| Property | Desktop | Mobile |
|----------|---------|--------|
| **Node ID** | 2167:9091 | - |
| height | 80px | ~56px + status bar |
| background | rgba(11,15,18,0.8) | gradient |
| Nav links | "About SAA 2025", "Awards Information", "Sun* Kudos" | Hidden (bottom bar) |
| Active state | Gold text (#FFEA9E) + underline | Gold text |
| Hover state | bg: rgba(255,255,255,0.1) | - |
| Right controls | Bell, Language, Avatar (40x40px each) | VN dropdown, Search, Bell |

### B1_Countdown — Timer Section

| Property | Desktop | Mobile |
|----------|---------|--------|
| **Node ID** | 2167:9035 | - |
| Tile size | 51x82px per digit | ~40x64px |
| Tile bg | gradient: `linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.1) 100%)` opacity:0.5 | same |
| Tile border | 0.5px solid #FFEA9E | same |
| Tile radius | 8px | 6px |
| Tile effect | `backdrop-filter: blur(16.64px)` | same |
| Digit font | **Digital Numbers** ~49px/400 | ~36px/400 |
| Label font | Montserrat 12px/600 uppercase | 10px/600 |
| Gap between units | 40px | 12px |
| Gap between digits | 8px | 4px |

### C2_Award Cards — Grid

| Property | Desktop | Tablet | Mobile |
|----------|---------|--------|--------|
| **Node ID** | 5005:14974 | - | - |
| Grid columns | 3 | 2 | 2 |
| Card gap | 24px | 20px | 16px |
| Card size | 336x~504px | 280x~420px | flex |
| Image | 336x336, radius:24px, border: 0.955px solid #FFEA9E | same scaled | same |
| Image shadow | `0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287` | same | same |
| Image blend | `mix-blend-mode: screen` | same | same |
| Title | Montserrat 24px/400, gold (#FFEA9E), line-height:32px | 20px/400 | 16px/400 |
| Description | Montserrat 16px/400, white, line-height:24px, letter-spacing:0.5px, max 2 lines, ellipsis | 14px/400 | same |
| "Chi tiết" | Montserrat 16px/500, white, line-height:24px, with arrow icon (24x24) | 14px/500 | same |
| Hover | subtle lift + gold border glow intensifies | same | - |

### B3_CTA Buttons

| Property | "ABOUT AWARDS" (hover) | "ABOUT KUDOS" (normal) |
|----------|----------------------|----------------------|
| width | 276px | 276px |
| height | 60px | 60px |
| bg | #FFEA9E (filled) | transparent (outline) |
| border | none | 1px solid #998C5F |
| text color | #00101A | #FFEA9E |
| text | Montserrat 22px/700, line-height:28px | Montserrat 22px/700 |
| radius | 8px | 8px |
| padding | 16px 24px | 16px 24px |
| icon | arrow-right (24x24) | arrow-right (24x24) |
| hover | both buttons swap: filled ↔ outline | same swap |

### D1_SunKudos Section

| Property | Value |
|----------|-------|
| bg | #0F0F0F (with background image overlay) |
| layout | 2-column: text left, KUDOS image right |
| title | "Sun* Kudos" Montserrat 32px/700 gold |
| caption | "Phong trào ghi nhận" Montserrat 14px/500 |
| button | "Chi tiết" with arrow icon, same style as card links |

### 6_Widget Button (Floating)

| Property | Value |
|----------|-------|
| size | 105x64px (pill) |
| bg | #FFEA9E |
| radius | 100px (pill) |
| position | fixed, bottom-right (24px from edge) |
| z-index | 20 |
| icons | Pencil + SAA logo, "/" separator |

### 7_Footer — Extended

| Property | Desktop | Mobile |
|----------|---------|--------|
| layout | flex row: Logo, nav links, copyright | stacked |
| Nav links | About SAA, Awards Info, Sun*Kudos, Tiêu chuẩn chung | same |
| border-top | 1px solid #2E3940 | none |
| bg | transparent (on dark page bg) | same |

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
| Header | Logo + icons only, bottom nav bar | Condensed | Full nav links |
| Hero | Stacked, smaller sizes | Scaled | Full width |
| Countdown | 3 tiles, smaller | Medium | Large tiles |
| Award Grid | 2 columns | 2 columns | 3 columns |
| SunKudos | Stacked (image below text) | 2-column | 2-column |
| Footer | Stacked | Row | Row |
| Widget | Present (bottom-right) | same | same |
| Bottom Nav | Visible (SAA, Awards, Kudos, Profile) | Hidden | Hidden |

---

## Implementation Mapping

| Design Element | Node ID | React Component |
|----------------|---------|-----------------|
| Header (auth) | 2167:9091 | `<AuthHeader />` (extends `<Header />`) |
| Hero Section | 2167:9027 | `<HeroSection />` (reuse from Login, extended) |
| Countdown | 2167:9035 | `<Countdown />` (Client Component) |
| Event Info | 2167:9053 | `<EventInfo />` |
| CTA Buttons | 2167:9062 | `<CTAButtons />` |
| Content Block | 5001:14827 | `<ContentBlock />` |
| Awards Header | 2167:9069 | `<SectionHeader />` (reusable) |
| Award Card | C2.1-C2.6 | `<AwardCard />` (reusable, data-driven) |
| Award Grid | 5005:14974 | `<AwardGrid />` |
| SunKudos | 3390:10349 | `<SunKudosSection />` |
| Widget | 5022:15169 | `<WidgetButton />` (Client Component) |
| Footer (auth) | 5001:14800 | `<AuthFooter />` (extends `<Footer />`) |
| Bottom Nav | mobile only | `<BottomNav />` (mobile only) |

---

## Notes

- The page is scrollable (unlike Login which is full-viewport no-scroll)
- ROOT FURTHER in the hero is an image asset (same as Login), not text
- Award card images have a golden ring/glow effect achieved via CSS: `border: 0.955px solid #FFEA9E` + `box-shadow: 0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287` + `mix-blend-mode: screen`. The award NAME inside the ring is a static image asset.
- The countdown timer is the only real-time interactive element on this page
- "Coming soon" visibility is tied to countdown state
- Mobile has a bottom navigation bar that doesn't exist on desktop — this is a new component
- The Header needs significant extension from the Login version (add nav links, bell, avatar)
- CTA buttons have an interesting interaction: on hover, the filled and outline states swap between the two buttons
