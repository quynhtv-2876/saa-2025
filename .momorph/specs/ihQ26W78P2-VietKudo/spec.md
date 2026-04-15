# Feature Specification: Viết Kudo (Write Kudo Dialog)

**Frame Name**: `Viết Kudo`
**MoMorph Screen ID**: `ihQ26W78P2`
**Created**: 2026-04-13
**Last Reviewed**: 2026-04-13
**Status**: Reviewed

---

## Overview

The Write Kudo dialog is a modal overlay on the Kudos Live Board page. It allows authenticated users to compose and send a gratitude message (kudo) to a colleague. The form includes recipient search, a rich text editor, hashtag selection, image attachments, and an anonymous option.

---

## User Scenarios & Testing

### User Story 1 - Compose and Send a Kudo (Priority: P1)

As an authenticated Sun* employee, I want to write and send a kudo message to a colleague so that I can recognize their contributions.

**Why this priority**: This is the core write action — without it, no kudos can be created.

**Independent Test**: Open dialog → fill all required fields → click "Gửi" → verify kudo appears in feed.

**Acceptance Scenarios**:

1. **Given** the user clicks the input bar on the Kudos page, **When** the dialog opens, **Then** the modal displays with title "Gửi lời cám ơn và ghi nhận đến đồng đội", empty form fields, and "Gửi" button disabled.

2. **Given** the user types in the "Người nhận" field, **When** they enter text, **Then** an autocomplete dropdown shows matching colleagues from the database.

3. **Given** the user selects a recipient, fills in "Danh hiệu", writes a message, and selects at least 1 hashtag, **When** all required fields are filled, **Then** the "Gửi" button becomes enabled.

4. **Given** all required fields are filled, **When** the user clicks "Gửi", **Then** the form submits, shows a loading state, closes the dialog on success, and the new kudo appears in the feed.

5. **Given** the user clicks "Hủy" or the backdrop, **When** the dialog closes, **Then** all form data is discarded and no kudo is sent.

---

### User Story 2 - Rich Text Editing (Priority: P1)

As a user, I want to format my kudo message with bold, italic, lists, links, and quotes so that my message looks nice.

**Acceptance Scenarios**:

1. **Given** the user is in the message textarea, **Then** a toolbar displays with: Bold (B), Italic (I), Strikethrough (S), Numbered List, Link, and Quote buttons.

2. **Given** the user selects text and clicks Bold, **Then** the selected text becomes bold. Clicking again removes bold.

3. **Given** the user types "@" followed by a name, **Then** an autocomplete appears with matching colleague names (@mention).

---

### User Story 3 - Hashtags & Images (Priority: P1)

As a user, I want to add hashtags and images to my kudo to make it more expressive.

**Acceptance Scenarios**:

1. **Given** the user clicks "+ Hashtag", **Then** a dropdown shows available hashtags from the database.

2. **Given** the user selects a hashtag, **Then** it appears as a chip. Maximum 5 hashtags allowed.

3. **Given** the user clicks "+ Image", **Then** a file picker opens. Selected images appear as thumbnails with "x" delete buttons.

4. **Given** 5 images are added, **Then** the "+ Image" button is hidden.

---

### User Story 4 - Anonymous Sending (Priority: P2)

As a user, I want to send a kudo anonymously so that I can recognize someone without revealing my identity.

**Acceptance Scenarios**:

1. **Given** the user checks "Gửi lời cám ơn và ghi nhận ẩn danh", **Then** the kudo will be sent with visibility "anonymous" and the sender identity hidden in the feed.

---

### Edge Cases

- **Empty required fields**: "Gửi" button stays disabled. Red border on empty required fields when user tries to submit.
- **Network error on submit**: Show error toast, keep dialog open.
- **Very long message**: No hard character limit from spec, but textarea scrolls.
- **Invalid image format**: Show error message, reject file.
- **Duplicate hashtags**: Prevent adding the same hashtag twice.

---

## UI/UX Requirements

### Screen Components

