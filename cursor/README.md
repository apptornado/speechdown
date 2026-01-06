# Voice Markdown Editor

A proof-of-concept SvelteKit 5 application that enables real-time voice dictation into a markdown editor with live preview and voice-triggered formatting commands.

## 🎯 Features

### Core Functionality
- 🎤 **Real-time Voice Dictation** - Uses Web Speech API for live speech-to-text transcription
- 📝 **Live Markdown Editor** - Side-by-side editor and preview with real-time rendering
- 🎨 **Modern UI** - Built with DaisyUI and Tailwind CSS for a clean, responsive interface
- ⌨️ **Keyboard Shortcuts** - Quick toggle dictation with `Ctrl+K` / `Cmd+K`
- 📊 **Live Statistics** - Real-time word count, character count, and line count
- 🗣️ **Voice Commands** - Trigger markdown formatting through natural speech

### Voice Commands
- **`header [text]`** - Inserts a markdown header (`# text`) at the current line
- **`bold [text]`** - Wraps text in bold markdown (`**text**`) at cursor position

### Visual Feedback
- Pulsing microphone button when actively listening
- Live transcription preview showing interim results
- Smooth animations for UI interactions
- Error alerts for unsupported browsers or API errors

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm/yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cursor
```

2. Install dependencies:
```bash
pnpm install
```

3. Start the development server:
```bash
pnpm dev
```

4. Open your browser to the URL shown (typically `http://localhost:5173`)

### Building for Production

```bash
pnpm build
pnpm preview
```

## 🏗️ Project Structure

```
src/
├── lib/
│   ├── components/          # Reusable Svelte components
│   │   ├── Editor.svelte    # Markdown textarea editor
│   │   ├── Preview.svelte   # Live markdown preview
│   │   ├── MicControls.svelte # Microphone controls & status
│   │   └── Stats.svelte     # Statistics display (words, chars, lines)
│   ├── types/               # TypeScript type definitions
│   │   └── speech-recognition.d.ts # Web Speech API types
│   ├── markdownUtils.ts     # Markdown rendering utilities
│   ├── speechRecognition.ts # Speech recognition service wrapper
│   └── voiceCommands.ts     # Voice command processing logic
├── routes/
│   ├── +layout.svelte       # Root layout
│   └── +page.svelte         # Main application page
├── app.css                  # Global styles & Tailwind imports
├── app.d.ts                 # SvelteKit type definitions
└── app.html                 # HTML template
```

## 🛠️ Technologies

- **SvelteKit 5** - Full-stack framework with runes mode
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Component library for Tailwind
- **Marked** - Fast markdown parser and compiler
- **Web Speech API** - Browser-native speech recognition

## 🌐 Browser Compatibility

The Web Speech API is supported in:
- ✅ Chrome/Edge (desktop and mobile)
- ✅ Safari (desktop and mobile)
- ✅ Opera

❌ Firefox does not currently support the Web Speech API.

**Note:** Speech recognition requires a microphone and may require HTTPS in production environments.

## 📖 Usage

### Basic Dictation
1. Click the microphone button (or press `Ctrl+K` / `Cmd+K`) to start listening
2. Speak naturally - your words will appear in the editor
3. Click again (or press the shortcut) to stop listening

### Voice Commands
- Say **"header Introduction"** to create `# Introduction`
- Say **"bold important text"** to create `**important text**`

### Manual Editing
You can type directly in the editor at any time. The preview updates in real-time as you type.

## 🎨 Customization

### Themes
DaisyUI supports multiple themes. Change the theme in `src/app.html`:
```html
<body data-theme="dark"> <!-- or light, cupid, synthwave, etc. -->
```

### Adding Voice Commands
Edit `src/lib/voiceCommands.ts` to add new commands. Follow the existing pattern:
```typescript
{
  pattern: /^your-command\s+(.+)$/i,
  action: (text, currentContent, cursorPosition) => {
    // Your logic here
    return { newContent, newCursorPosition };
  }
}
```

## 🔧 Development

### Type Checking
```bash
pnpm check
```

