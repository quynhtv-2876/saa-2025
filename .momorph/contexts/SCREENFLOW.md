# Screen Flow

> SAA 2025 (Sun Annual Awards) - Navigation Map
>
> Figma file: `9ypp4enmFmdK3YAFJLIu6C`

## Navigation Graph

```
Login Page (/login)
  ├─> [B.3] "LOGIN With Google" button → Google OAuth redirect → /auth/callback → /home (Homepage SAA)
  └─> [A.2] "VN" language selector → Language Dropdown (overlay, screen_id: hUyaaugye2)

Homepage SAA (/home)
  ├─> [H.1] Logo → `/home` (scroll to top)
  ├─> [H.2] "About SAA 2025" → `/home` or scroll to section (active link, yellow underline)
  ├─> [H.3] "Award Information" → `/awards`
  ├─> [H.4] "Sun* Kudos" → `/kudos`
  ├─> [H.5] Notification bell → Notification panel (overlay)
  ├─> [H.6] Language selector (VN/EN) → Language Dropdown (overlay)
  ├─> [H.7] User avatar → Profile Dropdown (overlay, screen_id: z4sCl3_Qtk)
  ├─> [Hero.1] "ABOUT AWARDS" button → `/awards`
  ├─> [Hero.2] "ABOUT KUDOS" button → `/kudos`
  ├─> [Awards.1–6] Award card "Chi tiết" links → `/awards#slug` (Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP)
  ├─> [Kudos.1] "Chi tiết" button → `/kudos`
  ├─> [Widget] Floating widget button → Quick action menu (overlay)
  └─> [Footer] Footer links → `/home`, `/awards`, `/kudos`, Tiêu chuẩn chung

Hệ thống giải (/awards)
  ├─> [H.1] Logo → `/home` (scroll to top)
  ├─> [H.2] "About SAA 2025" nav link → `/home`
  ├─> [H.3] "Award Information" nav link → `/awards` (active)
  ├─> [H.4] "Sun* Kudos" nav link → `/kudos`
  ├─> [H.5] Notification bell → Notification panel (overlay)
  ├─> [H.6] Language selector (VN/EN) → Language Dropdown (overlay)
  ├─> [H.7] User avatar → Profile Dropdown (overlay)
  ├─> [C.1] "Top Talent" sidebar link → scroll to D.1 section
  ├─> [C.2] "Top Project" sidebar link → scroll to D.2 section
  ├─> [C.3] "Top Project Leader" sidebar link → scroll to D.3 section
  ├─> [C.4] "Best Manager" sidebar link → scroll to D.4 section
  ├─> [C.5] "Signature 2025 - Creator" sidebar link → scroll to D.5 section
  ├─> [C.6] "MVP" sidebar link → scroll to D.6 section
  ├─> [D1] Sun*Kudos "Chi tiết" button → `/kudos`
  └─> [Footer] Footer links → `/home`, `/awards`, `/kudos`, Tiêu chuẩn chung

Sun* Kudos - Live Board (/kudos)
  ├─> [H.1] Logo → `/home`
  ├─> [H.2] "About SAA 2025" nav link → `/home`
  ├─> [H.3] "Award Information" nav link → `/awards`
  ├─> [H.4] "Sun* Kudos" nav link → `/kudos` (active)
  ├─> [K.1] Input bar "Hôm nay, bạn muốn gửi lời cảm ơn..." → Write Kudo dialog (overlay)
  ├─> [K.2] Search bar "Tìm kiếm profile Sunner" → Search Sunner profiles
  ├─> [K.3] Highlight card "Xem chi tiết" → Kudo detail
  ├─> [K.4] Highlight card "Copy Link" → Copies link to clipboard
  ├─> [K.5] "Mở quà" button → Secret Box dialog (overlay)
  ├─> [K.6] Spotlight Board user click → User profile
  ├─> [K.7] Kudo post avatar click → User profile
  ├─> [K.8] Kudo post heart → Like/unlike kudo
  ├─> [K.9] Kudo post "Copy Link" → Copies link to clipboard
  ├─> [K.10] Hashtag dropdown filter → Filters kudos by hashtag
  ├─> [K.11] Phòng ban dropdown filter → Filters kudos by department
  └─> [Footer] Footer links → `/home`, `/awards`, `/kudos`, Tiêu chuẩn chung

