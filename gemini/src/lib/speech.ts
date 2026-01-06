// src/lib/speech.ts
import { writable } from 'svelte/store';

export const transcript = writable('');
export const listening = writable(false);

let recognition: SpeechRecognition | null = null;

if (typeof window !== 'undefined') {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => {
      listening.set(true);
    };

    recognition.onend = () => {
      listening.set(false);
    };

    recognition.onresult = (event) => {
      let finalTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          finalTranscript += result[0].transcript;
        }
      }
      if (finalTranscript) {
        transcript.set(finalTranscript);
      }
    };
  }
}

export function start() {
  if (recognition) {
    recognition.start();
  }
}

export function stop() {
  if (recognition) {
    recognition.stop();
  }
}
