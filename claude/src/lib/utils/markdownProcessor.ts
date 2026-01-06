import { marked } from 'marked';

export function renderMarkdown(markdown: string): string {
	try {
		return marked(markdown) as string;
	} catch (error) {
		console.error('Error rendering markdown:', error);
		return '';
	}
}

export function insertHeader(text: string, cursorPosition: number): { text: string; newPosition: number } {
	const lines = text.split('\n');
	let currentPos = 0;
	let lineIndex = 0;

	// Find which line the cursor is on
	for (let i = 0; i < lines.length; i++) {
		const lineLength = lines[i].length + 1; // +1 for newline
		if (currentPos + lineLength > cursorPosition) {
			lineIndex = i;
			break;
		}
		currentPos += lineLength;
	}

	// Insert # at the start of the line if it doesn't already have one
	if (!lines[lineIndex].startsWith('#')) {
		lines[lineIndex] = '# ' + lines[lineIndex];
	}

	const newText = lines.join('\n');
	const newPosition = cursorPosition + 2; // Move cursor after "# "

	return { text: newText, newPosition };
}

export function insertBold(text: string, cursorPosition: number, boldText: string): { text: string; newPosition: number } {
	const before = text.substring(0, cursorPosition);
	const after = text.substring(cursorPosition);
	const formattedText = `**${boldText}**`;
	const newText = before + formattedText + after;
	const newPosition = cursorPosition + formattedText.length;

	return { text: newText, newPosition };
}

export function getWordCount(text: string): number {
	return text.trim().split(/\s+/).filter(word => word.length > 0).length;
}

export function getCharCount(text: string): number {
	return text.length;
}
