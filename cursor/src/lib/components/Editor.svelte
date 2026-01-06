<script lang="ts">
	let { content = $bindable('') }: { content?: string } = $props();
	let cursorPosition = $state(0);

	let textarea: HTMLTextAreaElement;

	function handleInput(e: Event) {
		const target = e.target as HTMLTextAreaElement;
		content = target.value;
		cursorPosition = target.selectionStart;
	}

	function handleKeyDown(e: KeyboardEvent) {
		cursorPosition = (e.target as HTMLTextAreaElement).selectionStart;
	}

	function handleClick() {
		cursorPosition = textarea.selectionStart;
	}

	function insertText(text: string, position?: number) {
		const pos = position ?? cursorPosition;
		const before = content.substring(0, pos);
		const after = content.substring(pos);
		content = before + text + after;
		cursorPosition = pos + text.length;
		
		// Update textarea selection
		setTimeout(() => {
			textarea.setSelectionRange(cursorPosition, cursorPosition);
			textarea.focus();
		}, 0);
	}

	function setContent(newContent: string, newCursorPosition: number) {
		content = newContent;
		cursorPosition = newCursorPosition;
		setTimeout(() => {
			textarea.setSelectionRange(cursorPosition, cursorPosition);
			textarea.focus();
		}, 0);
	}

	// Expose methods for parent component
	export function insert(text: string) {
		insertText(text);
	}

	export function set(newContent: string, newCursorPosition: number) {
		setContent(newContent, newCursorPosition);
	}

	export function getCursorPosition(): number {
		return textarea?.selectionStart ?? cursorPosition;
	}
</script>

<textarea
	bind:this={textarea}
	bind:value={content}
	oninput={handleInput}
	onkeydown={handleKeyDown}
	onclick={handleClick}
	class="textarea textarea-bordered w-full h-full font-mono text-base resize-none focus:outline-none focus:ring-2 focus:ring-primary"
	placeholder="Start typing or use voice dictation..."
></textarea>