### Project Scripts
- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm check` - Run Svelte type checking

## 📝 Architecture Decisions

### Modular Design
- **Separation of Concerns**: Speech recognition, markdown processing, and UI are separated into distinct modules
- **Reusable Components**: Each UI element is a standalone component
- **Service Pattern**: Speech recognition wrapped in a service class for easy testing and reuse

### Svelte 5 Runes
The project uses Svelte 5's new runes mode:
- `$state()` for reactive state
- `$props()` for component props
- `$bindable()` for two-way binding
- `$effect()` for side effects

### Type Safety
Full TypeScript coverage with custom type definitions for the Web Speech API to ensure type safety throughout the application.

## 🐛 Known Limitations

1. **Browser Support**: Firefox doesn't support Web Speech API
2. **HTTPS Required**: Speech recognition may require HTTPS in production
3. **Language**: Currently hardcoded to `en-US` (can be modified in `speechRecognition.ts`)
4. **Command Parsing**: Simple regex-based command matching - may need refinement for complex scenarios

## 📄 License

[Add your license here]

---

## 🚀 Further Extensions

Here are some obvious and exciting directions to extend this application:

### Enhanced Voice Commands
- **List Commands**: "bullet point [text]" or "numbered list [text]"
- **Link Commands**: "link [text] to [url]" → `[text](url)`
- **Code Blocks**: "code block [language]" → \`\`\`language\n\`\`\`
- **Italic/Strikethrough**: "italic [text]" or "strikethrough [text]"
- **Multi-level Headers**: "header 2 [text]" → `## text`, "header 3 [text]" → `### text`
- **Blockquotes**: "quote [text]" → `> text`
- **Tables**: "table with columns [col1], [col2], [col3]"

### Advanced Editing Features
- **Undo/Redo**: Full history management for voice and manual edits
- **Cursor Navigation**: "move cursor to [position]" or "go to line [number]"
- **Text Selection**: "select [text]" or "select line"
- **Find & Replace**: "find [text]" or "replace [old] with [new]"
- **Copy/Paste Commands**: "copy selection" or "paste here"

### Multi-language Support
- **Language Detection**: Auto-detect spoken language
- **Multi-language Dictation**: Switch between languages mid-session
- **Translation Commands**: "translate to [language]"

### Export & Sharing
- **Export Formats**: PDF, HTML, DOCX export options
- **Save to Cloud**: Integration with Google Drive, Dropbox, etc.
- **Share Links**: Generate shareable links for documents
- **Version History**: Track changes over time

### Collaboration Features
- **Real-time Collaboration**: Multiple users editing simultaneously
- **Voice Comments**: Add voice annotations to specific sections
- **Change Tracking**: See who made what changes (if multi-user)

### AI Enhancements
- **Grammar Correction**: Auto-correct grammar and spelling
- **Content Suggestions**: AI-powered writing suggestions
- **Summarization**: "summarize this section"
- **Tone Adjustment**: "make this more formal" or "make this casual"
- **Expand/Contract**: "expand this paragraph" or "make this shorter"

### Accessibility Improvements
- **Screen Reader Support**: Enhanced ARIA labels and roles
- **High Contrast Mode**: Additional theme options
- **Font Size Controls**: Adjustable text size
- **Keyboard-only Navigation**: Full keyboard accessibility

### Performance & UX
- **Offline Mode**: Service worker for offline editing
- **Auto-save**: Periodic auto-save to localStorage or backend
- **Session Recovery**: Restore unsaved work after browser crash
- **Customizable Shortcuts**: User-defined keyboard shortcuts
- **Command History**: Show recent voice commands
- **Command Suggestions**: Suggest commands as user types

### Backend Integration
- **User Accounts**: Sign up/login for persistent storage
- **Document Management**: Save, load, and organize multiple documents
- **Search**: Full-text search across all documents
- **Tags & Categories**: Organize documents with tags
- **Templates**: Pre-built markdown templates

### Advanced Speech Features
- **Punctuation Control**: "comma", "period", "question mark" commands
- **Formatting on the Fly**: "new paragraph", "new line"
- **Voice Profiles**: Train the system to recognize your voice better
- **Noise Cancellation**: Filter background noise
- **Multiple Microphones**: Support for multiple input devices

### Analytics & Insights
- **Writing Analytics**: Track words per minute, speaking patterns
- **Productivity Metrics**: Time spent writing, dictation accuracy
- **Usage Statistics**: Most used commands, peak usage times

### Mobile App
- **Progressive Web App (PWA)**: Make it installable on mobile devices
- **Native Mobile Apps**: React Native or Flutter versions
- **Mobile-optimized UI**: Touch-friendly controls and gestures

### Integration Ecosystem
- **Git Integration**: Commit markdown files directly to Git
- **CMS Integration**: Publish to WordPress, Ghost, etc.
- **Note-taking Apps**: Sync with Notion, Obsidian, Roam Research
- **Email Integration**: Send markdown as formatted email
- **Slack/Discord**: Share formatted content to chat platforms

### Advanced Markdown Features
- **Math Support**: LaTeX math equations with voice input
- **Diagrams**: "create flowchart" or "mermaid diagram"
- **Embedded Media**: "insert image [url]" or "embed video [url]"
- **Footnotes**: "add footnote [text]"
- **Table of Contents**: Auto-generate TOC from headers

### Voice UI Improvements
- **Voice Feedback**: Audio confirmation of commands
- **Command Help**: "what commands are available?"
- **Error Recovery**: "undo that" or "cancel last command"
- **Confirmation Prompts**: "did you mean [interpretation]?"

These extensions would transform this proof-of-concept into a full-featured voice-powered writing platform suitable for professional use.
