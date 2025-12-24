# Track Specification: Selection Engine & Popup UI

## Goal
Implement the core functionality of The Few-Shot Clipper: a state-machine driven selection engine for capturing Input/Output pairs from web pages and a basic popup UI to control the extension.

## Scope
- **Selection Engine (Content Script):**
    - State machine with three states: `IDLE`, `SELECT_INPUT`, `SELECT_OUTPUT`.
    - Visual feedback using overlays/highlights (Blue for Input, Green for Output).
    - Capture phase event listeners to intercept clicks.
    - Floating label following the cursor to provide instructions.
- **Popup UI:**
    - Button to start the selection process.
    - Status indicator showing the current selection mode.
    - Basic styling following the "Code-Editor Aesthetic."

## Technical Details
- **Framework:** Plasmo.
- **Styling:** Tailwind CSS & Shadcn UI.
- **Communication:** Message passing between popup and content scripts.
