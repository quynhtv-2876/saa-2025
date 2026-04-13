# Design Style: Login

**Frame ID**: `662:14387` (Desktop) / `6885:8963` (Mobile)
**Frame Name**: `Login` / `[iOS] Login`
**MoMorph Screen ID**: `GzbNeVGJHz` (Desktop) / `8HGlvYGJWq` (Mobile)
**Figma Link**: https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C/SAA-2025---Internal-Live-Coding
**Extracted At**: 2026-04-08
**Last Reviewed**: 2026-04-08

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-bg-dark | #00101A | 100% | Page background, primary dark |
| --color-header-bg | #0B0F12 | 80% | Header background (semi-transparent) |
| --color-btn-login | #FFEA9E | 100% | Login button background |
| --color-btn-login-hover | #FFE07A | 100% | Login button hover (slightly more saturated gold) |
| --color-btn-login-active | #FFD54F | 100% | Login button active/pressed |
| --color-text-white | #FFFFFF | 100% | All text on dark background |
| --color-text-dark | #00101A | 100% | Button text on light background |
| --color-divider | #2E3940 | 100% | Footer border-top |
| --color-focus-light | #FFFFFF | 100% | Focus ring on dark background |
| --color-focus-btn | #FFEA9E | 100% | Focus ring on login button |
| --color-error | #EF4444 | 100% | Error toast background accent |

### Gradients

| Token Name | Value | Usage |
|------------|-------|-------|
| --gradient-left-overlay | `linear-gradient(90deg, #00101A 0%, #00101A 25.41%, rgba(0,16,26,0) 100%)` | Desktop: left-side content readability overlay |
| --gradient-bottom-overlay | `linear-gradient(0deg, #00101A 22.48%, rgba(0,19,32,0) 51.74%)` | Bottom gradient overlay |
| --gradient-header-mobile | `linear-gradient(180deg, #00101A 0%, rgba(0,16,26,0.3) 76%, rgba(0,16,26,0) 100%)` | Mobile: header fade at opacity 0.9 |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing | Breakpoint |
|------------|-------------|------|--------|-------------|----------------|------------|
| --text-hero-desc | Montserrat | 20px | 700 (Bold) | 40px | 0.5px | Desktop |
| --text-hero-desc | Montserrat | 14px | 300 (Light) | 20px | 0.25px | Mobile |
| --text-hero-desc | Montserrat | 16px | 500 (Medium) | 28px | 0.35px | Tablet |
| --text-btn-login | Montserrat | 22px | 700 (Bold) | 28px | 0px | Desktop |
| --text-btn-login | Montserrat | 14px | 500 (Medium) | 20px | 0px | Mobile |
| --text-btn-login | Montserrat | 18px | 600 (SemiBold) | 24px | 0px | Tablet |
| --text-lang-selector | Montserrat | 16px | 700 (Bold) | 24px | 0.15px | Desktop |
| --text-lang-selector | Montserrat | 14px | 500 (Medium) | 20px | 0px | Mobile |
| --text-footer | Montserrat Alternates | 16px | 700 (Bold) | 24px | 0% | Desktop |
| --text-footer | Montserrat | 12px | 400 (Regular) | 16px | 0% | Mobile |
| --text-footer | Montserrat Alternates | 14px | 600 (SemiBold) | 20px | 0% | Tablet |
| --text-btn-loading | Montserrat | 22px/14px | 700/500 | 28px/20px | 0px | Desktop/Mobile |

### Spacing

| Token Name | Desktop | Tablet | Mobile | Usage |
|------------|---------|--------|--------|-------|
| --spacing-page-x | 144px | 60px | 20px | Page horizontal padding |
| --spacing-page-y | 96px | 60px | - | Page vertical padding |
| --spacing-header-x | 144px | 60px | 20px | Header horizontal padding |
| --spacing-header-y | 12px | 12px | - | Header vertical padding |
| --spacing-footer-x | 90px | 90px | 90px | Footer horizontal padding |
| --spacing-footer-y | 40px | 30px | 16px | Footer vertical padding |
| --spacing-content-gap | 80px | 60px | 32px | Gap between key visual and content block |
| --spacing-text-btn-gap | 24px | 24px | 24px | Gap between description and button |
| --spacing-btn-padding-x | 24px | 20px | 12px | Button horizontal padding |
| --spacing-btn-padding-y | 16px | 14px | 12px | Button vertical padding |

