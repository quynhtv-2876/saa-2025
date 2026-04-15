# Implementation Plan: Viết Kudo (Write Kudo Dialog)

**Frame**: `ihQ26W78P2-VietKudo`
**Spec**: `spec.md`
**Created**: 2026-04-13

---

## Constitution Compliance

| Requirement | Constitution Rule | Status |
|-------------|-------------------|--------|
| TypeScript strict | Clean Code (I) | ✅ Compliant |
| Server/Client split | Framework Best Practices (V) | ✅ Client-only (dialog is interactive) |
| Montserrat font | Typography & Fonts (V) | ✅ Already configured |
| Dark theme tokens | Theme & Color System (V) | ✅ Extend globals.css |
| Supabase Auth | Secure Coding (IV) | ✅ Use existing server/client utils |
| i18n translations | Internationalization (VI) | ✅ Extend translations.ts |
| Responsive | Responsive (III) | ✅ 3 breakpoints planned |
| No dangerouslySetInnerHTML | OWASP (IV) | ✅ Tiptap handles HTML safely |
| Design tokens only | Responsive (III) | ✅ CSS variables for all values |

## Architecture Decisions

### Frontend

- **Dialog pattern**: Native HTML `<dialog>` element with portal rendering via React `createPortal`. No third-party modal library needed.
- **Rich text editor**: **Tiptap** (lightweight, headless, React-native). Extensions: StarterKit (bold, italic, strike, ordered list, blockquote), Link, Mention.
- **State management**: Local `useState` within `WriteKudoDialog`. No global state needed — dialog is self-contained.
- **Form validation**: Manual validation (no Zod for client form) — check required fields, enable/disable submit button.
- **Recipient search**: Debounced input → Supabase `profiles` table search via `ilike`. MVP: use mock data first, wire to Supabase.
- **Hashtag selection**: Fetch from Supabase `hashtags` table. MVP: use existing `MOCK_HASHTAGS`.
- **Image upload**: Client-side preview with `URL.createObjectURL`. MVP: preview only, no Supabase Storage upload.
- **Anonymous option**: Toggle boolean in form state, maps to `visibility: 'anonymous'` in kudo payload.

### Backend (MVP - Mock/Client-only)

- No new API routes for MVP. Form submission logs to console / shows success toast.
- Real API integration (`POST /api/kudos`) deferred to when Kudos Live Board connects to real DB.
- Recipient search uses mock profiles data for now.

### Database

- Schema already exists (`kudos`, `kudo_recipients`, `kudo_hashtags` tables).
- `kudos.visibility` column supports `'public' | 'anonymous'` — maps to anonymous checkbox.
- No `title`/`danh_hieu` column in DB schema. **Decision**: Skip "Danh hiệu" field (not in DB, spec marks it as "No*" required). Can add later if needed.

## Project Structure

### New Files

| File | Purpose |
|------|---------|
| `src/components/kudos/WriteKudoDialog.tsx` | Main dialog component with form state |
| `src/components/kudos/RecipientSearch.tsx` | Autocomplete search for recipients |
| `src/components/kudos/KudoEditor.tsx` | Tiptap rich text editor wrapper |
| `src/components/kudos/RichTextToolbar.tsx` | Bold/Italic/Strike/List/Link/Quote toolbar |
| `src/components/kudos/HashtagSelector.tsx` | Hashtag chip selector with dropdown |
| `src/components/kudos/ImageUploader.tsx` | Image upload with thumbnail preview |

### Modified Files

| File | Changes |
|------|---------|
| `src/components/kudos/KudosHero.tsx` | Wire input bar click → open WriteKudoDialog |
| `src/app/kudos/client.tsx` | Add dialog state, render WriteKudoDialog |
| `src/i18n/translations.ts` | Add write-kudo dialog translation keys |
| `src/app/globals.css` | Add dialog-specific design tokens |
| `src/data/kudos-mock.ts` | Add mock profiles for recipient search |

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `@tiptap/react` | ^2.x | React integration for Tiptap editor |
| `@tiptap/starter-kit` | ^2.x | Bold, italic, strike, list, blockquote |
| `@tiptap/extension-link` | ^2.x | Link formatting |
| `@tiptap/extension-mention` | ^2.x | @mention autocomplete |
| `@tiptap/extension-placeholder` | ^2.x | Placeholder text |
| `@tiptap/pm` | ^2.x | ProseMirror core (peer dep) |

## Implementation Approach

### Phase 1: Setup & Foundation
- Install Tiptap dependencies
- Add design tokens to globals.css
- Add i18n translations for dialog
- Add mock profiles data

### Phase 2: Core Dialog (US1)
- WriteKudoDialog with modal overlay, form state, open/close
- RecipientSearch with autocomplete dropdown
- Form validation (required fields → enable submit)
- Submit flow (loading state, close on success)

### Phase 3: Rich Text Editor (US2)
- KudoEditor with Tiptap setup
- RichTextToolbar with 6 format buttons
- @mention autocomplete (basic)

### Phase 4: Hashtags & Images (US3)
- HashtagSelector with chip UI, dropdown, max 5
- ImageUploader with file picker, thumbnails, delete, max 5

### Phase 5: Polish (US4 + Edge Cases)
- Anonymous checkbox toggle
- Button disabled states
- Focus trap, Escape to close
- Responsive layout
- Error states

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Tiptap bundle size | Medium | Use only needed extensions, tree-shake |
| @mention complexity | Low | MVP: basic text trigger, no popup |
| Image upload to Supabase | Low | MVP: client-side preview only |
| No real API yet | Low | Form logs success, real API later |

## Open Questions

- [x] "Danh hiệu" field not in DB schema → Skip for MVP (spec says not required)
- [ ] Real Supabase Storage bucket for images → Deferred
- [ ] Real POST /api/kudos endpoint → Deferred to DB integration phase
