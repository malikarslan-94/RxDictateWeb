import { commonCopy } from '@/constants/copy';
import { Button, Icon } from '@/ui';

export type PagerProps = {
  /** "Showing 1–20 of 64"; nothing shows while it's empty. */
  showing: string;
  canGoBack: boolean;
  canGoOn: boolean;
  onPrevious: () => void;
  onNext: () => void;
};

/** Under a paged table: where you are, and Previous and Next. */
export function Pager({
  showing,
  canGoBack,
  canGoOn,
  onPrevious,
  onNext,
}: PagerProps) {
  if (!showing) return null;
  return (
    <div className="flex items-center justify-between">
      <p className="text-meta text-ink-secondary">{showing}</p>
      <div className="flex gap-2">
        <Button
          label={commonCopy.previous}
          variant="secondary"
          size="small"
          icon={<Icon name="chevronLeft" className="size-4" />}
          disabled={!canGoBack}
          onClick={onPrevious}
        />
        <Button
          label={commonCopy.next}
          variant="secondary"
          size="small"
          disabled={!canGoOn}
          onClick={onNext}
        />
      </div>
    </div>
  );
}
