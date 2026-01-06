<script lang="ts">
	import { SpeechRecognitionService } from '../speechRecognition';

	let {
		speechService,
		isListening = $bindable(false),
		onTranscript = null
	}: {
		speechService: SpeechRecognitionService;
		isListening?: boolean;
		onTranscript?: ((text: string, isFinal: boolean) => void) | null;
	} = $props();

	let errorMessage = $state('');

	function toggleListening() {
		if (!speechService.isAvailable()) {
			errorMessage = 'Speech recognition is not available in your browser';
			return;
		}

		if (isListening) {
			speechService.stop();
			isListening = false;
		} else {
			try {
				speechService.start();
				isListening = true;
				errorMessage = '';
			} catch (error: any) {
				errorMessage = error.message || 'Failed to start speech recognition';
				isListening = false;
			}
		}
	}

	function handleKeyDown(e: KeyboardEvent) {
		if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
			e.preventDefault();
			toggleListening();
		}
	}

	$effect(() => {
		if (speechService) {
			speechService.onResult((result) => {
				if (onTranscript) {
					onTranscript(result.transcript, result.isFinal);
				}
			});

			speechService.onError((error) => {
				errorMessage = `Speech recognition error: ${error}`;
				isListening = false;
			});
		}

		return () => {
			if (speechService) {
				speechService.stop();
			}
		};
	});

	$effect(() => {
		window.addEventListener('keydown', handleKeyDown);
		return () => {
			window.removeEventListener('keydown', handleKeyDown);
		};
	});
</script>

<div class="flex flex-col items-center gap-2">
	<button
		type="button"
		onclick={toggleListening}
		class="btn btn-circle btn-lg {isListening ? 'btn-error animate-pulse' : 'btn-primary'}"
		title={isListening ? 'Stop listening (Ctrl+K / Cmd+K)' : 'Start listening (Ctrl+K / Cmd+K)'}
	>
		{#if isListening}
			<svg
				xmlns="http://www.w3.org/2000/svg"
				class="h-8 w-8"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
				/>
			</svg>
		{:else}
			<svg
				xmlns="http://www.w3.org/2000/svg"
				class="h-8 w-8"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
				/>
			</svg>
		{/if}
	</button>
	<p class="text-sm text-base-content/70">
		{isListening ? 'Listening...' : 'Click to start'}
	</p>
	{#if errorMessage}
		<div class="alert alert-error alert-sm">
			<span>{errorMessage}</span>
		</div>
	{/if}
	{#if !speechService.isAvailable()}
		<div class="alert alert-warning alert-sm">
			<span>Speech recognition not available. Please use Chrome, Edge, or Safari.</span>
		</div>
	{/if}
</div>
