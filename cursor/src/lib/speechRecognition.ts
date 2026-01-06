export interface SpeechRecognitionResult {
	transcript: string;
	isFinal: boolean;
}

export type SpeechRecognitionCallback = (result: SpeechRecognitionResult) => void;
export type SpeechRecognitionErrorCallback = (error: string) => void;

export class SpeechRecognitionService {
	private recognition: any = null;
	private isListening = false;
	private onResultCallback: SpeechRecognitionCallback | null = null;
	private onErrorCallback: SpeechRecognitionErrorCallback | null = null;

	constructor() {
		if (typeof window !== 'undefined') {
			const SpeechRecognition =
				window.SpeechRecognition || (window as any).webkitSpeechRecognition;

			if (SpeechRecognition) {
				this.recognition = new SpeechRecognition();
				this.recognition.continuous = true;
				this.recognition.interimResults = true;
				this.recognition.lang = 'en-US';

				this.recognition.onresult = (event: any) => {
					let interimTranscript = '';
					let finalTranscript = '';

					for (let i = event.resultIndex; i < event.results.length; i++) {
						const transcript = event.results[i][0].transcript;
						if (event.results[i].isFinal) {
							finalTranscript += transcript + ' ';
						} else {
							interimTranscript += transcript;
						}
					}

					if (this.onResultCallback) {
						this.onResultCallback({
							transcript: finalTranscript || interimTranscript,
							isFinal: !!finalTranscript
						});
					}
				};

				this.recognition.onerror = (event: any) => {
					if (this.onErrorCallback) {
						this.onErrorCallback(event.error || 'Unknown error');
					}
				};

				this.recognition.onend = () => {
					this.isListening = false;
				};
			}
		}
	}

	isAvailable(): boolean {
		return this.recognition !== null;
	}

	start(): void {
		if (!this.recognition) {
			throw new Error('Speech recognition is not available');
		}
		if (!this.isListening) {
			this.recognition.start();
			this.isListening = true;
		}
	}

	stop(): void {
		if (this.recognition && this.isListening) {
			this.recognition.stop();
			this.isListening = false;
		}
	}

	getListeningState(): boolean {
		return this.isListening;
	}

	onResult(callback: SpeechRecognitionCallback): void {
		this.onResultCallback = callback;
	}

	onError(callback: SpeechRecognitionErrorCallback): void {
		this.onErrorCallback = callback;
	}

	destroy(): void {
		if (this.recognition && this.isListening) {
			this.recognition.stop();
		}
		this.recognition = null;
		this.onResultCallback = null;
		this.onErrorCallback = null;
	}
}
