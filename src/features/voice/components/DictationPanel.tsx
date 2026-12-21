import { Link } from 'react-router';

import { Routes } from '@/constants/routes';
import { Banner, Button, Icon, Kbd, Spinner } from '@/ui';
import { cx } from '@/utils/classes';

import { voiceCopy } from '../copy';
import type { Dictation } from '../hooks/useDictation';
import { CapturedList } from './CapturedList';
import { LiveTranscript } from './LiveTranscript';
import { Waveform } from './Waveform';

export type DictationPanelProps = {
  dictation: Dictation;
};

/**
 * The teal recorder beside the draft. At rest: Dictate, the microphone and
 * what's been captured. While a part is recorded or sent: its timer, the
 * waveform, the rough live transcript, what's been captured, and Stop. A
 * blocked microphone shows how to allow it instead; typing carries on.
 */
export function DictationPanel({ dictation }: DictationPanelProps) {
  if (dictation.isBlocked) {
    return (
      <Banner tone="warning">
        <strong>{voiceCopy.blocked.title}</strong> {voiceCopy.blocked.body}
      </Banner>
    );
  }

  const isLive = dictation.isRecording || dictation.isSending;

  return (
    <section className="flex flex-col gap-4 rounded-card bg-primary p-5 text-ink-on-primary">
      {isLive ? (
        <>
          <div className="flex items-center justify-between">
            <p className="text-body font-bold">
              {voiceCopy.recordingPart(dictation.currentPart)}
            </p>
            <p className="flex items-center gap-2 rounded-full bg-primary-strong px-3 py-1 text-meta tabular-nums">
              <span
                className={cx(
                  'size-2 rounded-full bg-danger-soft',
                  dictation.isRecording && 'animate-pulse',
                )}
              />
              {dictation.elapsed}
            </p>
          </div>
          <Waveform level={dictation.level} />
          <p className="-mt-3 flex items-center justify-center gap-2 text-title">
            {dictation.isSending ? <Spinner className="size-5" /> : null}
            {dictation.isRecording ? voiceCopy.listeningNow : voiceCopy.sending}
          </p>
          {dictation.hasLiveText ? (
            <LiveTranscript text={dictation.liveText} />
          ) : null}
        </>
      ) : (
        <>
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label={voiceCopy.startLabel}
              disabled={!dictation.canDictate}
              onClick={dictation.toggle}
              className={cx(
                'flex size-16 shrink-0 items-center justify-center rounded-full bg-surface text-primary-strong ring-8 ring-ink-on-primary/20 transition-transform hover:scale-105',
                'disabled:cursor-not-allowed disabled:bg-disabled disabled:ring-0',
              )}
            >
              <Icon name="mic" className="size-7" />
            </button>
            <div>
              <p className="text-title">{voiceCopy.dictate}</p>
              <p className="flex items-center gap-2 text-meta">
                {voiceCopy.clickOrPress}{' '}
                <Kbd keys={voiceCopy.shortcut} inverse />
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-ink-on-primary/40 px-4 py-2 text-meta">
            <Icon name="mic" className="size-3.5" />
            <span className="min-w-0 flex-1 truncate">
              {dictation.microphone.label}
            </span>
            <Link to={Routes.settingsVoice} className="font-bold underline">
              {voiceCopy.change}
            </Link>
          </div>
        </>
      )}

      <CapturedList items={dictation.captured} />

      {dictation.isRecording ? (
        <>
          <p className="text-center text-meta">{voiceCopy.recordingHint}</p>
          <div className="flex items-center gap-3">
            <Button
              label={voiceCopy.stop}
              variant="inverse"
              fullWidth
              icon={<Icon name="stop" className="size-4" />}
              onClick={dictation.toggle}
              aria-label={voiceCopy.stopLabel}
            />
            <Kbd keys={voiceCopy.shortcut} inverse />
          </div>
        </>
      ) : null}
    </section>
  );
}
