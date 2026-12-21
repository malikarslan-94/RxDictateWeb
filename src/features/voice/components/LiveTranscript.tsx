import { voiceCopy } from '../copy';

export type LiveTranscriptProps = {
  /** Rough words heard so far in this part; empty before the first. */
  text: string;
};

/**
 * The darker box on the dictation panel that fills with rough words while the
 * doctor speaks. Only shown, never sent: see useLiveTranscript.
 */
export function LiveTranscript({ text }: LiveTranscriptProps) {
  return (
    <div className="flex flex-col gap-2 rounded-card bg-primary-strong p-4">
      <p className="text-meta font-bold">{voiceCopy.liveTranscript}</p>
      <p dir="auto" className="text-body">
        {text || voiceCopy.liveWaiting}
      </p>
      {text ? <p className="text-meta">{voiceCopy.liveHint}</p> : null}
    </div>
  );
}
