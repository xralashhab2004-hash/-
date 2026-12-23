export interface SpeakOptions {
  text: string;
  audioUrl?: string;
  rate?: number; // 1.0 normal, 0.72 slow
  accent?: 'en-US' | 'en-GB';
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

let activeAudio: HTMLAudioElement | null = null;
let sequenceCancelled = false;

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopAllSpeech(): void {
  sequenceCancelled = true;
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

function pickBestEnglishVoice(accent: 'en-US' | 'en-GB'): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const exactLocale = voices.filter(
    (v) => v.lang.toLowerCase().replace('_', '-') === accent.toLowerCase()
  );
  const preferredKeywords = ['natural', 'neural', 'google', 'samantha', 'daniel', 'serena', 'karen', 'moira', 'aaron', 'alex'];

  const matchByKeyword = (list: SpeechSynthesisVoice[]) =>
    list.find((v) =>
      preferredKeywords.some((kw) => v.name.toLowerCase().includes(kw))
    );

  return (
    matchByKeyword(exactLocale) ||
    exactLocale[0] ||
    matchByKeyword(voices.filter((v) => v.lang.toLowerCase().startsWith('en'))) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
    null
  );
}

/**
 * Plays recorded audio when `audioUrl` is supplied; otherwise uses Web Speech API.
 * Designed so real MP3/WAV files can be dropped into expressions/dialogues later without UI changes.
 */
export function speakText({
  text,
  audioUrl,
  rate = 1,
  accent = 'en-US',
  onStart,
  onEnd,
  onError,
}: SpeakOptions): void {
  stopAllSpeech();
  sequenceCancelled = false;

  if (audioUrl) {
    const audio = new Audio(audioUrl);
    audio.playbackRate = rate;
    activeAudio = audio;
    audio.onplay = () => onStart?.();
    audio.onended = () => {
      activeAudio = null;
      onEnd?.();
    };
    audio.onerror = () => {
      activeAudio = null;
      // Fallback to Web Speech API if custom audio URL fails
      speakWithSynthesis(text, rate, accent, onStart, onEnd, onError);
    };
    audio.play().catch(() => {
      speakWithSynthesis(text, rate, accent, onStart, onEnd, onError);
    });
    return;
  }

  speakWithSynthesis(text, rate, accent, onStart, onEnd, onError);
}

function speakWithSynthesis(
  text: string,
  rate: number,
  accent: 'en-US' | 'en-GB',
  onStart?: () => void,
  onEnd?: () => void,
  onError?: () => void
): void {
  if (!isSpeechSupported()) {
    onError?.();
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = accent;
  utterance.rate = rate;
  utterance.pitch = 1;

  const voice = pickBestEnglishVoice(accent);
  if (voice) {
    utterance.voice = voice;
  }

  utterance.onstart = () => onStart?.();
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onError?.();

  // Small timeout prevents Safari/Chrome cancel-then-speak race condition
  window.setTimeout(() => {
    if (!sequenceCancelled) {
      window.speechSynthesis.speak(utterance);
    }
  }, 40);
}

export async function speakConversationSequence(
  lines: { id: string; english: string; audioUrl?: string }[],
  options: {
    accent?: 'en-US' | 'en-GB';
    rate?: number;
    onLineChange: (lineId: string | null) => void;
    onComplete?: () => void;
  }
): Promise<void> {
  stopAllSpeech();
  sequenceCancelled = false;

  for (const line of lines) {
    if (sequenceCancelled) break;
    options.onLineChange(line.id);

    await new Promise<void>((resolve) => {
      speakOnePromise(line.english, line.audioUrl, options.rate ?? 1, options.accent ?? 'en-US').then(
        () => resolve()
      );
    });

    if (sequenceCancelled) break;
    await new Promise((r) => window.setTimeout(r, 320));
  }

  options.onLineChange(null);
  options.onComplete?.();
}

function speakOnePromise(
  text: string,
  audioUrl: string | undefined,
  rate: number,
  accent: 'en-US' | 'en-GB'
): Promise<void> {
  return new Promise((resolve) => {
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.playbackRate = rate;
      activeAudio = audio;
      audio.onended = () => {
        activeAudio = null;
        resolve();
      };
      audio.onerror = () => {
        activeAudio = null;
        speakSynthPromise(text, rate, accent).then(resolve);
      };
      audio.play().catch(() => {
        speakSynthPromise(text, rate, accent).then(resolve);
      });
      return;
    }

    speakSynthPromise(text, rate, accent).then(resolve);
  });
}

function speakSynthPromise(
  text: string,
  rate: number,
  accent: 'en-US' | 'en-GB'
): Promise<void> {
  return new Promise((resolve) => {
    if (!isSpeechSupported() || sequenceCancelled) {
      resolve();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = accent;
    utterance.rate = rate;
    const voice = pickBestEnglishVoice(accent);
    if (voice) utterance.voice = voice;
    utterance.onend = () => resolve();
    utterance.onerror = () => resolve();
    window.speechSynthesis.speak(utterance);
  });
}
