import { HotkeyLabel } from '@/constants/keys';
import { Avatar, Button, Card, Icon, Kbd, StatusChip } from '@/ui';

import { todayCopy } from '../copy';
import type { UpNext } from '../types';

const copy = todayCopy.next;

export type UpNextCardProps = {
  next: UpNext | null;
};

/**
 * The next patient, across the top of the list: who they are, how long
 * they've waited, their allergies and conditions, and the button to start.
 */
export function UpNextCard({ next }: UpNextCardProps) {
  if (!next) {
    return (
      <Card padding="none" className="flex items-center gap-3 px-6 py-4">
        <Icon name="check" className="size-5 text-primary" />
        <p className="text-body text-ink-secondary">{copy.noOne}</p>
      </Card>
    );
  }

  return (
    // On a phone it stacks, and the button takes the card's width.
    <Card className="flex flex-col gap-4 border-l-4 border-l-primary sm:flex-row sm:items-center sm:gap-6">
      <span className="hidden sm:block">
        <Avatar name={next.name} size="xl" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <p className="text-group text-primary-strong uppercase">
          {copy.upNext(next.token)}
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h2 className="text-title">{next.name}</h2>
          <StatusChip
            label={copy.waited(next.waited)}
            tone="waiting"
            icon="clock"
          />
        </div>
        <p className="text-body text-ink-secondary">
          {[next.details, next.reason].filter(Boolean).join(' · ')}
        </p>
        <div className="flex flex-wrap gap-2">
          {next.allergies.map((allergy) => (
            <StatusChip
              key={allergy}
              label={copy.allergy(allergy)}
              tone="overdue"
              icon="alert"
            />
          ))}
          {next.noKnownAllergies ? (
            <StatusChip label={copy.noKnownAllergies} tone="neutral" />
          ) : null}
          {next.conditions.map((condition) => (
            <StatusChip key={condition} label={condition} tone="neutral" />
          ))}
          <StatusChip
            label={next.hasVitals ? copy.vitalsTaken : copy.noVitals}
            tone="neutral"
            icon={next.hasVitals ? 'check' : undefined}
          />
        </div>
      </div>
      <div className="flex shrink-0 flex-col gap-2 sm:items-center">
        <Button
          label={copy.start}
          icon={<Icon name="mic" className="size-4" />}
          onClick={next.start}
        />
        <p className="hidden items-center gap-2 text-meta text-ink-secondary md:flex">
          {copy.dictateAnyTime} <Kbd keys={HotkeyLabel.dictate} />
        </p>
      </div>
    </Card>
  );
}