Viết Kudo Dialog (overlay on /kudos)
  ├─> [WK.2] Người nhận (Recipient) → Search dropdown select
  ├─> [WK.3] Danh hiệu (Title) → Text input
  ├─> [WK.4] Rich text toolbar → Bold, Italic, Strikethrough, List, Link, Quote
  ├─> [WK.5] Kudo message textarea → @mention support
  ├─> [WK.6] Hashtag field → Chip-based, max 5
  ├─> [WK.7] Image upload → Optional, max 5 images
  ├─> [WK.8] Anonymous checkbox → Toggle anonymous sending
  ├─> [WK.9] "Hủy" button → Close dialog → Kudos Live Board
  └─> [WK.10] "Gửi" button → Submit form → Close dialog → New kudo in feed
```

## Screens

### 1. Login Page

| Property | Value |
|----------|-------|
| Route | `/login` (redirects from `/` if unauthenticated) |
| MoMorph IDs | Desktop: `GzbNeVGJHz` / Mobile: `8HGlvYGJWq` |
| Role | Entry point of the application |
| Auth Required | No (redirects to `/home` if already authenticated) |

#### Elements

| Ref | Element | Type | Interaction |
|-----|---------|------|-------------|
| A.1 | Header Logo (SAA 2025) | Static | Non-interactive |
| A.2 | Language Selector (VN) | Clickable | Opens Language Dropdown overlay (screen_id: `hUyaaugye2`) |
| B.3 | "LOGIN With Google" | Button | Initiates Google OAuth redirect; on success → `/home` |
| D | Footer (copyright) | Static | Non-interactive |

#### Navigation Edges

| From | Trigger | Target | Notes |
|------|---------|--------|-------|
| A.2 | Click | Language Dropdown (overlay) | Overlay on current page, closes on outside click or Escape |
| B.3 | Click | Google OAuth → `/auth/callback` → `/home` | Redirect-based flow, not popup |
| (middleware) | Already authenticated | Redirect to `/home` | Server-side, no flash of login page |
| (URL params) | `?error=*` | Show error toast on login page | Transient error display |

---

### 2. Homepage SAA

| Property | Value |
|----------|-------|
| Route | `/home` (the page after login) |
| MoMorph IDs | Desktop: `i87tDx10uM` / Mobile (iOS): `OuH1BUTYT0` |
| Role | Main landing page for authenticated users |
| Auth Required | Yes (redirects to `/login` if not authenticated) |

#### Elements

| Ref | Element | Type | Interaction |
|-----|---------|------|-------------|
| H.1 | Header Logo (SAA 2025) | Clickable | Navigates to `/home` (scroll to top) |
| H.2 | "About SAA 2025" nav link | Clickable | Navigates to `/home` or scrolls to section; active state with yellow underline |
| H.3 | "Award Information" nav link | Clickable | Navigates to `/awards` |
| H.4 | "Sun* Kudos" nav link | Clickable | Navigates to `/kudos` |
| H.5 | Notification bell icon | Clickable | Opens notification panel (overlay) |
| H.6 | Language selector (VN/EN) | Clickable | Opens language dropdown (overlay) |
| H.7 | User avatar | Clickable | Opens Profile Dropdown overlay (screen_id: `z4sCl3_Qtk`) |
| Hero.1 | "ABOUT AWARDS" button | Button | Navigates to `/awards` |
| Hero.2 | "ABOUT KUDOS" button | Button | Navigates to `/kudos` |
| Awards.1 | Top Talent "Chi tiết" | Link | Navigates to `/awards#top-talent` |
| Awards.2 | Top Project "Chi tiết" | Link | Navigates to `/awards#top-project` |
| Awards.3 | Top Project Leader "Chi tiết" | Link | Navigates to `/awards#top-project-leader` |
| Awards.4 | Best Manager "Chi tiết" | Link | Navigates to `/awards#best-manager` |
| Awards.5 | Signature 2025 - Creator "Chi tiết" | Link | Navigates to `/awards#signature-2025-creator` |
| Awards.6 | MVP "Chi tiết" | Link | Navigates to `/awards#mvp` |
| Kudos.1 | Sun*Kudos "Chi tiết" button | Button | Navigates to `/kudos` |
| Widget | Floating widget button | Button | Opens quick action menu (overlay) |
| Footer | Footer links | Clickable | Same as header: About SAA, Award Information, Sun*Kudos, Tiêu chuẩn chung |