### Border & Radius

| Token Name | Desktop | Tablet | Mobile | Usage |
|------------|---------|--------|--------|-------|
| --radius-btn | 8px | 6px | 4px | Login button border radius |
| --radius-lang | 4px | 4px | 4px | Language selector border radius |
| --border-footer | 1px solid #2E3940 | 1px solid #2E3940 | none | Footer top border |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| --shadow-btn-hover | `0 2px 8px rgba(255, 234, 158, 0.3)` | Login button hover glow |
| --shadow-btn-focus | `0 0 0 2px #FFEA9E` | Login button focus ring (outline-style) |

---

## Z-Index Layering

| Layer | z-index | Element |
|-------|---------|---------|
| 0 | 0 | Background image |
| 1 | 1 | Left gradient overlay |
| 2 | 2 | Bottom gradient overlay |
| 3 | 3 | B_Bìa (hero content) |
| 4 | 10 | A_Header (fixed) |
| 5 | 20 | Language dropdown (when open) |
| 6 | 30 | Error toast (when visible) |

---

## Layout Specifications

### Container (Desktop — 1440x1024)

| Property | Value | Notes |
|----------|-------|-------|
| width | 100vw | Full viewport width |
| max-width | 1440px | Design reference width |
| height | 100vh | Full viewport height |
| background | #00101A | Dark base |
| overflow | hidden | No scroll on desktop |
| position | relative | For absolute children |

### Container (Tablet — 768-1023px)

| Property | Value | Notes |
|----------|-------|-------|
| width | 100vw | Full viewport width |
| height | 100vh | Full viewport height |
| background | #00101A | Dark base |
| overflow | hidden | No scroll |

### Container (Mobile — <768px)

| Property | Value | Notes |
|----------|-------|-------|
| width | 100vw | Full viewport width |
| min-height | 100vh | Minimum full viewport |
| background | #00101A | Dark base |
| overflow-y | auto | Allow scroll if content exceeds viewport |

### Background Image Positioning

| Property | Desktop | Mobile |
|----------|---------|--------|
| size | 159.76% 133.37% | 409.12% 111.86% |
| position | -440px -218px | -794px -96px |
| object-fit | cover (via custom positioning) | cover (via custom positioning) |

> **Note**: These are exact Figma values. For implementation, use `background-size: cover; background-position: center;` as a close approximation, or use the exact values above for pixel-perfect accuracy.

### Layout Structure (ASCII) — Desktop

```
┌──────────────────────────────────────────────────────────────────────────┐
│  Screen (100vw x 100vh, bg: #00101A, overflow: hidden)                   │
│                                                                          │
│  ┌───── Background Layer (absolute, inset:0, z:0) ──────────────────┐   │
│  │  Key Visual Image (cover, full bleed)                             │   │
│  │  + Left Gradient Overlay (z:1)                                    │   │
│  │  + Bottom Gradient Overlay (z:2)                                  │   │
│  └───────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  ┌───── A_Header (fixed, top:0, w:100%, h:80px, z:10) ──────────────┐  │
│  │  bg: rgba(11,15,18,0.8), px: 144, flex, center, space-between    │  │
│  │  ┌──────────┐                                        ┌──────────┐ │  │
│  │  │ A.1_Logo │                                        │ A.2_Lang │ │  │
│  │  │ 52x48    │                                        │ 108x56   │ │  │
│  │  └──────────┘                                        └──────────┘ │  │
│  └───────────────────────────────────────────────────────────────────┘  │
│                                                                          │
│  ┌───── B_Bìa (w:100%, z:3, px:144, py:96, flex col) ───────────────┐  │
│  │                                                                    │  │
│  │  ┌─ B.1_Key Visual ──────────────────┐                            │  │
│  │  │ ROOT FURTHER Logo (451 x 200)     │                            │  │
│  │  └───────────────────────────────────┘                            │  │
│  │                    gap: 80px                                       │  │
│  │  ┌─ Content Block (496 x 164, pl:16) ┐                            │  │
│  │  │ B.2_content (480 x 80)            │                            │  │
│  │  │ "Bắt đầu hành trình..."           │                            │  │
│  │  │           gap: 24px               │                            │  │
│  │  │ B.3_Login Button (305 x 60)       │                            │  │
│  │  │ "LOGIN With Google  [G]"          │                            │  │
│  │  └───────────────────────────────────┘                            │  │
│  └───────────────────────────────────────────────────────────────────┘  │
│                                                                          │
│  ┌───── D_Footer (absolute bottom, w:100%, px:90, py:40) ───────────┐  │
│  │  border-top: 1px solid #2E3940, flex, center                      │  │
│  │         "Bản quyền thuộc về Sun* © 2025"                          │  │
│  └───────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────┘
```

