import { Button, Card } from '@/ui';

import { announcementsCopy } from '../copy';
import type { PreviewItem } from '../types';
import { AnnouncementMeta } from './AnnouncementMeta';

export type AnnouncementPreviewProps = { item: PreviewItem };

/** The announcement as a doctor would see it on Today, drawn from the form. */
export function AnnouncementPreview({ item }: AnnouncementPreviewProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-label">{announcementsCopy.editor.preview}</p>
      <Card className="flex flex-col gap-3">
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt=""
            className="h-32 w-full rounded-control object-cover"
          />
        ) : null}
        <AnnouncementMeta item={item} />
        <div className="flex flex-col gap-1">
          <p className="text-section">{item.title}</p>
          <p className="line-clamp-3 text-body whitespace-pre-line text-ink-secondary">
            {item.body}
          </p>
        </div>
        {item.ctaLabel ? (
          <div>
            <Button label={item.ctaLabel} size="small" tabIndex={-1} />
          </div>
        ) : null}
      </Card>
    </div>
  );
}