#### Navigation Edges

| From | Trigger | Target | Notes |
|------|---------|--------|-------|
| H.1 | Click | `/home` (scroll to top) | Same page, smooth scroll |
| H.2 | Click | `/home` section | Active on this page; scrolls to About SAA section |
| H.3 | Click | `/awards` | Full page navigation |
| H.4 | Click | `/kudos` | Full page navigation |
| H.5 | Click | Notification panel (overlay) | Overlay on current page |
| H.6 | Click | Language Dropdown (overlay) | Overlay on current page |
| H.7 | Click | Profile Dropdown (overlay) | screen_id: `z4sCl3_Qtk`; overlay on current page |
| Hero.1 | Click | `/awards` | Full page navigation |
| Hero.2 | Click | `/kudos` | Full page navigation |
| Awards.1–6 | Click | `/awards#slug` | Navigates to awards page with hash to auto-scroll to specific award |
| Kudos.1 | Click | `/kudos` | Full page navigation |
| Widget | Click | Quick action menu (overlay) | Floating button, overlay on current page |
| Footer | Click | `/home`, `/awards`, `/kudos`, Tiêu chuẩn chung | Same targets as header navigation |
| (middleware) | Not authenticated | Redirect to `/login` | Server-side auth guard |

---

### 3. Hệ thống giải (Awards Information)

| Property | Value |
|----------|-------|
| Route | `/awards` (the Awards Information page) |
| MoMorph IDs | Desktop: `zFYDgyj_pD` |
| Role | Displays all award categories and their details for SAA 2025 |
| Auth Required | Yes (redirects to `/login` if not authenticated) |

#### Elements

| Ref | Element | Type | Interaction |
|-----|---------|------|-------------|
| ROOT FURTHER | Keyvisual banner | Static | Non-interactive |
| — | Section title "Hệ thống giải thưởng SAA 2025" | Static | Non-interactive |
| C | Left sidebar navigation menu | Clickable | Contains 6 award category links |
| C.1 | "Top Talent" sidebar link | Clickable | Smooth scroll to D.1 section |
| C.2 | "Top Project" sidebar link | Clickable | Smooth scroll to D.2 section |
| C.3 | "Top Project Leader" sidebar link | Clickable | Smooth scroll to D.3 section |
| C.4 | "Best Manager" sidebar link | Clickable | Smooth scroll to D.4 section |
| C.5 | "Signature 2025 - Creator" sidebar link | Clickable | Smooth scroll to D.5 section |
| C.6 | "MVP" sidebar link | Clickable | Smooth scroll to D.6 section |
| D.1 | Top Talent award detail card | Static | Displays image, title, description, quantity, prize |
| D.2 | Top Project award detail card | Static | Displays image, title, description, quantity, prize |
| D.3 | Top Project Leader award detail card | Static | Displays image, title, description, quantity, prize |
| D.4 | Best Manager award detail card | Static | Displays image, title, description, quantity, prize |
| D.5 | Signature 2025 - Creator award detail card | Static | Displays image, title, description, quantity, prize |
| D.6 | MVP award detail card | Static | Displays image, title, description, quantity, prize |
| D1 | Sun*Kudos section with "Chi tiết" button | Button | Navigates to `/kudos` |
| H.1–H.7 | Header (same as Homepage) | Clickable | Nav links, bell, language, avatar |
| Footer | Footer (same as Homepage) | Clickable | Nav links, copyright |

#### Navigation Edges

