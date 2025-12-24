# Product Guidelines: The Few-Shot Clipper

## Brand Voice & Prose Style
- **Technical & Precise:** Our communication should be grounded in the realities of AI engineering. We use accurate terminology (e.g., "inference," "fine-tuning," "JSONL," "DOM extraction") and prioritize data integrity above all else.
- **Encouraging & Empowering:** We frame the tool as the "Data Flywheel" for the individual developer. Our tone is supportive of the creative and rigorous process of dataset curation, empowering users to take control of their model's behavior.
- **Clarity over Fluff:** We avoid marketing jargon and focus on the utility and strategic value of curated data.

## Visual Identity & UI/UX
- **Code-Editor Aesthetic:** The UI should feel like a natural extension of a developer's environment. This includes:
    - Dark mode by default.
    - Monospaced fonts for data previews and metadata entry.
    - Syntax-highlighting inspired color palettes.
- **Intentional Color Coding:** 
    - **Blue (#3b82f6):** Used for "Input" (User Prompt) selection and highlights.
    - **Green (#22c55e):** Used for "Output" (AI Response) selection and highlights.
    - This contrast is critical for the state-machine workflow.
- **Non-Intrusive Presence:** The extension should remain hidden until activated. When active, it uses clear overlays and a floating label to guide the user without obstructing the source content.

## Accessibility & Performance
- **WCAG Compliance:** Ensure high contrast for all UI elements, especially the state-specific highlights.
- **Local-First Performance:** Prioritize IndexedDB operations that do not block the main thread. The UI should remain responsive even when handling large datasets.
- **DOM Safety:** The selection logic must be non-destructive and never modify the original webpage's functional state.
