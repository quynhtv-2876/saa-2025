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
  └─> (to be mapped)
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

<!-- Add new screens below as they are mapped -->
