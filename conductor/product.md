# Initial Concept

# Project Name: The Few-Shot Clipper (Dataset Curator)

**Tagline:** "Turn the web into your fine-tuning dataset."

## 1. The Core Concept
A specialized web clipper designed not for saving articles (like Notion), but for capturing **structured Input/Output pairs** to train AI models or build "Few-Shot" prompts.

## 2. The Goal
To build the "Data Flywheel" for individual developers. It allows a user to browse the web, spot a perfect example of how they want their AI to behave (e.g., a witty tweet reply, a perfectly documented code block), and instantly save it as a training node.

## 3. Why It Is Useful (The Market Gap)
* **The Problem:** Developers know they need "clean data" to fine-tune models (JSONL format), but creating this data is manual labor.
* **The Solution:** This extension standardizes the capture process. You don't just "clip" a page; you "map" the page to an AI training format.
* **Target Audience:** AI Engineers, Prompt Engineers, Data Scientists who spend hours cleaning CSVs.

---

## 4. User Workflow (How it Works)

### Step 1: The "Pairing" Mode
1.  User sees a great interaction (e.g., on Twitter/X or a StackOverflow answer).
2.  User activates the extension (Cursor changes to a "Target").
3.  **Click 1 (The Prompt):** User clicks the "Question" or "Original Post." -> Extension labels this `{"messages": [{"role": "user", "content": "..."}]}`
4.  **Click 2 (The Completion):** User clicks the "Answer" or "Reply." -> Extension labels this `{"role": "assistant", "content": "..."}`

### Step 2: Metadata & Tagging
1.  A popup appears asking for context:
    * *System Prompt:* "What persona does this represent?" (e.g., "Sarcastic Tech Support").
    * *Tags:* #python #debugging.
2.  User clicks "Save Pair."

### Step 3: The "Dataset" Dashboard
1.  The extension saves this pair into a local IndexedDB.
2.  **Export:** One click to download `training_data.jsonl` formatted specifically for:
    * OpenAI Fine-tuning API
    * Anthropic "Many-Shot" XML format
    * Llama 3 Instruct format

---

## 5. Technical Architecture

### Tech Stack
* **Framework:** `Plasmo` or `Vite` (Chrome Extension).
* **Storage:** `IndexedDB` (Local storage is best for large datasets).
* **DOM Interaction:** `Seekers` (Custom logic to identify parent containers so you capture the full text, not just the `<span>`).

### Key Feature: "Smart Select"
* If the user clicks a tweet, the extension should intelligently grab the *text content*, ignoring the timestamp, "like" buttons, and avatars.
* *Implementation:** Use a library like `@mozilla/readability` or custom selectors for popular sites (Twitter, Reddit, LinkedIn).

---

## 6. Strategic Value (The "Moat")

* **Platform Agnostic:** Works on any website. You can curate a dataset of "Legal advice" from legal forums, or "Marketing Copy" from landing page galleries.
* **The "Gold" Standard:** In the AI age, *curated data* is more valuable than code. This tool is the shovel for the data gold rush.
* **Upsell Potential:** The free version saves locally. The "Pro" version syncs your dataset to the cloud and lets teams collaborate on a shared "Company Voice" dataset.

# Product Guide: The Few-Shot Clipper

## Target Audience
- **AI Engineers & Researchers:** Professionals building and fine-tuning LLMs who need high-quality, human-curated data.
- **Prompt Engineers:** Users looking to build robust few-shot prompts with real-world examples.
- **Data Scientists:** Individuals involved in dataset preparation and cleaning for NLP tasks.

## Core Features
- **Dual-Click Capture:** A state-machine driven UI to select an "Input" (Prompt) and "Output" (Response) directly from any webpage.
- **Intelligent Selector:** Automatically identifies and extracts clean text content from complex DOM structures (e.g., social media threads, forum posts).
- **Metadata Management:** Assign system prompts, personas, and tags to each captured pair for organized dataset management.
- **Local-First Storage:** Securely store captured pairs in the browser's IndexedDB for privacy and performance.
- **Multi-Format Export:** Export datasets in JSONL, XML, or other formats compatible with major AI providers (OpenAI, Anthropic, Meta).

## User Experience Goals
- **Frictionless Collection:** Minimizing the distance between "spotting a good example" and "saving a training node."
- **Visual Clarity:** Providing clear visual feedback (blue for input, green for output) during the selection process.
- **Data Integrity:** Ensuring that captured text is clean and relevant, stripped of UI clutter.