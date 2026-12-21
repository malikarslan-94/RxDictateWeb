import type { SegmentView, VoiceSessionView } from '@/contract';
import { formatCountdown } from '@/utils/time';

import { MS_PER_SECOND, SegmentStatus } from './constants';
import { voiceCopy } from './copy';
import type { CapturedItem, PartItem } from './types';

/** The number the next part must carry: one past the highest so far. */
export function nextSeq(session: VoiceSessionView | undefined): number {
  const segments = session?.segments ?? [];
  return segments.reduce((max, segment) => Math.max(max, segment.seq), 0) + 1;
}

/** Uploaded or transcribed, but not yet added to the draft. */
export function isProcessing(segment: SegmentView): boolean {
  return (
    segment.status === SegmentStatus.uploaded ||
    segment.status === SegmentStatus.transcribed
  );
}

export function countApplied(session: VoiceSessionView | undefined): number {
  const segments = session?.segments ?? [];
  return segments.filter((segment) => segment.status === SegmentStatus.applied)
    .length;
}

/** "Diagnosis", "Medicine ×2": where a part's lines went, in order. */
function sectionsOf(segment: SegmentView): string[] {
  const counts = new Map<SegmentView['ops'][number]['section'], number>();
  segment.ops.forEach((op) =>
    counts.set(op.section, (counts.get(op.section) ?? 0) + 1),
  );
  return [...counts].map(([section, count]) =>
    voiceCopy.sectionCount(voiceCopy.sections[section], count),
  );
}

function toPartItem(segment: SegmentView): PartItem {
  const dictated = segment.spans.filter((span) => span.isDictation);
  const base = {
    id: segment.id,
    seq: segment.seq,
    title: voiceCopy.partTitle(
      segment.seq,
      formatCountdown(segment.audio.durationMs / MS_PER_SECOND),
    ),
    original: segment.transcript,
    english: dictated.map((span) => span.english).join(' '),
    sections: sectionsOf(segment),
    spanIds: segment.spans.map((span) => span.id),
    canRetry: false,
    hasAudio: segment.audio.hasAudio,
  };
  if (segment.status === SegmentStatus.failed) {
    return {
      ...base,
      state: 'failed',
      note: segment.error ?? voiceCopy.status.failed,
      canRetry: segment.audio.hasAudio,
    };
  }
  if (segment.status === SegmentStatus.applied) {
    return {
      ...base,
      state: 'applied',
      note: segment.ops.length > 0 ? '' : voiceCopy.status.nothingAdded,
    };
  }
  return { ...base, state: 'processing', note: voiceCopy.status.processing };
}

/** The draft's parts in the order they were dictated. */
export function toPartItems(session: VoiceSessionView | undefined): PartItem[] {
  return [...(session?.segments ?? [])]
    .sort((a, b) => a.seq - b.seq)
    .map(toPartItem);
}

/** The spans the newest applied part filled, so its lines can say "New". */
export function newestSpanIds(session: VoiceSessionView | undefined): string[] {
  const applied = (session?.segments ?? [])
    .filter((segment) => segment.status === SegmentStatus.applied)
    .sort((a, b) => b.seq - a.seq);
  return applied[0]?.spans.map((span) => span.id) ?? [];
}

/** Pieces of text with one space between them, blanks left out. */
export function joinWords(...pieces: string[]): string {
  return pieces
    .map((piece) => piece.trim())
    .filter(Boolean)
    .join(' ');
}

/**
 * What the browser has heard in one listening session: the phrases it has
 * settled on, and the one it is still guessing at.
 */
export function heardSoFar(results: SpeechRecognitionResultList): {
  settled: string;
  guess: string;
} {
  let settled = '';
  let guess = '';
  for (let index = 0; index < results.length; index += 1) {
    const result = results.item(index);
    const words = result.item(0).transcript;
    if (result.isFinal) settled = joinWords(settled, words);
    else guess = joinWords(guess, words);
  }
  return { settled, guess };
}

/**
 * "Captured so far": the lines each written-up part filled, in the order they
 * were dictated, then a line for a part still being written up or one that
 * failed. `linesFor` turns a part's spans into the draft's lines.
 */
export function capturedItems(
  parts: PartItem[],
  linesFor: (spanIds: readonly string[]) => string[],
): CapturedItem[] {
  return parts.flatMap((part): CapturedItem[] => {
    if (part.state === 'processing') {
      const text = voiceCopy.capturedWriting(part.seq);
      return [{ id: part.id, text, state: 'pending' }];
    }
    if (part.state === 'failed') {
      const text = voiceCopy.capturedFailed(part.seq);
      return [{ id: part.id, text, state: 'failed' }];
    }
    return linesFor(part.spanIds).map((text, index) => ({
      id: `${part.id}-${index}`,
      text,
      state: 'done',
    }));
  });
}
