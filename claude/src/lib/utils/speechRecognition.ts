export interface SpeechRecognitionResult {
	transcript: string;
	isFinal: boolean;
}

export interface VoiceCommand {
	type: 'header' | 'bold' | 'none';
	text?: string;
}

export type SpeechRecognitionCallback = (result: SpeechRecognitionResult) => void;

class SpeechRecognitionService {
	private recognition: SpeechRecognition | null = null;
	private isListening = false;

	constructor() {
		if (typeof window !== 'undefined') {
			const SpeechRecognitionAPI =
				(window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
			if (SpeechRecognitionAPI) {
				this.recognition = new SpeechRecognitionAPI();
				this.setupRecognition();
			}
		}
	}

	private setupRecognition() {
		if (!this.recognition) return;

		this.recognition.continuous = true;
		this.recognition.interimResults = true;
		this.recognition.lang = 'en-US';
	}

	isSupported(): boolean {
		return this.recognition !== null;
	}

	start(onResult: SpeechRecognitionCallback, onError?: (error: string) => void) {
		if (!this.recognition) {
			onError?.('Speech recognition not supported');
			return;
		}

		if (this.isListening) return;

		this.recognition.onresult = (event: SpeechRecognitionEvent) => {
			const last = event.results.length - 1;
			const result = event.results[last];
			const transcript = result[0].transcript;

			onResult({
				transcript,
				isFinal: result.isFinal
			});
		};

		this.recognition.onerror = (event: any) => {
			onError?.(event.error);
		};

		this.recognition.onend = () => {
			this.isListening = false;
		};

		this.recognition.start();
		this.isListening = true;
	}

	stop() {
		if (this.recognition && this.isListening) {
			this.recognition.stop();
			this.isListening = false;
		}
	}

	getListeningState(): boolean {
		return this.isListening;
	}
}

export function parseVoiceCommand(text: string): VoiceCommand {
	const lowerText = text.toLowerCase().trim();

	// Check for "header" command
	if (lowerText === 'header' || lowerText.includes('header')) {
		return { type: 'header' };
	}

	// Check for "bold [text]" command
	const boldMatch = lowerText.match(/bold\s+(.+)/);
	if (boldMatch) {
		return { type: 'bold', text: boldMatch[1] };
	}

	return { type: 'none' };
}

export const speechRecognitionService = new SpeechRecognitionService();