| From | Trigger | Target | Notes |
|------|---------|--------|-------|
| Homepage Hero.1 | Click "ABOUT AWARDS" | `/awards` | Full page navigation from Homepage |
| Homepage Awards.1–6 | Click "Chi tiết" on award card | `/awards#{slug}` | Navigates with hash anchor to specific award section |
| C.1 | Click | Scroll to D.1 (Top Talent) | Smooth scroll, same page |
| C.2 | Click | Scroll to D.2 (Top Project) | Smooth scroll, same page |
| C.3 | Click | Scroll to D.3 (Top Project Leader) | Smooth scroll, same page |
| C.4 | Click | Scroll to D.4 (Best Manager) | Smooth scroll, same page |
| C.5 | Click | Scroll to D.5 (Signature 2025 - Creator) | Smooth scroll, same page |
| C.6 | Click | Scroll to D.6 (MVP) | Smooth scroll, same page |
| D1 | Click "Chi tiết" | `/kudos` | Full page navigation |
| H.2 | Click "About SAA 2025" | `/home` | Full page navigation |
| H.3 | Click "Award Information" | `/awards` | Active link on this page |
| H.4 | Click "Sun* Kudos" | `/kudos` | Full page navigation |
| (URL) | Hash anchor `/awards#top-talent` | Scroll to D.1 | Auto-scroll on page load |
| Footer | Click | `/home`, `/awards`, `/kudos`, Tiêu chuẩn chung | Same targets as header navigation |
| (middleware) | Not authenticated | Redirect to `/login` | Server-side auth guard |

---

### 4. Sun* Kudos - Live Board

| Property | Value |
| ---------- | ----- |
| Route | `/kudos` |
| MoMorph IDs | Screen: `MaZUn5xHXZ` |
| Role | Live board for sending and viewing Kudos (recognition and appreciation) |
| Auth Required | Yes (redirects to `/login` if not authenticated) |

#### Sections

| # | Section | Description |
| --- | ------- | ----------- |
| 1 | Hero banner | "Hệ thống ghi nhận và cảm ơn" heading with KUDOS logo |
| 2 | Input bar | "Hôm nay, bạn muốn gửi lời cảm ơn..." placeholder; opens Write Kudo dialog on click |
| 3 | Search bar | "Tìm kiếm profile Sunner" placeholder; triggers Sunner profile search |
| 4 | Highlight Kudos carousel | 5 Kudo cards, paginated with left/right arrows |
| 5 | Spotlight Board | Word cloud/diagram of Kudo recipients with total count ("388 KUDOS") |
| 6 | All Kudos feed | List of kudo posts (scrollable feed) |
| 7 | Right sidebar | Stats: Kudos received/sent, hearts, Secret Box opened/unopened; "Mở quà" button; "10 SUNNER NHẬN QUÀ MỚI NHẤT" list |
| 8 | Filter controls | Hashtag dropdown, Phòng ban (department) dropdown |
| 9 | Header | Sun* Kudos nav link is active |
| 10 | Footer | Standard footer |

#### Elements

| Ref | Element | Type | Interaction |
| ----- | ------- | ---- | ----------- |
| H.1–H.7 | Header (same as Homepage) | Clickable | Nav links, bell, language, avatar; "Sun* Kudos" is active |
| K.1 | Input bar "Hôm nay, bạn muốn gửi lời cảm ơn..." | Clickable | Opens Write Kudo dialog (overlay) |
| K.2 | Search bar "Tìm kiếm profile Sunner" | Input | Searches Sunner profiles |
| K.3 | Highlight card "Xem chi tiết" | Link | Opens Kudo detail view |
| K.4 | Highlight card "Copy Link" | Button | Copies Kudo link to clipboard |
| K.5 | "Mở quà" button (right sidebar) | Button | Opens Secret Box dialog (overlay) |
| K.6 | Spotlight Board user | Clickable | Opens user profile |
| K.7 | Kudo post avatar | Clickable | Opens user profile |
| K.8 | Kudo post heart icon | Button | Like/unlike the kudo post |
| K.9 | Kudo post "Copy Link" | Button | Copies Kudo link to clipboard |
| K.10 | Hashtag dropdown | Select | Filters kudos feed by hashtag |
| K.11 | Phòng ban dropdown | Select | Filters kudos feed by department |
| K.12 | Highlight carousel arrows | Button | Paginate through highlight Kudo cards |
| Footer | Footer links | Clickable | Same as header: About SAA, Award Information, Sun*Kudos, Tiêu chuẩn chung |

