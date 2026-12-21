import type {
  AnnouncementAllowanceView,
  SubmissionAnnouncement,
} from '@/contract';
import { Banner, Card } from '@/ui';

import { announcementsCopy } from '../copy';
import {
  allowanceLine,
  readCompanyPayload,
  toRequestSummary,
} from '../requestValues';
import { AnnouncementPreview } from './AnnouncementPreview';

const copy = announcementsCopy.request;

export type AnnouncementRequestCardProps = {
  /** The submission's payload, as sent. */
  payload: Record<string, unknown>;
  sponsorName: string;
  allowance: AnnouncementAllowanceView | null;
  /** Its medicine and image, as the server names them. */
  announcement: SubmissionAnnouncement | null;
};

/** A company's announcement in the review queue: how it would look, and what it would like. */
export function AnnouncementRequestCard({
  payload,
  sponsorName,
  allowance,
  announcement,
}: AnnouncementRequestCardProps) {
  const sent = readCompanyPayload(payload);
  if (!sent) return <Banner tone="warning">{copy.unreadable}</Banner>;
  const summary = toRequestSummary(sent, sponsorName, announcement);
  const rows = allowance
    ? [
        ...summary.rows,
        {
          key: 'allowance',
          label: copy.allowance,
          value: allowanceLine(allowance),
        },
      ]
    : summary.rows;

  return (
    <Card className="flex flex-col gap-6 md:flex-row md:items-start">
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <h2 className="text-section">{copy.title}</h2>
        <dl className="flex flex-col gap-3">
          {rows.map((row) => (
            <div key={row.key} className="flex flex-col gap-0.5">
              <dt className="text-meta text-ink-secondary">{row.label}</dt>
              <dd className="text-body break-words">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="md:w-panel md:shrink-0">
        <AnnouncementPreview item={summary.preview} />
      </div>
    </Card>
  );
}
