# Track Specification: Dataset Dashboard & JSONL Export

## Goal
Implement a dedicated "Dataset" dashboard page within the extension. This dashboard will allow users to view, manage, and export their captured Input/Output pairs in standard fine-tuning formats (JSONL).

## Scope
- **Dashboard UI:**
    - Create a full-page option or a large popup view (`dashboard.tsx`).
    - Display a list/table of saved pairs (`CapturedPair`) fetched from Dexie.js.
    - Features: Search by tag or content, delete pair.
- **Export Functionality:**
    - Implement export logic to generate downloadable `.jsonl` files.
    - Support formats:
        - **OpenAI:** `{"messages": [{"role": "system", "content": "..."}, {"role": "user", "content": "..."}, {"role": "assistant", "content": "..."}]}`
        - **Anthropic:** `{"system": "...", "messages": [{"role": "user", "content": "..."}, {"role": "assistant", "content": "..."}]}`

## Technical Details
- **Routing:** Use Plasmo's page routing for `dashboard.html`.
- **UI:** Shadcn UI (Table, Button, DropdownMenu).
- **Data Access:** Reuse `dbService`.