### Layout Structure (ASCII) — Mobile

```
┌─────────────────────────────────────┐
│  Screen (100vw x 100vh, bg: #00101A)│
│                                      │
│  ┌── BG Image (absolute, cover) ──┐ │
│  └────────────────────────────────┘ │
│                                      │
│  ┌── Header (375x104, z:10) ──────┐ │
│  │ gradient bg, opacity:0.9        │ │
│  │ ┌──────┐          ┌────────┐   │ │
│  │ │ Logo │          │ VN ▼   │   │ │
│  │ │48x44 │          │ 90x32  │   │ │
│  │ └──────┘          └────────┘   │ │
│  └────────────────────────────────┘ │
│                                      │
│  ┌── ROOT FURTHER (247x109) ──────┐ │
│  │  x:20, y:252                    │ │
│  └────────────────────────────────┘ │
│                                      │
│  ┌── Content (335x40) y:393 ──────┐ │
│  │  "Bắt đầu hành trình..."       │ │
│  └────────────────────────────────┘ │
│                                      │
│  ┌── Button (246x40) y:626 ───────┐ │
│  │  "LOGIN With Google  [G]"      │ │
│  │  centered horizontally          │ │
│  └────────────────────────────────┘ │
│                                      │
│  ┌── Footer (375x48) y:764 ───────┐ │
│  │  "Bản quyền thuộc về..."       │ │
│  └────────────────────────────────┘ │
└─────────────────────────────────────┘
```

---

## Component Style Details

### A_Header — Header Bar

| Property | Desktop | Tablet | Mobile | CSS |
|----------|---------|--------|--------|-----|
| **Node ID** | 662:14391 | - | 6885:8972 | - |
| width | 1440px | 100% | 375px | `width: 100%` |
| height | 80px | 80px | 104px (incl. 44px status bar) | `h-20` |
| padding | 12px 144px | 12px 60px | 0 20px | `px-[144px] py-3` |
| background | rgba(11,15,18,0.8) | rgba(11,15,18,0.8) | gradient (see Gradients) | `bg-[#0B0F12]/80` |
| display | flex | flex | flex | `flex` |
| align-items | center | center | center | `items-center` |
| justify-content | space-between | space-between | space-between | `justify-between` |
| position | fixed, top:0 | fixed, top:0 | fixed, top:0 | `fixed top-0` |
| z-index | 10 | 10 | 10 | `z-10` |

---

### A.1_Logo — Sun Annual Awards Logo

| Property | Desktop | Tablet | Mobile | CSS |
|----------|---------|--------|--------|-----|
| **Node ID** | I662:14391;186:2166 | - | 6885:8977 | - |
| width | 52px | 52px | 48px | `w-[52px] md:w-[48px]` |
| height | 48px | 48px | 44px | `h-[48px] md:h-[44px]` |
| content | Image (SAA logo) | same | same | `next/image` |
| alt text | "Sun Annual Awards 2025" | same | same | - |

---

### A.2_Language — Language Selector