#### Navigation Edges

| From | Trigger | Target | Notes |
| ------ | ------- | ------ | ----- |
| Homepage Hero.2 | Click "ABOUT KUDOS" | `/kudos` | Full page navigation from Homepage |
| Homepage Kudos.1 | Click "Chi tiết" | `/kudos` | Full page navigation from Homepage |
| Awards D1 | Click "Chi tiết" | `/kudos` | Full page navigation from Awards |
| K.1 | Click input bar | Write Kudo dialog (overlay) | Overlay on current page |
| K.2 | Type + submit | Search results | Searches Sunner profiles |
| K.3 | Click "Xem chi tiết" | Kudo detail | Opens detail view for highlighted Kudo |
| K.4 | Click "Copy Link" | Clipboard | Copies link, no navigation |
| K.5 | Click "Mở quà" | Secret Box dialog (overlay) | Overlay on current page |
| K.6 | Click user in Spotlight Board | User profile | Opens the clicked user's profile |
| K.7 | Click avatar on Kudo post | User profile | Opens the post author's profile |
| K.8 | Click heart | Like/unlike (in-place) | Toggles like state, no navigation |
| K.9 | Click "Copy Link" on Kudo post | Clipboard | Copies link, no navigation |
| H.2 | Click "About SAA" | `/home` | Full page navigation |
| H.3 | Click "Awards" | `/awards` | Full page navigation |
| H.4 | Click "Sun*Kudos" | `/kudos` | Active link on this page |
| Footer | Click | `/home`, `/awards`, `/kudos`, Tiêu chuẩn chung | Same targets as header navigation |
| (middleware) | Not authenticated | Redirect to `/login` | Server-side auth guard |

---

### 5. Viết Kudo (Write Kudo Dialog)

| Property | Value |
|----------|-------|
| Route | overlay/modal on `/kudos` (no separate route) |
| MoMorph IDs | Screen: `ihQ26W78P2` |
| Role | Modal dialog for composing and sending a Kudo (recognition/appreciation message) |
| Auth Required | Yes (parent page requires auth) |
| Type | Modal dialog (overlay on Kudos Live Board) |

#### Elements

| Ref | Element | Type | Interaction |
|-----|---------|------|-------------|
| WK.1 | Dialog title "Gửi lời cám ơn và ghi nhận đến đồng đội" | Static | Non-interactive |
| WK.2 | Người nhận (Recipient) | Search dropdown | Required; search and select recipient |
| WK.3 | Danh hiệu (Title/label for recipient) | Text input | Text input for recipient title/label |
| WK.4 | Rich text editor toolbar | Toolbar | Bold, Italic, Strikethrough, List, Link, Quote formatting options |
| WK.5 | Kudo message textarea | Textarea | Required; supports @mention |
| WK.6 | Hashtag field | Chip input | Required; max 5 hashtags, chip-based |
| WK.7 | Image upload | File input | Optional; max 5 images with thumbnails + delete |
| WK.8 | Anonymous checkbox "Gửi lời cám ơn và ghi nhận ẩn danh" | Checkbox | Toggles anonymous sending |
| WK.9 | "Hủy" button | Button | Closes dialog without submitting |
| WK.10 | "Gửi" button | Button | Submits form; disabled if required fields are empty |

#### Navigation Edges

| From | Trigger | Target | Notes |
|------|---------|--------|-------|
| Kudos K.1 | Click input bar | Write Kudo dialog (this overlay) | Opens modal overlay on `/kudos` |
| WK.9 | Click "Hủy" | Close dialog → Kudos Live Board | Returns to `/kudos` page |
| (close) | Click close button / outside overlay | Close dialog → Kudos Live Board | Returns to `/kudos` page |
| WK.10 | Click "Gửi" (success) | Close dialog → Kudos Live Board | New kudo appears in feed after submission |

---

<!-- Add new screens below as they are mapped -->
