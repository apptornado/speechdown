# Voice Markdown Editor

A proof-of-concept SvelteKit 5 application that combines real-time voice dictation with a live markdown editor and preview.

## Features

- **Real-time Voice Dictation**: Use the Web Speech API to dictate text directly into the markdown editor
- **Live Markdown Preview**: See your markdown rendered in real-time as you type or dictate
- **Voice Commands**:
  - Say "header" to insert `#` at the start of the current line
  - Say "bold [text]" to wrap text in `**bold**` formatting
- **Visual Feedback**: Animated microphone icon with pulsing indicator when listening
- **Keyboard Shortcuts**: Press `Ctrl+Space` (or `Cmd+Space` on Mac) to toggle dictation
- **Live Statistics**: Word count and character count displayed below the editor
- **Responsive Layout**: Side-by-side editor and preview on desktop, stacked on mobile

## Tech Stack

- **Framework**: SvelteKit 5 with TypeScript
- **Bundler**: Vite
- **Package Manager**: pnpm
- **UI Components**: DaisyUI (built on Tailwind CSS)
- **Markdown Rendering**: marked
- **Speech Recognition**: Web Speech API

## Project Structure

```
src/
├── lib/
│   ├── components/
│   │   ├── Editor.svelte          # Markdown editor with live stats
│   │   ├── Preview.svelte         # Live markdown preview renderer
│   │   └── MicControls.svelte     # Microphone control with visual feedback
│   └── utils/
│       ├── speechRecognition.ts   # Speech recognition service & voice command parser
│       └── markdownProcessor.ts   # Markdown rendering & text manipulation utilities
└── routes/
    ├── +layout.svelte             # Root layout with CSS imports
    └── +page.svelte               # Main application page
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- pnpm (v8 or higher)
- A modern browser with Web Speech API support (Chrome, Edge, or Safari)

### Installation

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Start the development server:
   ```bash
   pnpm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173` (or the port shown in the terminal)

### Usage

1. **Click the microphone button** or press `Ctrl+Space` to start voice dictation
2. **Speak naturally** - your words will appear in the editor as you speak
3. **Try voice commands**:
   - Say "header" while your cursor is on a line to add `#` formatting
   - Say "bold hello world" to insert `**hello world**` at the cursor position
4. **Edit manually** - you can type in the editor alongside using voice dictation
5. **Watch the preview** update in real-time as you create your markdown document

### Browser Compatibility

The Web Speech API is supported in:
- Google Chrome (Desktop & Android)
- Microsoft Edge
- Safari (macOS & iOS)

**Note**: Firefox does not currently support the Web Speech API.

## Building for Production

To create a production build:

```bash
pnpm run build
```

To preview the production build:

```bash
pnpm run preview
```

## Development

### Type Checking

```bash
pnpm run check
```

### Linting & Formatting

The project uses Svelte's built-in type checking. Run the check command regularly during development.

## Features Explained

### Speech Recognition Service

The `speechRecognitionService` in `src/lib/utils/speechRecognition.ts` wraps the Web Speech API with:
- Continuous listening mode
- Interim results for real-time feedback
- Error handling
- Voice command parsing

### Voice Command Processing

Commands are parsed in real-time:
- **"header"**: Inserts `#` at the beginning of the current line
- **"bold [text]"**: Wraps the specified text in `**` markers

Regular speech (non-commands) is inserted at the current cursor position.

### Markdown Processing

The `markdownProcessor` utility provides:
- Rendering markdown to HTML using the `marked` library
- Text manipulation for voice commands
- Live word and character counting

## Keyboard Shortcuts

- `Ctrl+Space` (Windows/Linux) or `Cmd+Space` (Mac): Toggle voice dictation on/off

## Future Enhancements

Potential improvements for the PoC:
- Additional voice commands (italic, list, code block, etc.)
- Undo/redo functionality
- Save/load documents
- Export to PDF or HTML
- Custom themes
- Multi-language support
- Voice command customization

## License

MIT

## Built With

- [SvelteKit 5](https://kit.svelte.dev/)
- [DaisyUI](https://daisyui.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [marked](https://marked.js.org/)
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)

---

## Next Steps to Implement

Here are some obvious next features to add to make this app even more powerful:

### 1. **Expand Voice Commands**
- Add "italic [text]" command to wrap text in `*italic*`
- Add "list item" to create bullet points automatically
- Add "code [text]" for inline code formatting
- Add "new line" or "new paragraph" for better dictation control

### 2. **Save & Load Functionality**
- Implement localStorage to auto-save the current document
- Add "Save" button to download markdown as `.md` file
- Add "Load" button to import existing markdown files
- Show unsaved changes indicator

### 3. **Export Options**
- Copy markdown to clipboard button
- Export as HTML
- Export as PDF (using a library like jsPDF)
- Share via Web Share API on mobile

### 4. **Improved Voice Recognition**
- Add language selection (Spanish, French, etc.)
- Show confidence scores for transcriptions
- Allow users to correct misheard words
- Add custom vocabulary/dictionary for technical terms

### 5. **Editor Enhancements**
- Undo/redo functionality (Ctrl+Z, Ctrl+Y)
- Find and replace
- Markdown syntax highlighting in the editor
- Line numbers
- Split view ratio adjustment (draggable divider)

### 6. **UI Improvements**
- Theme switcher (light/dark/auto)
- Fullscreen mode for distraction-free writing
- Preview-only mode for presentations
- Floating mic button that stays accessible

### 7. **Collaboration Features**
- Generate shareable links to documents
- Real-time collaboration (using WebSockets)
- Version history
- Comments/annotations

### 8. **Mobile Optimization**
- Better touch controls
- Swipe gestures to switch between editor/preview
- Native mobile keyboard integration
- Offline PWA support

**Start with #1 and #2** - they're the easiest to implement and provide immediate value!
