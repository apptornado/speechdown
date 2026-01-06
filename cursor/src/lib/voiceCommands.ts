export interface VoiceCommand {
	pattern: RegExp;
	action: (text: string, currentContent: string, cursorPosition: number) => {
		newContent: string;
		newCursorPosition: number;
	};
}

const commands: VoiceCommand[] = [
	{
		pattern: /^header\s+(.+)$/i,
		action: (text, currentContent, cursorPosition) => {
			const match = text.match(/^header\s+(.+)$/i);
			if (match) {
				const headerText = match[1].trim();
				const lines = currentContent.split('\n');
				const beforeCursor = currentContent.substring(0, cursorPosition);
				const currentLineIndex = beforeCursor.split('\n').length - 1;
				
				// Replace current line with header
				lines[currentLineIndex] = `# ${headerText}`;
				const newContent = lines.join('\n');
				
				// Calculate new cursor position
				const linesBefore = lines.slice(0, currentLineIndex);
				const newCursorPosition = linesBefore.join('\n').length + (linesBefore.length > 0 ? 1 : 0) + lines[currentLineIndex].length;
				
				return { newContent, newCursorPosition };
			}
			return { newContent: currentContent, newCursorPosition: cursorPosition };
		}
	},
	{
		pattern: /^bold\s+(.+)$/i,
		action: (text, currentContent, cursorPosition) => {
			const match = text.match(/^bold\s+(.+)$/i);
			if (match) {
				const boldText = match[1].trim();
				const beforeCursor = currentContent.substring(0, cursorPosition);
				const afterCursor = currentContent.substring(cursorPosition);
				const newContent = beforeCursor + `**${boldText}**` + afterCursor;
				const newCursorPosition = cursorPosition + boldText.length + 4;
				return { newContent, newCursorPosition };
			}
			return { newContent: currentContent, newCursorPosition: cursorPosition };
		}
	}
];

export function processVoiceCommand(
	text: string,
	currentContent: string,
	cursorPosition: number
): { newContent: string; newCursorPosition: number; commandMatched: boolean } {
	const trimmedText = text.trim().toLowerCase();
	for (const command of commands) {
		if (command.pattern.test(trimmedText)) {
			const result = command.action(text.trim(), currentContent, cursorPosition);
			return { ...result, commandMatched: true };
		}
	}
	return { newContent: currentContent, newCursorPosition: cursorPosition, commandMatched: false };
}
