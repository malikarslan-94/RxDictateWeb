import { useCallback, useEffect, useRef, useState } from 'react';

import {
  LIVE_PREVIEW_LANGUAGE,
  LIVE_PREVIEW_LISTENS_AGAIN_AFTER,
} from '../constants';
import type { LiveRecognizer } from '../types';
import { heardSoFar, joinWords } from '../utils';

type RecognizerClass = new () => LiveRecognizer;

/** The browser's own speech recognition, where it has one (Chrome, Edge). */
function recognizerHere(): RecognizerClass | undefined {
  const scope = window as unknown as Partial<
    Record<'SpeechRecognition' | 'webkitSpeechRecognition', RecognizerClass>
  >;
  return scope.SpeechRecognition ?? scope.webkitSpeechRecognition;
}

/**
 * Rough words while the doctor speaks, so they can see they're heard. They
 * come from the browser's own speech recognition, which listens to the
 * computer's default microphone; a browser without one shows none. They're
 * only shown: never sent, never kept. What fills the prescription is still
 * the recorded part, written up by the server after Stop.
 *
 * The text stays after `stop` while the part is sent, and clears on the next
 * `start`.
 */
export function useLiveTranscript() {
  const [text, setText] = useState('');
  const [isAvailable] = useState(() => recognizerHere() !== undefined);
  const recognizer = useRef<LiveRecognizer | null>(null);
  const isListening = useRef(false);

  const start = useCallback(() => {
    const Recognizer = recognizerHere();
    setText('');
    if (!Recognizer) return;
    isListening.current = true;

    // One listening session; `before` is what earlier sessions settled on.
    const listen = (before: string) => {
      const next = new Recognizer();
      let settled = '';
      let lastError: SpeechRecognitionErrorCode | null = null;
      next.lang = LIVE_PREVIEW_LANGUAGE;
      next.continuous = true;
      next.interimResults = true;
      next.onresult = (event) => {
        const heard = heardSoFar(event.results);
        settled = heard.settled;
        setText(joinWords(before, heard.settled, heard.guess));
      };
      next.onerror = (event) => {
        lastError = event.error;
      };
      // The browser stops on its own after silence or a minute or so: carry
      // on from what it settled on, unless it stopped for a lasting reason.
      next.onend = () => {
        const canGoOn =
          lastError === null ||
          LIVE_PREVIEW_LISTENS_AGAIN_AFTER.includes(lastError);
        if (isListening.current && canGoOn) listen(joinWords(before, settled));
      };
      recognizer.current = next;
      next.start();
    };
    listen('');
  }, []);

  /** Stop listening; the words heard so far stay. */
  const stop = useCallback(() => {
    isListening.current = false;
    recognizer.current?.stop();
    recognizer.current = null;
  }, []);

  /** Stop at once and forget what was heard (signing out, leaving). */
  const cancel = useCallback(() => {
    isListening.current = false;
    recognizer.current?.abort();
    recognizer.current = null;
    setText('');
  }, []);

  useEffect(() => cancel, [cancel]);

  return { text, isAvailable, start, stop, cancel };
}