| Property | Desktop | Tablet | Mobile | CSS |
|----------|---------|--------|--------|-----|
| **Node ID** | I662:14391;186:1601 | - | 6885:8976 | - |
| width | 108px | 108px | 90px | - |
| height | 56px | 56px | 32px | - |
| padding | 16px | 16px | 4px 0 4px 8px | - |
| border-radius | 4px | 4px | 4px | `rounded` |
| display | flex, row | flex, row | flex, row | `flex flex-row` |
| gap | 2px (between text+icon) | 2px | 8px | - |
| cursor | pointer | pointer | pointer | `cursor-pointer` |

**Children:**
- Flag icon (24x24): VN flag image, `alt="Cờ Việt Nam"`
- Text "VN": Montserrat 700/16px (desktop), 500/14px (mobile), white
- Chevron down icon (24x24): `aria-hidden="true"`

**States:**
| State | Property | Value |
|-------|----------|-------|
| Default | background | transparent |
| Hover | background | rgba(255,255,255,0.1) |
| Focus-visible | outline | 2px solid #FFFFFF, outline-offset: 2px |
| Open (dropdown visible) | background | rgba(255,255,255,0.15), chevron rotated 180deg |

---

### B.1_Key Visual — ROOT FURTHER Logo

| Property | Desktop | Tablet | Mobile |
|----------|---------|--------|--------|
| **Node ID** | 2939:9548 | - | 6885:8967 |
| width | 451px | 350px | 247px |
| height | 200px | 155px | 109px |
| content | Image (ROOT FURTHER branding) | same | same |
| aspect-ratio | 451/200 (≈2.255) | maintained | maintained |
| alt text | "ROOT FURTHER - Sun Annual Awards 2025" | same | same |
| loading | `priority` (above fold) | same | same |

---

### B.2_Content — Description Text

| Property | Desktop | Tablet | Mobile |
|----------|---------|--------|--------|
| **Node ID** | 662:14753 | - | 6885:8968 |
| width | 480px | 400px | 335px |
| font-family | Montserrat | Montserrat | Montserrat |
| font-size | 20px | 16px | 14px |
| font-weight | 700 | 500 | 300 |
| line-height | 40px | 28px | 20px |
| letter-spacing | 0.5px | 0.35px | 0.25px |
| color | #FFFFFF | #FFFFFF | #FFFFFF |
| text-align | left | left | left |
| content | "Bắt đầu hành trình của bạn cùng SAA 2025.\nĐăng nhập để khám phá!" | same | same |

---

### B.3_Login — Login With Google Button

| Property | Desktop | Tablet | Mobile |
|----------|---------|--------|--------|
| **Node ID** | 662:14426 | - | 6885:8969 |
| width | 305px | 280px | 246px |
| height | 60px | 52px | 44px (min touch target) |
| padding | 16px 24px | 14px 20px | 12px |
| background | #FFEA9E | #FFEA9E | #FFEA9E |
| border | none | none | none |
| border-radius | 8px | 6px | 4px |
| display | flex, row | flex, row | flex, row |
| gap | 8px | 8px | 8px |
| align-items | center | center | center |
| justify-content | flex-start | center | center |
| cursor | pointer | pointer | pointer |
| min-height | 60px | 52px | 44px (accessibility) |

> **Mobile touch target note**: Figma shows 40px height, but per constitution (44px min touch target), implementation MUST use `min-height: 44px`.

**Button Text:**
| Property | Desktop | Tablet | Mobile |
|----------|---------|--------|--------|
| content | "LOGIN With Google " | same | same |
| font-family | Montserrat | Montserrat | Montserrat |
| font-size | 22px | 18px | 14px |
| font-weight | 700 | 600 | 500 |
| line-height | 28px | 24px | 20px |
| color | #00101A | #00101A | #00101A |
| text-align | center | center | center |

**Google Icon:** 24x24px, positioned after text, `aria-hidden="true"`

