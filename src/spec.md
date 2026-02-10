# Specification

## Summary
**Goal:** Add an in-page edit mode to update photos and text for the Our Journey gallery, Why I Love You cards, and Love Letter content, with client-side persistence.

**Planned changes:**
- Add a clear UI control to enter/exit edit mode, plus Save and “Reset to defaults” actions for all editable sections.
- Make the Our Journey / “Moments with You” gallery editable in edit mode: replace each image via image URL or local file upload (with preview) and edit captions while keeping the existing responsive styling.
- Make the “Why I Love You” section editable in edit mode, while preserving exactly 4 cards in view mode (each card: editable title + body text).
- Make the “A Letter for You” section editable in edit mode as multiple paragraphs, including add/remove and reorder (move up/down) operations, while keeping the existing stationery/paper styling in view mode.
- Persist all edits on the client so changes remain after a page refresh in the same browser.

**User-visible outcome:** The user can toggle into an edit mode to update gallery photos/captions, edit the four “Why I Love You” cards, and edit a multi-paragraph love letter (including adding/removing/reordering paragraphs), then save changes that remain after refresh or reset everything back to defaults.
