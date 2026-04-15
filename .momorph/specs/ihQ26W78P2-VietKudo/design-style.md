# Design Style: Viết Kudo (Write Kudo Dialog)

**Frame Name**: `Viết Kudo`
**MoMorph Screen ID**: `ihQ26W78P2`
**Figma Link**: https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C/SAA-2025---Internal-Live-Coding
**Extracted At**: 2026-04-13

---

## Design Tokens

### Colors

| Token Name | Value | Usage |
|------------|-------|-------|
| --color-modal-bg | #00101A | Modal background |
| --color-modal-overlay | rgba(0, 16, 26, 0.8) | Backdrop overlay |
| --color-input-bg | rgba(0, 16, 26, 1) | Input field background |
| --color-border-gold | #998C5F | Default input/section borders |
| --color-border-gold-accent | #FFEA9E | Active/focus borders, accent |
| --color-border-gray | #999999 | Secondary borders |
| --color-text-primary | #FFFFFF | Primary text (labels, body) |
| --color-text-gold | #FFEA9E | Title text, accent labels |
| --color-text-gold-light | #FFF8E1 | Light gold accent |
| --color-text-secondary | #999999 | Placeholder text, hints |
| --color-btn-primary-bg | #FFEA9E | "Gui" button background |
| --color-btn-primary-text | #00101A | "Gui" button text (dark) |
| --color-btn-secondary-bg | rgba(255, 234, 158, 0.1) | "Huy" button background |
| --color-btn-secondary-text | #FFEA9E | "Huy" button text |
| --color-btn-disabled-bg | rgba(255, 234, 158, 0.3) | Disabled "Gui" button |
| --color-error | #CF1322 | Error/validation red |
| --color-hashtag-bg | rgba(255, 234, 158, 0.15) | Hashtag chip background |
| --color-hashtag-text | #FFEA9E | Hashtag chip text |
| --color-toolbar-icon | #FFFFFF | Toolbar icon default |
| --color-toolbar-icon-active | #FFEA9E | Toolbar icon active state |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing | Usage |
|------------|-------------|------|--------|-------------|----------------|-------|
| --text-modal-title | Montserrat | 22px | 700 | 28px | 0.5px | Modal title |
| --text-label | Montserrat | 14px | 700 | 20px | 0.1px | Field labels ("Nguoi nhan", "Hashtag") |
| --text-required | Montserrat | 14px | 700 | 20px | 0.1px | Required asterisk (*) in red |
| --text-input | Montserrat | 16px | 700 | 24px | 0.15px | Input text / textarea |
| --text-placeholder | Montserrat | 16px | 700 | 24px | 0.15px | Placeholder text |
| --text-hint | Montserrat | 14px | 700 | 20px | 0.1px | Hint text below textarea |
| --text-btn | Montserrat | 16px | 700 | 24px | 0.15px | Button labels |
| --text-hashtag | Montserrat | 14px | 700 | 20px | 0.1px | Hashtag chip text |
| --text-max-note | Montserrat | 14px | 700 | 20px | 0.1px | "Toi da 5" note text |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-modal-padding | 24px 16px | Modal internal padding (top/bottom, left/right) |
| --spacing-section-gap | 16px | Gap between form sections |
| --spacing-field-gap | 8px | Gap between label and input |
| --spacing-toolbar-gap | 4px | Gap between toolbar buttons |
| --spacing-chip-gap | 8px | Gap between hashtag chips |
| --spacing-image-gap | 8px | Gap between image thumbnails |
| --spacing-btn-padding | 10px 16px | Button internal padding |
| --spacing-input-padding | 16px | Input field padding |
| --spacing-footer-gap | 12px | Gap between footer buttons |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --border-input | 1px solid #998C5F | Default input border |
| --border-input-focus | 1px solid #FFEA9E | Focused input border |
| --border-input-error | 1px solid #CF1322 | Error state border |
| --radius-modal | 8px | Modal container |
| --radius-input | 4px | Input fields |
| --radius-btn | 4px | Buttons |
| --radius-chip | 100px | Hashtag chips (pill) |
| --radius-thumbnail | 8px | Image thumbnails |
| --radius-toolbar-btn | 4px | Toolbar buttons |

---

## Layout Structure (ASCII) — Desktop

