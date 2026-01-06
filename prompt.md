# Initial prompt

```
**Project Goal:** Build a proof-of-concept SvelteKit 5 app using DaisyUI that allows real-time voice dictation into a markdown editor.

**Technical Requirements:**

1. **Framework & Tooling**
   
   - Use **SvelteKit 5** as the framework.
   
   - Use **Vite** as the bundler and **pnpm** as the package manager.
   
   - TypeScript throughout the project.

2. **UI**
   
   - Use **DaisyUI** components for buttons, panels, and layout.
   
   - Clean, responsive layout. Side-by-side markdown editor + live preview is ideal.
   
   - Visual feedback when listening (e.g., mic icon glowing).

3. **Markdown Editor**
   
   - Main editor area shows live markdown text.
   
   - Real-time preview of markdown rendered alongside (use a small markdown library, e.g., `marked` or `markdown-it`).

4. **Speech-to-Text**
   
   - Use **Web Speech API** (`SpeechRecognition`) for live dictation.
   
   - Start/Stop buttons to control recording.
   
   - Insert dictated text into the markdown editor as it comes in.

5. **“Wow” Feature**: Voice-triggered markdown formatting
   
   - Simple commands:
     
     - Say “header” → insert `#` at the start of the current line.
     
     - Say “bold [text]” → wrap `[text]` in `** **`.
   
   - Can be minimal but should demonstrate interactive voice commands.

6. **Project Structure / Best Practices**
   
   - Break out reusable logic (e.g., speech recognition setup, markdown processing) into separate TypeScript files in `src/lib`.
   
   - Avoid putting all code in routes or single Svelte files.
   
   - Components should be modular: `Editor.svelte`, `Preview.svelte`, `MicControls.svelte`, etc.
   
   - Keep routing minimal (e.g., a single `/` route for the PoC).

7. **Extras (Optional but nice)**
   
   - Keyboard shortcuts to start/stop dictation.
   
   - Small animation for live transcription (letters appearing one by one).
   
   - Word count or live stats somewhere in the UI.

**Deliverables:**

- Fully functional SvelteKit app running with `pnpm dev`.

- Clear, modular project structure with reusable library code.

- Markdown editor + live preview + working speech-to-text + voice-triggered header/bold commands.

- Minimal styling beyond DaisyUI defaults is fine; focus is on functionality.
```

## Follow-up after done

```
Create a README.md from what you did. End it off with obvious further extensions to this app.
```
