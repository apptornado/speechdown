import { marked } from 'marked';

export function renderMarkdown(markdown: string): string {
	return marked.parse(markdown) as string;
}

export function countWords(text: string): number {
	return text.trim().split(/\s+/).filter((word) => word.length > 0).length;
}

export function countCharacters(text: string): number {
	return text.length;
}

export function countLines(text: string): number {
	return text.split('\n').length;
}
