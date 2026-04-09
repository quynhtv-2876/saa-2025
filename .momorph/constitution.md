<!--
Sync Impact Report
===================
- Version change: 1.0.0 → 1.1.0
- Modified principles:
  1. Clean Code & Project Structure — no change
  2. Test-First Development (TDD) — no change
  3. Responsive & Cross-Device Compatibility — no change
  4. Secure Coding (OWASP) — no change
  5. Framework Best Practices — UPDATED: font changed from Geist to Montserrat,
     dark theme specified, shared component pattern added
- Added sections:
  - Principle VI. Internationalization (i18n) — NEW
  - Asset Management guidance under Technology Stack
- Removed sections: none
- Templates requiring updates:
  - .momorph/templates/plan-template.md ✅ compatible
  - .momorph/templates/spec-template.md ✅ compatible
  - .momorph/templates/tasks-template.md ✅ compatible
- Follow-up TODOs: none
-->

# Agentic Coding Hands-on Constitution

## Core Principles

### I. Clean Code & Project Structure

All code MUST be clean, readable, and well-organized. Every file MUST have a single, clear responsibility.

- Use **kebab-case** for non-component filenames (e.g., `auth-service.ts`, `user-utils.ts`).
- Use **PascalCase** for React components and class files (e.g., `LoginForm.tsx`, `AuthService.ts`).
- 2-space indentation, ~100 character line width.
- Use single quotes for strings; template literals for interpolation.
- Prefer `const` and immutable patterns; avoid `let` unless mutation is required.
- No barrel (index) re-export files unless limited to types or constants.
- Dependency direction MUST be: pages/routes -> controllers -> services -> repositories/utilities. Circular imports are forbidden.
- Keep modules small. If a file exceeds ~200 lines, consider splitting by responsibility.
- Remove dead code immediately; do not comment it out.

### II. Test-First Development (TDD)

TDD is **NON-NEGOTIABLE**. All new features and bug fixes MUST follow the Red-Green-Refactor cycle.

- **Red**: Write failing tests that define expected behavior BEFORE writing implementation code.
- **Green**: Write the minimum implementation to make tests pass.
- **Refactor**: Clean up code while keeping tests green.
- Every user story MUST have acceptance tests that can run independently.
- Integration tests MUST cover: API endpoints, Supabase database operations, authentication flows.
- Unit tests MUST cover: service layer business logic, utility functions, form validation.
- Tests MUST NOT depend on execution order or shared mutable state.

### III. Responsive & Cross-Device Compatibility

The application MUST render correctly and be fully usable across all screen sizes: mobile (320px+), tablet (768px+), and desktop (1024px+).

- Use TailwindCSS responsive prefixes (`sm:`, `md:`, `lg:`, `xl:`) for layout adaptation.
- Design tokens (colors, spacing, typography) MUST be defined as CSS variables in `src/app/globals.css` and consumed via Tailwind utilities.
- Never hard-code raw color values, spacing, or font sizes in component files. Always use design tokens or Tailwind classes.
- Touch targets MUST be at least 44x44px on mobile.
- Test all UI changes at mobile, tablet, and desktop breakpoints before marking complete.
- The Figma design includes both desktop and `[iOS]` mobile variants for key screens. Implementation MUST reference both variants for responsive accuracy.

### IV. Secure Coding (OWASP)

All code MUST adhere to OWASP Top 10 secure coding practices.

- **Input Validation**: Validate and sanitize ALL user input on both client and server. Use Zod or equivalent schema validation at API boundaries.
- **Authentication**: Use Supabase Auth exclusively. Never implement custom auth token handling. Never store tokens in localStorage; use httpOnly cookies via `@supabase/ssr`.
- **Authorization**: Every API route MUST verify user session before processing. Never trust client-side auth state alone.
- **Data Exposure**: Use DTOs with `@Exclude()` decorators to prevent leaking sensitive fields (passwords, tokens, internal IDs) in API responses.
- **SQL Injection**: Use Supabase client SDK or parameterized queries exclusively. Never concatenate user input into queries.
- **XSS Prevention**: Never use `dangerouslySetInnerHTML`. Sanitize any dynamic content rendered in the DOM.
- **CSRF**: Rely on Supabase's built-in CSRF protections and SameSite cookie attributes.
- **Secrets**: Environment variables MUST NOT be committed. `.env*` files MUST be in `.gitignore`. Only `NEXT_PUBLIC_*` variables are allowed in client-side code.