```
+----------------------------------------------------------+
|  Backdrop (100vw x 100vh, rgba(0,16,26,0.8))            |
|                                                          |
|  +-- Modal Dialog (680px wide, centered) ---------------+|
|  | bg: #00101A, border: 1px solid #998C5F, radius: 8px  ||
|  |                                                       ||
|  | [A] Title: "Gui loi cam on va ghi nhan den dong doi" ||
|  |     22px/700, gold (#FFEA9E), centered                ||
|  |                                                       ||
|  | [B] Nguoi nhan (required)                             ||
|  |   [B.1] Label: "Nguoi nhan" + "*"                    ||
|  |   [B.2] Search input (full-width, 56px height)       ||
|  |         placeholder: "Tim kiem", dropdown arrow       ||
|  |                                                       ||
|  | [C] Rich Text Toolbar (horizontal row)                ||
|  |   [C.1] B [C.2] I [C.3] S [C.4] 123 [C.5] Link     ||
|  |   [C.6] Quote                                        ||
|  |   Each: 32x32px toggle button                        ||
|  |                                                       ||
|  | [D] Textarea                                          ||
|  |   placeholder: "Hay gui gam loi cam on..."           ||
|  |   min-height: ~120px, scrollable                     ||
|  |   [D.1] Hint: "Ban co the @ + ten..."               ||
|  |                                                       ||
|  | [E] Hashtag section (required)                        ||
|  |   [E.1] Label: "Hashtag" + "*"                       ||
|  |   [E.2] Tag chips + "+ Hashtag" btn + "Toi da 5"     ||
|  |                                                       ||
|  | [F] Image section (optional)                          ||
|  |   [F.1] Label: "Image"                               ||
|  |   [F.2-F.4] Thumbnails (64x64, radius 8px, "x" btn) ||
|  |   [F.5] "+ Image" btn + "Toi da 5"                   ||
|  |                                                       ||
|  | [G] Anonymous checkbox                                ||
|  |   "Gui loi cam on va ghi nhan an danh"               ||
|  |                                                       ||
|  | [H] Footer actions                                    ||
|  |   [H.1] "Huy" (secondary) [H.2] "Gui" (primary)     ||
|  +-------------------------------------------------------+|
+----------------------------------------------------------+
```

---

## Component Style Details

### Modal Container

| Property | Value |
|----------|-------|
| width | 680px (desktop), 90vw (mobile, max 680px) |
| max-height | 90vh |
| overflow-y | auto |
| background | #00101A |
| border | 1px solid #998C5F |
| border-radius | 8px |
| padding | 24px 16px |
| position | fixed, centered (top 50%, left 50%, transform) |

### Title (A)

| Property | Value |
|----------|-------|
| Node ID | I520:11647;520:9870 |
| font | Montserrat 22px/28px, weight 700 |
| color | #FFEA9E |
| text-align | center |
| margin-bottom | 24px |

### Recipient Search (B)

| Property | Value |
|----------|-------|
| Node ID | I520:11647;520:9871 |
| Input height | 56px |
| Input bg | #00101A |
| Input border | 1px solid #998C5F |
| Input border-radius | 4px |
| Input padding | 0 16px |
| Placeholder color | #999999 |
| Dropdown icon | right-aligned, 24x24 |

### Rich Text Toolbar (C)

| Property | Value |
|----------|-------|
| Node ID | I520:11647;520:9877 |
| Layout | flex, horizontal, gap 4px |
| Button size | 32x32px each |
| Button radius | 4px |
| Icon color | #FFFFFF (default), #FFEA9E (active) |
| Button bg | transparent (default), rgba(255,234,158,0.1) (active) |
| Buttons | C.1 Bold, C.2 Italic, C.3 Strikethrough, C.4 Numbered List, C.5 Link, C.6 Quote |

### Textarea (D)

| Property | Value |
|----------|-------|
| Node ID | I520:11647;520:9886 |
| min-height | 120px |
| background | transparent |
| border | 1px solid #998C5F |
| border-radius | 4px |
| padding | 16px |
| font | Montserrat 16px/24px, weight 700 |
| color | #FFFFFF |
| placeholder | "Hay gui gam loi cam on va ghi nhan den dong doi tai day nhe!" |
| placeholder-color | #999999 |

### Hint Text (D.1)

| Property | Value |
|----------|-------|
| Node ID | I520:11647;520:9887 |
| font | Montserrat 14px/20px, weight 700 |
| color | #999999 |
| text | 'Ban co the "@ + ten" de nhac toi dong nghiep khac' |