| Component | ID | Description | Interactions |
|-----------|-----|-------------|--------------|
| A_Title | I520:11647;520:9870 | Modal title text | Static |
| B_Người nhận | I520:11647;520:9871 | Recipient search dropdown (required) | Type → autocomplete, Select → fill |
| C_Toolbar | I520:11647;520:9877 | Rich text formatting toolbar | Toggle buttons |
| C.1-C.6 | various | Bold, Italic, Strikethrough, List, Link, Quote | Toggle on/off |
| D_Textarea | I520:11647;520:9886 | Message content (required, @mention support) | Type, format, @mention |
| E_Hashtags | I520:11647;520:9890 | Hashtag chips (required, max 5) | Add, remove chips |
| F_Images | I520:11647;520:9896 | Image attachments (optional, max 5) | Upload, delete thumbnails |
| G_Anonymous | I520:11647;520:14099 | Anonymous checkbox | Toggle |
| H.1_Hủy | I520:11647;520:9906 | Cancel button | Click → close dialog |
| H.2_Gửi | I520:11647;520:9907 | Submit button (disabled until valid) | Click → submit form |

> **See [design-style.md](design-style.md) for visual specs.**

### Form Fields

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| Người nhận | Search dropdown | Yes | Must select from autocomplete |
| Danh hiệu | Text input | No* | Placeholder: "Dành tặng một danh hiệu cho đồng đội" |
| Message | Rich textarea | Yes | Min 1 char, supports @mention, rich text |
| Hashtags | Multi-select chips | Yes | Min 1, Max 5, from database |
| Images | File upload | No | Max 5 images, image formats only |
| Ẩn danh | Checkbox | No | Default: unchecked |

### Accessibility

- **Focus trap**: Dialog traps focus while open
- **Escape**: Closes dialog
- **Tab order**: Recipient → Danh hiệu → Toolbar → Textarea → Hashtags → Images → Anonymous → Hủy → Gửi
- **ARIA**: `role="dialog"`, `aria-modal="true"`, `aria-labelledby` pointing to title

---

## Requirements

### Functional Requirements

- **FR-001**: Dialog MUST open as a modal overlay on the Kudos page.
- **FR-002**: "Gửi" button MUST be disabled until Người nhận + Message + ≥1 Hashtag are filled.
- **FR-003**: Recipient search MUST autocomplete from Supabase profiles.
- **FR-004**: Rich text toolbar MUST support Bold, Italic, Strikethrough, Numbered List, Link, Quote.
- **FR-005**: @mention MUST trigger autocomplete for colleague names.
- **FR-006**: Hashtags MUST be selected from database, max 5.
- **FR-007**: Images MUST be uploadable (max 5), with thumbnail preview and delete.
- **FR-008**: Anonymous option MUST set kudo visibility to "anonymous".
- **FR-009**: "Hủy" MUST close dialog and discard all data.
- **FR-010**: Successful submit MUST close dialog and refresh the kudos feed.

### Technical Requirements

- **TR-001**: Use a modal/dialog pattern (portal or native `<dialog>`).
- **TR-002**: Rich text editor: use a lightweight library (e.g., Tiptap, or custom with `contenteditable`).
- **TR-003**: Image upload to Supabase Storage (predicted).
- **TR-004**: Form state managed locally in the dialog component.
- **TR-005**: Submit calls `POST /api/kudos` with form data.

---

## API Dependencies (Predicted)

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| `/api/kudos` | POST | Create new kudo | New |
| `/api/profiles/search` | GET | Autocomplete recipient search | New |
| `/api/hashtags` | GET | List available hashtags | Exists (from Kudos page) |
| Supabase Storage | POST | Upload images | Built-in |

---

## State Management

### Local Component State

- `recipient`: Profile | null
- `title`: string (danh hiệu)
- `content`: string (rich text HTML)
- `selectedHashtags`: string[]
- `images`: File[]
- `isAnonymous`: boolean
- `isSubmitting`: boolean
- `errors`: Record<string, string>

---

## Out of Scope

- "Tiêu chuẩn cộng đồng" link content (separate page)
- Recipient profile popup on hover
- Draft saving / auto-save

---

## Dependencies

- [x] Kudos Live Board implemented (parent page)
- [x] Database schema (kudos, kudo_recipients, kudo_hashtags tables)
- [ ] Rich text editor library selection
- [ ] Supabase Storage bucket for kudo images
