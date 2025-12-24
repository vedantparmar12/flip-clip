# Track Specification: Local-First Storage & Metadata Management

## Goal
Implement a robust local storage layer using Dexie.js (IndexedDB) to persist captured Input/Output pairs. Replace the temporary `alert` with a "Review & Save" modal that allows users to enrich the data with metadata before saving.

## Scope
- **Data Persistence:**
    - Initialize Dexie.js database schema for `CapturedPair`.
    - Schema should include: `id`, `input`, `output`, `systemPrompt`, `tags`, `timestamp`.
- **Review UI (Shadow DOM):**
    - Create a React component `SaveModal` injected into the page via Shadow DOM.
    - Fields: Input (readonly preview), Output (readonly preview), System Prompt (textarea), Tags (input/chips).
    - Actions: "Save Pair", "Cancel".
- **Integration:**
    - Update `SelectionMachine` or `content.tsx` to trigger the `SaveModal` instead of `alert` upon completion.
    - Save confirmed data to Dexie.js.

## Technical Details
- **Library:** Dexie.js for IndexedDB wrapper.
- **UI:** Shadcn UI components (Dialog, Input, Button) adapted for Shadow DOM usage.
- **State Management:** Local state within the modal.