### Hashtag Section (E)

| Property | Value |
|----------|-------|
| Node ID | I520:11647;520:9890 |
| Chip bg | rgba(255, 234, 158, 0.15) |
| Chip text | #FFEA9E, 14px/20px, weight 700 |
| Chip radius | 100px |
| Chip padding | 4px 12px |
| "+ Hashtag" btn | border 1px dashed #998C5F, bg transparent |
| "Toi da 5" | #999999, 14px |
| Gap between chips | 8px |

### Image Section (F)

| Property | Value |
|----------|-------|
| Node ID | I520:11647;520:9896 |
| Thumbnail size | 64x64px |
| Thumbnail radius | 8px |
| Thumbnail border | 1px solid #998C5F |
| "x" delete btn | 16x16, top-right corner, bg rgba(0,0,0,0.6) |
| Gap between thumbnails | 8px |
| "+ Image" btn | border 1px dashed #998C5F, 64x64px |

### Anonymous Checkbox (G)

| Property | Value |
|----------|-------|
| Node ID | I520:11647;520:14099 |
| Checkbox size | 20x20px |
| Label font | Montserrat 14px/20px, weight 700 |
| Label color | #FFFFFF |
| Gap | 8px between checkbox and label |

### Footer Buttons (H)

| Property | Value |
|----------|-------|
| Node ID | I520:11647;520:9905 |
| Layout | flex, horizontal, justify-end, gap 12px |

**Cancel Button (H.1)**:

| Property | Value |
|----------|-------|
| Node ID | I520:11647;520:9906 |
| bg | rgba(255, 234, 158, 0.1) |
| text | #FFEA9E, 16px/24px, weight 700 |
| border | 1px solid #998C5F |
| border-radius | 4px |
| padding | 10px 16px |
| min-width | 120px |

**Submit Button (H.2)**:

| State | Background | Text Color | Border |
|-------|------------|------------|--------|
| Default (enabled) | #FFEA9E | #00101A | none |
| Hover | #FFF8E1 | #00101A | none |
| Disabled | rgba(255,234,158,0.3) | rgba(0,16,26,0.5) | none |
| Loading | #FFEA9E + spinner | #00101A | none |

| Property | Value |
|----------|-------|
| Node ID | I520:11647;520:9907 |
| border-radius | 4px |
| padding | 10px 16px |
| min-width | 120px |
| font | Montserrat 16px/24px, weight 700 |

---

## Responsive Specifications

| Component | Mobile (<768px) | Tablet (768-1023px) | Desktop (>=1024px) |
|-----------|-----------------|---------------------|-------------------|
| Modal width | 90vw | 80vw (max 680px) | 680px |
| Modal padding | 16px 12px | 20px 16px | 24px 16px |
| Thumbnail size | 56x56px | 64x64px | 64x64px |
| Footer buttons | full-width, stacked | inline | inline |
| Toolbar | wrap if needed | single row | single row |

---

## Implementation Mapping

| Design Element | Node ID | React Component |
|----------------|---------|-----------------|
| Modal Container | I520:11647 | `<WriteKudoDialog />` |
| Title | I520:11647;520:9870 | Inside dialog header |
| Recipient Field | I520:11647;520:9871 | `<RecipientSearch />` |
| Toolbar | I520:11647;520:9877 | `<RichTextToolbar />` |
| Textarea | I520:11647;520:9886 | `<KudoEditor />` (Tiptap) |
| Hashtag Section | I520:11647;520:9890 | `<HashtagSelector />` |
| Image Section | I520:11647;520:9896 | `<ImageUploader />` |
| Anonymous Checkbox | I520:11647;520:14099 | `<AnonymousToggle />` |
| Cancel Button | I520:11647;520:9906 | Button inside footer |
| Submit Button | I520:11647;520:9907 | Button inside footer |

---

## Notes

- Modal is a dialog overlay on the Kudos Live Board page
- Dark theme consistent with the rest of the app (#00101A base)
- Gold accent (#FFEA9E) used for primary actions and highlights
- All text uses Montserrat font family with weight 700
- Rich text editor requires Tiptap or similar lightweight library
- Image thumbnails have a fixed 1:1 aspect ratio with object-fit: cover
- Hashtag chips use pill shape (border-radius: 100px)
- The modal should trap focus and close on Escape key
