<script lang="ts">
	let {
		isListening,
		isSupported,
		onStart,
		onStop
	}: {
		isListening: boolean;
		isSupported: boolean;
		onStart: () => void;
		onStop: () => void;
	} = $props();

	function handleToggle() {
		if (isListening) {
			onStop();
		} else {
			onStart();
		}
	}
</script>

<div class="flex items-center gap-4">
	{#if !isSupported}
		<div class="alert alert-warning">
			<span>Speech recognition is not supported in your browser</span>
		</div>
	{:else}
		<button
			onclick={handleToggle}
			class="btn btn-circle btn-lg relative"
			class:btn-error={isListening}
			class:btn-primary={!isListening}
		>
			{#if isListening}
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					stroke-width="1.5"
					stroke="currentColor"
					class="w-8 h-8 animate-pulse"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"
					/>
				</svg>
				<span class="absolute -top-1 -right-1 flex h-4 w-4">
					<span
						class="animate-ping absolute inline-flex h-full w-full rounded-full bg-error opacity-75"
					></span>
					<span class="relative inline-flex rounded-full h-4 w-4 bg-error"></span>
				</span>
			{:else}
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					stroke-width="1.5"
					stroke="currentColor"
					class="w-8 h-8"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"
					/>
				</svg>
			{/if}
		</button>

		<div class="flex flex-col">
			<span class="font-semibold">
				{isListening ? 'Listening...' : 'Click to Start'}
			</span>
			<span class="text-sm text-base-content/70">
				{isListening ? 'Click to stop dictation' : 'Press Space to toggle'}
			</span>
		</div>

		{#if isListening}
			<div class="badge badge-error gap-2">
				<span class="w-2 h-2 bg-white rounded-full animate-pulse"></span>
				RECORDING
			</div>
		{/if}
	{/if}
</div>
