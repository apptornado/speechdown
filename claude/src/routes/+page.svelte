<script lang="ts">
	import { onMount } from 'svelte';
	import Editor from '$lib/components/Editor.svelte';
	import Preview from '$lib/components/Preview.svelte';
	import MicControls from '$lib/components/MicControls.svelte';
	import {
		speechRecognitionService,
		parseVoiceCommand,
		type SpeechRecognitionResult
	} from '$lib/utils/speechRecognition';
	import { insertHeader, insertBold } from '$lib/utils/markdownProcessor';

	let markdownText = $state('# Welcome to Voice Markdown Editor\n\nStart typing or use voice dictation to create your markdown document.\n\n## Voice Commands\n\n- Say "header" to add a # to the current line\n- Say "bold [text]" to add bold formatting\n\nTry it out!');
	let isListening = $state(false);
	let isSupported = $state(false);
	let cursorPosition = $state(0);
	let editorComponent: any;
	let interimTranscript = $state('');

	onMount(() => {
		isSupported = speechRecognitionService.isSupported();
	});

	function handleStart() {
		speechRecognitionService.start(
			(result: SpeechRecognitionResult) => {
				if (result.isFinal) {
					handleFinalTranscript(result.transcript);
					interimTranscript = '';
				} else {
					interimTranscript = result.transcript;
				}
			},
			(error: string) => {
				console.error('Speech recognition error:', error);
				isListening = false;
			}
		);
		isListening = true;
	}

	function handleStop() {
		speechRecognitionService.stop();
		isListening = false;
		interimTranscript = '';
	}

	function handleFinalTranscript(transcript: string) {
		const command = parseVoiceCommand(transcript);

		if (command.type === 'header') {
			const result = insertHeader(markdownText, cursorPosition);
			markdownText = result.text;
			setTimeout(() => {
				editorComponent?.setCursorPosition(result.newPosition);
			}, 0);
		} else if (command.type === 'bold' && command.text) {
			const result = insertBold(markdownText, cursorPosition, command.text);
			markdownText = result.text;
			setTimeout(() => {
				editorComponent?.setCursorPosition(result.newPosition);
			}, 0);
		} else {
			// Regular dictation - insert text at cursor position
			const before = markdownText.substring(0, cursorPosition);
			const after = markdownText.substring(cursorPosition);
			const textToInsert = (before.endsWith(' ') || before.endsWith('\n') || before === '' ? '' : ' ') + transcript;
			markdownText = before + textToInsert + after;
			const newPosition = cursorPosition + textToInsert.length;
			setTimeout(() => {
				editorComponent?.setCursorPosition(newPosition);
			}, 0);
		}
	}

	function handleKeyDown(event: KeyboardEvent) {
		// Ctrl+Space or Cmd+Space to toggle dictation
		if (event.code === 'Space' && (event.ctrlKey || event.metaKey)) {
			event.preventDefault();
			if (isListening) {
				handleStop();
			} else {
				handleStart();
			}
		}
	}
</script>

<svelte:window onkeydown={handleKeyDown} />

<div class="min-h-screen bg-base-100">
	<div class="container mx-auto p-4 h-screen flex flex-col">
		<header class="mb-6">
			<h1 class="text-4xl font-bold mb-2">Voice Markdown Editor</h1>
			<p class="text-base-content/70">Real-time voice dictation with markdown preview</p>
		</header>

		<div class="mb-4">
			<MicControls {isListening} {isSupported} onStart={handleStart} onStop={handleStop} />
		</div>

		{#if interimTranscript}
			<div class="alert alert-info mb-4">
				<span class="text-sm">Transcribing: {interimTranscript}</span>
			</div>
		{/if}

		<div class="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 overflow-hidden">
			<div class="card bg-base-200 shadow-xl">
				<div class="card-body p-4 h-full">
					<h2 class="card-title text-lg mb-2">Editor</h2>
					<Editor bind:this={editorComponent} bind:value={markdownText} bind:cursorPosition />
				</div>
			</div>

			<div class="card bg-base-200 shadow-xl">
				<div class="card-body p-4 h-full overflow-hidden">
					<h2 class="card-title text-lg mb-2">Preview</h2>
					<Preview markdown={markdownText} />
				</div>
			</div>
		</div>

		<footer class="mt-4 text-center text-sm text-base-content/50">
			<p>Built with SvelteKit 5 • DaisyUI • Web Speech API</p>
		</footer>
	</div>
</div>