<script lang="ts">
  import Editor from '$lib/components/Editor.svelte';
  import Preview from '$lib/components/Preview.svelte';
  import MicControls from '$lib/components/MicControls.svelte';
  import { transcript, listening, start, stop } from '$lib/speech';
  import { onMount } from 'svelte';

  let content = $state('');
  let wordCount = $derived(content.trim() ? content.trim().split(/\s+/).length : 0);

  // Subscribe to transcript updates
  $effect(() => {
    const unsubscribe = transcript.subscribe(value => {
      if (value) {
        processTranscript(value);
      }
    });
    return unsubscribe;
  });

  function processTranscript(text: string) {
    const lower = text.toLowerCase().trim();
    
    // Command: "header" -> prepend # to current line or start
    if (lower === 'header') {
      const lines = content.split('\n');
      if (lines.length > 0) {
        lines[lines.length - 1] = '# ' + lines[lines.length - 1];
        content = lines.join('\n');
      } else {
        content = '# ';
      }
    } 
    // Command: "bold [text]"
    else if (lower.startsWith('bold ')) {
      const phrase = text.slice(5).trim();
      content += ` **${phrase}** `;
    } 
    // Regular dictation
    else {
      content += text + ' ';
    }
    
    // Reset transcript in store to avoid re-processing
    transcript.set('');
  }

  function handleKeydown(event: KeyboardEvent) {
    // Ctrl + M to toggle dictation
    if (event.ctrlKey && event.key === 'm') {
      event.preventDefault();
      if ($listening) {
        stop();
      } else {
        start();
      }
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="container mx-auto p-4 flex flex-col h-screen">
  <header class="flex justify-between items-center mb-6">
    <div>
      <h1 class="text-3xl font-extrabold text-primary">Voice Markdown</h1>
      <p class="text-sm opacity-70">SvelteKit 5 + Web Speech API</p>
    </div>
    
    <div class="stats shadow bg-base-200">
      <div class="stat py-2 px-4">
        <div class="stat-title text-xs">Words</div>
        <div class="stat-value text-lg">{wordCount}</div>
      </div>
    </div>
  </header>
  
  <div class="bg-base-100 rounded-xl shadow-lg p-4 mb-6 flex items-center justify-between border border-base-200">
    <MicControls listening={$listening} onStart={start} onStop={stop} />
    <div class="text-xs opacity-50 hidden md:block">
      Tip: Say "header" or "bold [text]". Press <kbd class="kbd kbd-sm">Ctrl</kbd>+<kbd class="kbd kbd-sm">M</kbd> to toggle mic.
    </div>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 flex-grow overflow-hidden pb-4">
    <div class="flex flex-col h-full">
      <div class="flex items-center justify-between mb-2">
        <h2 class="text-sm font-bold uppercase tracking-wider opacity-60">Editor</h2>
      </div>
      <div class="flex-grow">
        <Editor bind:value={content} />
      </div>
    </div>
    
    <div class="flex flex-col h-full">
      <div class="flex items-center justify-between mb-2">
        <h2 class="text-sm font-bold uppercase tracking-wider opacity-60">Live Preview</h2>
      </div>
      <div class="flex-grow">
        <Preview value={content} />
      </div>
    </div>
  </div>
</div>

<style>
  :global(body) {
    overflow: hidden;
  }
</style>
