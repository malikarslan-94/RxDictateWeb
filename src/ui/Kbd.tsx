import { cx } from '@/utils/classes';

export type KbdProps = {
  keys: string;
  /** For use on a dark or primary surface. */
  inverse?: boolean;
};

/**
 * A keyboard shortcut, e.g. "Ctrl K". Not on a phone-sized screen, where
 * there's no keyboard to press it on.
 */
export function Kbd({ keys, inverse = false }: KbdProps) {
  return (
    <kbd
      className={cx(
        'hidden h-6 items-center rounded-xs border px-1.5 font-sans text-chip whitespace-nowrap md:inline-flex',
        inverse
          ? 'border-console-muted bg-surface text-ink'
          : 'border-border bg-surface text-ink-secondary',
      )}
    >
      {keys}
    </kbd>
  );
}
