<script lang="ts">
	import { onMount } from 'svelte';
	import Editor from '../lib/components/Editor.svelte';
	import Preview from '../lib/components/Preview.svelte';
	import MicControls from '../lib/components/MicControls.svelte';
	import Stats from '../lib/components/Stats.svelte';
	import { SpeechRecognitionService } from '../lib/speechRecognition';
	import { processVoiceCommand } from '../lib/voiceCommands';

	let editorComponent: Editor;
	let content = $state('');
	let speechService = $state<SpeechRecognitionService | null>(null);
	let isListening = $state(false);
	let liveTranscript = $state('');
	let showTranscript = $state(false);

	onMount(() => {
		speechService = new SpeechRecognitionService();
	});

	function handleTranscript(text: string, isFinal: boolean) {
		if (isFinal) {
			// Process voice commands
			const cursorPos = editorComponent.getCursorPosition();
			const result = processVoiceCommand(text, content, cursorPos);

			if (result.commandMatched) {
				editorComponent.set(result.newContent, result.newCursorPosition);
				showTranscript = false;
				liveTranscript = '';
			} else {
				// Insert regular text
				editorComponent.insert(text + ' ');
				showTranscript = false;
				liveTranscript = '';
			}
		} else {
			// Show interim results
			liveTranscript = text;
			showTranscript = true;
		}
	}

</script>

<div class="min-h-screen bg-base-200 p-4">
	<div class="container mx-auto max-w-7xl">
		<div class="mb-6">
			<h1 class="text-4xl font-bold text-center mb-2">Voice Markdown Editor</h1>
			<p class="text-center text-base-content/70">
				Real-time voice dictation with markdown formatting commands
			</p>
		</div>

		<div class="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-4">
			<!-- Controls and Stats -->
			<div class="lg:col-span-2 flex flex-col gap-4">
				<div class="card bg-base-100 shadow-xl">
					<div class="card-body items-center">
						{#if speechService}
							<MicControls
								{speechService}
								bind:isListening
								onTranscript={handleTranscript}
							/>
						{/if}
					</div>
				</div>
				<Stats {content} />
			</div>

			<!-- Editor and Preview -->
			<div class="lg:col-span-10 grid grid-cols-1 lg:grid-cols-2 gap-4">
				<!-- Editor Panel -->
				<div class="card bg-base-100 shadow-xl">
					<div class="card-body">
						<h2 class="card-title">Editor</h2>
						<div class="h-[600px]">
							<Editor
								bind:this={editorComponent}
								bind:content
							/>
						</div>
						{#if showTranscript && liveTranscript}
							<div class="alert alert-info mt-2 animate-fade-in">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 24 24"
									class="stroke-current shrink-0 w-6 h-6"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
									></path>
								</svg>
								<span class="italic animate-pulse">Listening: {liveTranscript}</span>
							</div>
						{/if}
					</div>
				</div>

				<!-- Preview Panel -->
				<div class="card bg-base-100 shadow-xl">
					<div class="card-body">
						<h2 class="card-title">Preview</h2>
						<div class="h-[600px] border border-base-300 rounded-lg">
							<Preview {content} />
						</div>
					</div>
				</div>
			</div>
		</div>

		<!-- Voice Commands Help -->
		<div class="card bg-base-100 shadow-xl">
			<div class="card-body">
				<h2 class="card-title">Voice Commands</h2>
				<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<h3 class="font-semibold mb-2">Formatting Commands</h3>
						<ul class="list-disc list-inside space-y-1 text-sm">
							<li><code class="bg-base-200 px-1 rounded">header [text]</code> - Insert a header</li>
							<li><code class="bg-base-200 px-1 rounded">bold [text]</code> - Make text bold</li>
						</ul>
					</div>
					<div>
						<h3 class="font-semibold mb-2">Keyboard Shortcuts</h3>
						<ul class="list-disc list-inside space-y-1 text-sm">
							<li><code class="bg-base-200 px-1 rounded">Ctrl+K</code> or <code class="bg-base-200 px-1 rounded">Cmd+K</code> - Toggle voice dictation</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>
