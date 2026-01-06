<script lang="ts">
	import { getWordCount, getCharCount } from '$lib/utils/markdownProcessor';

	let {
		value = $bindable(''),
		cursorPosition = $bindable(0),
		onCursorChange
	}: {
		value: string;
		cursorPosition?: number;
		onCursorChange?: (position: number) => void;
	} = $props();

	let textareaElement: HTMLTextAreaElement;

	function handleInput(event: Event) {
		const target = event.target as HTMLTextAreaElement;
		value = target.value;
		updateCursorPosition();
	}

	function handleClick() {
		updateCursorPosition();
	}

	function handleKeyUp() {
		updateCursorPosition();
	}

	function updateCursorPosition() {
		if (textareaElement) {
			cursorPosition = textareaElement.selectionStart;
			onCursorChange?.(cursorPosition);
		}
	}

	export function setCursorPosition(position: number) {
		if (textareaElement) {
			textareaElement.selectionStart = position;
			textareaElement.selectionEnd = position;
			textareaElement.focus();
			cursorPosition = position;
		}
	}

	const wordCount = $derived(getWordCount(value));
	const charCount = $derived(getCharCount(value));
</script>

<div class="flex flex-col h-full">
	<div class="flex-1 relative">
		<textarea
			bind:this={textareaElement}
			bind:value
			oninput={handleInput}
			onclick={handleClick}
			onkeyup={handleKeyUp}
			class="textarea textarea-bordered w-full h-full resize-none font-mono text-base"
			placeholder="Start typing or use voice dictation..."
		></textarea>
	</div>
	<div class="flex gap-4 p-2 text-sm text-base-content/70">
		<span>{wordCount} words</span>
		<span>{charCount} characters</span>
	</div>
</div>