### V. Framework Best Practices

Follow established patterns for each technology in the stack.

**Next.js 15 (App Router)**:
- Use Server Components by default; add `'use client'` only when hooks or browser APIs are required.
- Use Route Handlers (`app/api/`) for backend endpoints. Keep handlers thin: validate input, call service layer, return response.
- Use `next/navigation` for programmatic navigation (`useRouter`, `redirect`).
- Use `next/image` for optimized image loading with explicit `width`/`height` or `fill` prop and `sizes` attribute.
- Use `next/font/google` for font optimization.

**Typography & Fonts**:
- **Primary font**: Montserrat (used throughout the SAA 2025 Figma design).
- **Secondary font**: Montserrat Alternates (used for footer copyright on desktop).
- Both fonts MUST be loaded via `next/font/google` with `display: 'swap'` and Vietnamese subset.
- Font CSS variables: `--font-montserrat` and `--font-montserrat-alt`, defined in `src/app/layout.tsx`.
- Geist Sans/Mono are retained as system fallback fonts but are NOT the primary display font.

**Theme & Color System**:
- The SAA 2025 design uses a **dark-only theme** — base background is `#00101A`.
- All design tokens MUST be defined as CSS custom properties in `src/app/globals.css`.
- Key color tokens: `--color-bg-dark`, `--color-btn-login`, `--color-text-white`, `--color-text-dark`, `--color-divider`.
- There is NO light mode in the current design. Do not implement `prefers-color-scheme` switching unless a future design adds it.

**Shared Components**:
- Components reused across multiple pages (Header, Footer, LanguageSelector) MUST live in `src/components/layout/`.
- Feature-specific components MUST live in `src/components/{feature}/` (e.g., `src/components/login/`).
- Icon components (inline SVGs) MUST live in `src/components/icons/`.
- Shared components MUST accept `children` props for flexibility across different pages.

**Supabase**:
- Use the pre-configured client utilities in `src/libs/supabase/` (`client.ts` for browser, `server.ts` for server, `middleware.ts` for middleware).
- Use Row Level Security (RLS) policies for data access control at the database level.
- Use Supabase migrations for all schema changes (`supabase/migrations/`).
- OAuth MUST use redirect-based flow (not popup) for Cloudflare Workers edge compatibility.

**TailwindCSS v4**:
- Use Tailwind v4 `@theme inline` syntax for custom design tokens (configured in `globals.css`).
- Prefer utility classes over custom CSS. Extract repeated utility patterns into components, not CSS classes.

**Cloudflare Workers**:
- Ensure all server-side code is edge-compatible (no Node.js-only APIs unless polyfilled by OpenNext).
- Use `getCloudflareContext()` for accessing Cloudflare bindings in development.

### VI. Internationalization (i18n)

The application MUST support multiple display languages. The SAA 2025 Figma design includes a language selector (VN/EN/JA) on every page.

- **Supported locales**: Vietnamese (`vi`), English (`en`), Japanese (`ja`). Vietnamese is the default.
- **Locale storage**: The selected language MUST be persisted in a `locale` cookie (`SameSite: Lax`, `Path: /`, `Max-Age: 365 days`).
- **Translation approach**: Use a simple key-value translation map in `src/i18n/translations.ts`. No full i18n library (next-intl, i18next) is required at this stage.
- **Server-side rendering**: The server MUST read the `locale` cookie to determine the initial language for SSR. Client Components handle language switching without full page reload.
- **All user-facing text** MUST come from the translations map — never hard-code Vietnamese, English, or Japanese strings directly in component files.
- **Language selector** MUST be present in the shared Header component on every page.

