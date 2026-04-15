# Tasks: Viết Kudo (Write Kudo Dialog)

**Feature**: Write Kudo Dialog
**Spec**: `ihQ26W78P2-VietKudo`
**Created**: 2026-04-13

---

## Phase 1: Setup & Foundation

- [x] T001 Install Tiptap dependencies (yarn add @tiptap/react @tiptap/starter-kit @tiptap/extension-link @tiptap/extension-mention @tiptap/extension-placeholder @tiptap/pm)
- [x] T002 Add write-kudo design tokens to `src/app/globals.css`
- [x] T003 Add write-kudo i18n translation keys to `src/i18n/translations.ts`
- [x] T004 Add mock profiles data for recipient search in `src/data/kudos-mock.ts`

## Phase 2: Core Dialog (US1 - Compose & Send)

Goal: User can open dialog, fill form, and submit a kudo.
Test: Click input bar → dialog opens → fill fields → click Gui → dialog closes.

- [x] T005 [US1] Create `src/components/kudos/WriteKudoDialog.tsx` — modal overlay with form state, open/close, backdrop click close, Escape close, focus trap
- [x] T006 [US1] Create `src/components/kudos/RecipientSearch.tsx` — search input with debounced autocomplete dropdown, select recipient, clear
- [x] T007 [US1] Wire dialog open from KudosHero input bar click in `src/components/kudos/KudosHero.tsx`
- [x] T008 [US1] Add dialog state and render WriteKudoDialog in `src/app/kudos/client.tsx`
- [x] T009 [US1] Implement form validation — Gui button disabled until recipient + content + >=1 hashtag filled

## Phase 3: Rich Text Editor (US2)

Goal: User can format kudo message with toolbar.
Test: Type text → select → click Bold → text becomes bold.

- [x] T010 [US2] Create `src/components/kudos/KudoEditor.tsx` — Tiptap editor with StarterKit, Link, Placeholder extensions
- [x] T011 [US2] Create `src/components/kudos/RichTextToolbar.tsx` — 6 toggle buttons (B, I, S, NumberedList, Link, Quote) with active state
- [x] T012 [US2] Integrate KudoEditor + RichTextToolbar into WriteKudoDialog

## Phase 4: Hashtags & Images (US3)

Goal: User can add hashtags (chips) and images (thumbnails).
Test: Click +Hashtag → select → chip appears. Click +Image → select file → thumbnail appears.

- [x] T013 [US3] Create `src/components/kudos/HashtagSelector.tsx` — dropdown from mock hashtags, chip display, max 5, remove chip
- [x] T014 [US3] Create `src/components/kudos/ImageUploader.tsx` — file picker, thumbnail preview (64x64), delete button, max 5, hide button when full
- [x] T015 [US3] Integrate HashtagSelector + ImageUploader into WriteKudoDialog

## Phase 5: Polish (US4 + Edge Cases)

- [x] T016 [US4] Add anonymous checkbox toggle in WriteKudoDialog
- [x] T017 Responsive layout — mobile (90vw), tablet (80vw), desktop (680px)
- [x] T018 Submit flow — loading state on Gui button, success toast, close dialog
- [x] T019 Build verification — yarn build passes with no errors

---

## Dependencies

```
T001 → T010 (Tiptap install before editor)
T002 → T005 (tokens before dialog styling)
T003 → T005 (translations before dialog)
T004 → T006 (mock profiles before search)
T005 → T007, T008 (dialog before wiring)
T010, T011 → T012 (editor + toolbar before integration)
T013, T014 → T015 (hashtag + image before integration)
```

## Parallel Opportunities

- T001, T002, T003, T004 — all independent setup tasks
- T010, T011 — editor and toolbar can be built in parallel
- T013, T014 — hashtag and image can be built in parallel

## Summary

- **Total tasks**: 19
- **Phase 1 (Setup)**: 4 tasks
- **Phase 2 (Core)**: 5 tasks
- **Phase 3 (Editor)**: 3 tasks
- **Phase 4 (Hashtags/Images)**: 3 tasks
- **Phase 5 (Polish)**: 4 tasks
