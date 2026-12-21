import type { ReactNode } from 'react';

import { PrintPreview } from '@/components';
import { clinicCopy } from '@/features/clinic';
import type { Printout } from '@/types/printout';
import { BrandMark, TextLink, Wordmark } from '@/ui';

import type { SetupStep } from '../constants';
import { onboardingCopy } from '../copy';
import { useSetupShell } from '../hooks/useSetupShell';
import { SetupStepper } from './SetupStepper';

/** The printout settings a setup preview prints with. */
const PREVIEW_OPTIONS = {
  header: 'letterhead',
  language: 'en_ur',
  topMarginMm: 0,
  copies: 1,
} as const;

export type SetupLayoutProps = {
  step: SetupStep;
  title: string;
  subtitle: string;
  children: ReactNode;
  /** The page with what's been typed so far, beside the form. */
  preview?: Printout;
};

/** Setup's frame: who's signed in, the steps, the form, and the preview. */
export function SetupLayout({
  step,
  title,
  subtitle,
  children,
  preview,
}: SetupLayoutProps) {
  const shell = useSetupShell(step);
  return (
    <div className="min-h-screen bg-bg">
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 bg-surface px-4 py-4 md:px-10">
        <div className="flex items-center gap-3">
          <BrandMark />
          <Wordmark />
        </div>
        <p className="text-body text-ink-secondary">
          {shell.signedInAs} ·{' '}
          <TextLink
            label={onboardingCopy.notYou}
            underline
            onClick={shell.notYou}
          />
        </p>
      </header>

      {/* The steps beside the form from a tablet up; over it on a phone. */}
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 md:flex-row md:gap-10 md:px-10 md:py-10">
        <aside className="md:w-56 md:shrink-0">
          <SetupStepper steps={shell.steps} />
        </aside>
        <main className="max-w-xl min-w-0 flex-1">
          <h1 className="text-screen-title">{title}</h1>
          <p className="mt-2 mb-6 text-lead text-ink-secondary">{subtitle}</p>
          {children}
        </main>
        {preview ? (
          <aside className="hidden w-96 shrink-0 xl:block">
            <p className="mb-3 text-label">{clinicCopy.preview.title}</p>
            <div className="border border-border">
              <PrintPreview printout={preview} options={PREVIEW_OPTIONS} />
            </div>
            <p className="mt-3 text-meta text-ink-secondary">
              {clinicCopy.preview.note}
            </p>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