## Technology Stack & Constraints

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js (App Router) | 15.x |
| UI Library | React | 19.x |
| Language | TypeScript (strict mode) | 5.x |
| Styling | TailwindCSS | 4.x |
| Backend/BaaS | Supabase (Auth, DB, Realtime) | latest |
| Deployment | Cloudflare Workers (via OpenNext) | - |
| Package Manager | Yarn | 1.22.22 |
| Runtime | Node.js | 24.x |
| Local Dev | Docker (Supabase local) | - |
| Linting | ESLint + eslint-config-next | 9.x |
| Primary Font | Montserrat | via next/font |
| Secondary Font | Montserrat Alternates | via next/font |

**Path Aliases**: Use `@/*` for imports from `src/` (configured in `tsconfig.json`).

**Project Commands**:
- `make up` — Start local Supabase + sync env
- `make dev` — Run Next.js dev server with Turbopack
- `make down` — Stop Supabase containers
- `yarn build` — Production build
- `yarn lint` — Run ESLint

**Asset Management**:
- Media assets from MoMorph Figma designs MUST be downloaded to `public/assets/{feature}/` during the Setup phase of each screen implementation.
- MoMorph download URLs expire after ~10 minutes. Always download assets during implementation, not during planning.
- Use `next/image` with `priority` for above-the-fold assets and explicit `sizes` for responsive optimization.
- Compress large images (backgrounds) to ≤200KB. Prefer JPG for photos, SVG for icons, PNG for logos with transparency.
- Icon assets MUST be converted to inline SVG React components in `src/components/icons/`.

## Development Workflow

1. **Before coding**: Read the feature spec (`spec.md`) and implementation plan (`plan.md`). Verify the constitution compliance checklist passes.
2. **Write tests first**: Define expected behavior with failing tests (Red phase).
3. **Implement**: Write minimum code to pass tests (Green phase).
4. **Refactor**: Clean up while tests stay green.
5. **Verify responsive**: Check mobile, tablet, and desktop breakpoints.
6. **Security review**: Verify no OWASP violations introduced.
7. **Commit**: Small, focused commits. Each commit MUST leave the build in a passing state.

**Code Review Checklist**:
- [ ] Follows file naming and structure conventions
- [ ] Tests written before implementation (TDD)
- [ ] Responsive at all breakpoints
- [ ] No hard-coded secrets or tokens
- [ ] Input validation at API boundaries
- [ ] Server Components used by default (client directive only when needed)
- [ ] Design tokens used (no raw values)
- [ ] No circular imports
- [ ] All user-facing text from translations map (i18n)
- [ ] Shared components reused (Header, Footer, LanguageSelector)

## Governance

This constitution is the authoritative source for development standards in this project. All code contributions, automated generation, and AI-assisted development MUST comply with these principles.

**Amendment Procedure**:
1. Propose changes with rationale in a dedicated discussion or PR.
2. Update this document with the change.
3. Increment the version following semantic versioning:
   - **MAJOR**: Principle removed or fundamentally redefined.
   - **MINOR**: New principle or section added, or material expansion of guidance.
   - **PATCH**: Clarifications, wording fixes, non-semantic refinements.
4. Update `LAST_AMENDED_DATE`.
5. Propagate changes to dependent templates if principle names or requirements change.

**Compliance**:
- All PRs and code reviews MUST verify compliance with this constitution.
- The plan template (`plan-template.md`) includes a Constitution Compliance Check gate that MUST pass before implementation begins.
- Runtime development guidance is provided in `.momorph/guidelines/frontend.md` and `.momorph/guidelines/backend.md`.

**Version**: 1.1.0 | **Ratified**: 2026-04-07 | **Last Amended**: 2026-04-09
