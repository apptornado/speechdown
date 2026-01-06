# 🎙️ Svelte Voice Editor

A proof-of-concept markdown editor built with **SvelteKit 5** and **DaisyUI**, featuring real-time voice dictation via the Web Speech API.

## ✨ Features

- **Real-time Dictation**: Hands-free writing using the browser's native `SpeechRecognition` capabilities.
- **Side-by-Side Preview**: Live Markdown rendering as you type (or speak) using `marked`.
- **Voice-Triggered Formatting**:
  - Say **"header"** to prepend a `#` to the current line.
  - Say **"bold [text]"** to wrap the specified text in `**bold**` syntax.
- **Modern Svelte 5**: Leverages the latest Svelte features including **Runes** (`$state`, `$derived`, `$effect`) and snippets.
- **Responsive UI**: Styled with **Tailwind CSS 4** and **DaisyUI 5** for a clean, professional look.
- **Productivity Extras**:
  - **Keyboard Shortcut**: Press `Ctrl + M` to toggle the microphone.
  - **Live Stats**: Real-time word count tracking.
  - **Visual Feedback**: Pulsing "Listening" indicator when the microphone is active.

## 🛠️ Tech Stack

- **Framework**: [SvelteKit 5](https://svelte.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) + [DaisyUI 5](https://daisyui.com/)
- **Markdown Parsing**: [Marked](https://marked.js.org/)
- **Speech Engine**: [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
- **Language**: TypeScript

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (Latest LTS recommended)
- [pnpm](https://pnpm.io/) (Package Manager)

### Installation

1. Clone the repository or enter the project directory:
   ```bash
   cd svelte-voice-editor
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Start the development server:
   ```bash
   pnpm dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

> **Note**: The Web Speech API requires a secure context (HTTPS) or `localhost` to function. Ensure you grant microphone permissions when prompted.

## 📂 Project Structure

```text
src/
├── lib/
│   ├── components/
│   │   ├── Editor.svelte      # Managed textarea with Svelte 5 bindings
│   │   ├── Preview.svelte     # Markdown renderer
│   │   └── MicControls.svelte # UI for mic status and buttons
│   └── speech.ts              # Core Web Speech API logic and Svelte stores
└── routes/
    ├── +layout.svelte         # Global theme and CSS setup
    └── +page.svelte           # Main application logic and layout
```

## 🔮 Further Extensions

This PoC can be expanded into a full-featured writing tool with the following additions:

1.  **Extended Command Grammar**:
    - "New paragraph" or "Enter" to insert double newlines.
    - "List item" to insert a bullet point.
    - "Link [text] to [url]" for hyperlinking.
2.  **Auto-Save & Persistence**: Integrate with `localStorage` or a database (Supabase/Firebase) to save drafts automatically.
3.  **Export Options**: Add buttons to export the content as a `.md`, `.pdf`, or `.html` file.
4.  **Multi-Language Support**: Allow users to toggle between different recognition languages (e.g., English, Spanish, French).
5.  **Offline Support**: Convert into a PWA (Progressive Web App) to allow usage without an internet connection (depending on the browser's speech engine).
6.  **Punctuation Mapping**: Automatically convert spoken words like "period", "comma", or "question mark" into their respective symbols.
7.  **Theme Switcher**: Use DaisyUI's built-in themes to allow users to switch between Light, Dark, Cyberpunk, and more.