**States:**
| State | Property | Value | CSS |
|-------|----------|-------|-----|
| Default | background | #FFEA9E | `bg-[#FFEA9E]` |
| Hover | background | #FFE07A | `hover:bg-[#FFE07A]` |
| Hover | box-shadow | 0 2px 8px rgba(255,234,158,0.3) | `hover:shadow-[0_2px_8px_rgba(255,234,158,0.3)]` |
| Active | background | #FFD54F | `active:bg-[#FFD54F]` |
| Active | transform | scale(0.98) | `active:scale-[0.98]` |
| Focus-visible | outline | 2px solid #FFEA9E, offset 2px | `focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2` |
| Disabled/Loading | background | #FFEA9E | same bg |
| Disabled/Loading | opacity | 0.7 | `opacity-70` |
| Disabled/Loading | cursor | not-allowed | `cursor-not-allowed` |
| Disabled/Loading | content | Spinner replaces Google icon, text: "Đang xử lý..." | programmatic |

---

### D_Footer — Footer Bar

| Property | Desktop | Tablet | Mobile |
|----------|---------|--------|--------|
| **Node ID** | 662:14447 | - | 6885:8970 |
| width | 100% | 100% | 100% |
| padding | 40px 90px | 30px 90px | 16px 90px |
| border-top | 1px solid #2E3940 | 1px solid #2E3940 | none |
| display | flex | flex | flex |
| align-items | center | center | center |
| justify-content | center | center | center |
| position | absolute, bottom:0 | absolute, bottom:0 | relative |

**Copyright Text:**
| Property | Desktop | Tablet | Mobile |
|----------|---------|--------|--------|
| content | "Bản quyền thuộc về Sun* © 2025" | same | same |
| font-family | Montserrat Alternates | Montserrat Alternates | Montserrat |
| font-size | 16px | 14px | 12px |
| font-weight | 700 | 600 | 400 |
| line-height | 24px | 20px | 16px |
| color | #FFFFFF | #FFFFFF | #FFFFFF |
| text-align | center | center | center |

---

## Component Hierarchy with Styles

```
Screen (bg: #00101A, 100vw x 100vh, overflow:hidden desktop / auto mobile)
├── Background Layer (absolute, inset:0, z:0)
│   ├── Key Visual Image (cover, full bleed)
│   ├── Left Gradient Overlay (z:1, desktop only)
│   │   └── linear-gradient(90deg, #00101A 0%, #00101A 25.41%, transparent 100%)
│   └── Bottom Gradient Overlay (z:2)
│       └── linear-gradient(0deg, #00101A 22.48%, transparent 51.74%)
│
├── A_Header (fixed, top:0, w:100%, h:80px, z:10)
│   │  bg:rgba(11,15,18,0.8) desktop / gradient mobile
│   │  px:144 desktop / px:60 tablet / px:20 mobile
│   ├── A.1_Logo (52x48 desktop / 48x44 mobile, next/image)
│   │   alt="Sun Annual Awards 2025"
│   └── A.2_Language (108x56 desktop / 90x32 mobile)
│       ├── Flag Icon (24x24, VN flag, alt="Cờ Việt Nam")
│       ├── "VN" (Montserrat 700/16 desktop, 500/14 mobile, white)
│       └── Chevron Down (24x24, aria-hidden)
│
├── B_Bìa (relative, z:3, flex col)
│   │  px:144 desktop / px:60 tablet / px:20 mobile
│   │  py:96 desktop / py:60 tablet
│   ├── B.1_Key Visual (next/image, priority)
│   │   └── ROOT FURTHER Logo (451x200 desktop / 350x155 tablet / 247x109 mobile)
│   │       alt="ROOT FURTHER - Sun Annual Awards 2025"
│   │
│   │   gap: 80px desktop / 60px tablet / 32px mobile
│   │
│   ├── Content Block (pl:16 desktop)
│   │   ├── B.2_Content (Montserrat 700/20 desktop, 300/14 mobile, white)
│   │   │   "Bắt đầu hành trình của bạn cùng SAA 2025."
│   │   │   "Đăng nhập để khám phá!"
│   │   │
│   │   │   gap: 24px
│   │   │
│   │   └── B.3_Login Button (305x60 desktop / 280x52 tablet / 246x44 mobile)
│   │       ├── "LOGIN With Google" (Montserrat 700/22 desktop, 500/14 mobile, #00101A)
│   │       └── Google Icon (24x24, aria-hidden)
│   │
│   └── [Error Toast - conditional, z:30]
│       └── Positioned top of hero, below header
│
└── D_Footer (absolute bottom desktop / relative mobile, w:100%)
    │  px:90, py:40 desktop / py:16 mobile
    │  border-top: 1px solid #2E3940 (desktop+tablet only)
    └── "Bản quyền thuộc về Sun* © 2025" (centered, white)
        Montserrat Alternates 700/16 desktop / Montserrat 400/12 mobile
```

