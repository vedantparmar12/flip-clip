# Tech Stack: The Few-Shot Clipper

## Frontend & Extension Framework
- **Plasmo Framework:** Our primary framework for building, bundling, and deploying the browser extension. It provides a robust developer experience and simplifies the WebExtensions API.
- **React:** For building a reactive and component-based UI in the extension's popup and dashboard.
- **TypeScript:** For type safety across the codebase, which is essential for handling complex DOM extraction logic and data schemas.

## UI & Styling
- **Tailwind CSS:** For rapid, utility-first styling of the extension's UI components.
- **Shadcn UI:** A collection of re-usable components built with Radix UI and Tailwind CSS. We will leverage Shadcn for high-quality, accessible UI elements like dialogs, inputs, and buttons, styled with a "Code-Editor Aesthetic."

## Storage & Data Management
- **IndexedDB:** For local, high-capacity storage of captured dataset pairs. This ensures user privacy and allows for offline curation.
- **Dexie.js:** A minimalist wrapper for IndexedDB to simplify data operations and provide a better developer experience.

## DOM Interaction & Extraction
- **Custom Selection Engine:** Custom JavaScript logic using the "Capture Phase" for non-destructive DOM interaction and state management (Selection Mode).
- **@mozilla/readability (Optional):** To be evaluated for enhancing text extraction from article-heavy pages.
- **Turndown (Optional):** For converting HTML content to Markdown if needed for specific export formats.

## Development & Tooling
- **Git:** For version control.
- **ESLint & Prettier:** For maintaining code quality and consistent formatting.
- **npm/pnpm:** For package management.