---

## Responsive Specifications

### Breakpoints

| Name | Min Width | Max Width | Tailwind Prefix |
|------|-----------|-----------|-----------------|
| Mobile | 0 | 767px | (default) |
| Tablet | 768px | 1023px | `md:` |
| Desktop | 1024px | ∞ | `lg:` |

### Responsive Changes

#### Mobile (< 768px)

| Component | Changes |
|-----------|---------|
| Container | min-height: 100vh, overflow-y: auto |
| Header | gradient bg (not solid), px: 20px, includes status bar space |
| Logo | 48x44px |
| Language | 90x32px, text: 14px/500 |
| ROOT FURTHER | 247x109px, x: 20px |
| Description | font: 14px/300, line-height: 20px, width: 335px |
| Login Button | 246x44px (min-height for touch), border-radius: 4px, centered, font: 14px/500 |
| Footer | py: 16px, no border-top, font: Montserrat 12px/400 |
| Left Gradient | Hidden (not needed — content overlays bg directly) |

#### Tablet (768px - 1023px)

| Component | Changes |
|-----------|---------|
| Container | 100vh, overflow: hidden |
| Header | px: 60px, bg: rgba(11,15,18,0.8) |
| Logo | 52x48px |
| ROOT FURTHER | 350x155px (scaled proportionally) |
| Description | font: 16px/500, line-height: 28px, width: 400px |
| Login Button | 280x52px, border-radius: 6px, font: 18px/600, centered |
| Content gap | 60px (between key visual and content block) |
| Footer | py: 30px, border-top visible, font: Montserrat Alternates 14px/600 |

#### Desktop (≥ 1024px)

| Component | Changes |
|-----------|---------|
| Container | max-width: 1440px (centered if wider), 100vh, overflow: hidden |
| Header | px: 144px, bg: rgba(11,15,18,0.8) |
| Logo | 52x48px |
| ROOT FURTHER | 451x200px |
| Description | font: 20px/700, line-height: 40px, width: 480px |
| Login Button | 305x60px, border-radius: 8px, font: 22px/700, justify: flex-start |
| Content gap | 80px |
| Footer | py: 40px, border-top: 1px solid #2E3940, font: Montserrat Alternates 16px/700 |

---

## Icon Specifications

| Icon Name | Size | Source | Alt / ARIA | Usage |
|-----------|------|--------|------------|-------|
| SAA Logo | 52x48 (desktop) / 48x44 (mobile) | MM_MEDIA_Logo | alt="Sun Annual Awards 2025" | Header top-left |
| VN Flag | 24x24 | MM_MEDIA_VN | alt="Cờ Việt Nam" | Language selector prefix |
| Chevron Down | 24x24 | MM_MEDIA_Down | aria-hidden="true" | Language selector suffix |
| ROOT FURTHER | 451x200 (desktop) / 247x109 (mobile) | MM_MEDIA_Root Further Logo | alt="ROOT FURTHER - Sun Annual Awards 2025" | Hero branding image |
| Google Icon | 24x24 | MM_MEDIA_Google | aria-hidden="true" | Login button suffix |
| Loading Spinner | 24x24 | Custom SVG animation | aria-hidden="true" | Login button loading state |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Login Button | background-color | 150ms | ease-in-out | Hover |
| Login Button | box-shadow | 150ms | ease-in-out | Hover |
| Login Button | transform (scale 0.98) | 100ms | ease-in-out | Active (press) |
| Login Button | opacity | 200ms | ease-in-out | Loading state transition |
| Language Selector | background-color | 150ms | ease-in-out | Hover |
| Language Chevron | transform (rotate 180deg) | 200ms | ease-out | Dropdown open |
| Language Dropdown | opacity (0→1) | 200ms | ease-out | Open |
| Language Dropdown | transform (translateY -8px→0) | 200ms | ease-out | Open |
| Error Toast | opacity + translateY | 300ms | ease-out | Show |
| Error Toast | opacity | 300ms | ease-in | Auto-dismiss (after 5s) |

---

## Implementation Mapping

| Design Element | Figma Node (Desktop) | Figma Node (Mobile) | Tailwind Classes (Desktop) | React Component |
|----------------|---------------------|---------------------|---------------------------|-----------------|
| Header | 662:14391 | 6885:8972 | `fixed top-0 w-full h-20 bg-[#0B0F12]/80 backdrop-blur-sm flex items-center justify-between px-[144px] z-10` | `<Header />` |
| Logo | I662:14391;186:2166 | 6885:8977 | `w-[52px] h-[48px]` | `<Image />` with `priority` |
| Language Selector | I662:14391;186:1601 | 6885:8976 | `flex items-center gap-0.5 rounded px-4 py-4 cursor-pointer hover:bg-white/10 transition-colors` | `<LanguageSelector />` (Client) |
| Background Image | 662:14388 | 6885:8964 | `absolute inset-0 z-0` | `<Image fill />` with `priority` |
| Left Gradient | 662:14392 | - | `absolute inset-0 z-[1] bg-gradient-to-r from-[#00101A] from-25% to-transparent hidden md:block` | `<div />` (desktop only) |
| Bottom Gradient | 662:14390 | - | `absolute inset-0 z-[2] bg-gradient-to-t from-[#00101A] from-22% to-transparent` | `<div />` |
| Hero Section | 662:14393 | - | `relative z-[3] flex flex-col px-[144px] py-24` | `<section />` |
| ROOT FURTHER | 2939:9548 | 6885:8967 | `w-[247px] h-[109px] md:w-[350px] md:h-[155px] lg:w-[451px] lg:h-[200px]` | `<Image />` with `priority` |
| Description | 662:14753 | 6885:8968 | `font-montserrat text-sm font-light md:text-base md:font-medium lg:text-xl lg:font-bold text-white` | `<p />` |
| Login Button | 662:14426 | 6885:8969 | `bg-[#FFEA9E] hover:bg-[#FFE07A] active:bg-[#FFD54F] active:scale-[0.98] rounded lg:rounded-lg px-3 py-3 lg:px-6 lg:py-4 flex items-center gap-2 transition-all` | `<LoginButton />` (Client) |
| Footer | 662:14447 | 6885:8970 | `w-full px-[90px] py-4 lg:py-10 lg:border-t lg:border-[#2E3940] flex justify-center` | `<Footer />` |
| Copyright | I662:14447;342:1413 | 6885:8971 | `font-montserrat text-xs lg:font-montserrat-alternates lg:text-base lg:font-bold text-white` | `<span />` |
| Error Toast | (not in design) | - | `fixed top-24 left-1/2 -translate-x-1/2 z-30 bg-red-500/90 text-white px-6 py-3 rounded-lg` | `<ErrorToast />` (Client) |

---

## Notes

- All colors MUST use CSS variables defined in `globals.css` for theming support
- **Font**: Montserrat (primary) + Montserrat Alternates (footer desktop only). Load via `next/font/google`. This differs from default Geist — requires constitution update.
- Background key visual image: use `next/image` with `fill` prop, `priority`, and explicit `sizes` attribute for responsive optimization
- ROOT FURTHER logo is an image, not text — load via `next/image` with `priority`
- Google icon MUST be an inline SVG Icon Component (not `<img>`) per design-style template guidelines
- The page is full-viewport with no scroll on desktop/tablet. Mobile allows scroll only if viewport height < ~700px.
- WCAG AA: white on #00101A = 19.5:1 ratio (passes AAA). Dark on #FFEA9E = 14.7:1 (passes AAA).
- All media assets MUST be downloaded from MoMorph media files before implementation
- `backdrop-blur-sm` on header adds frosted glass effect consistent with the semi-transparent dark bg
