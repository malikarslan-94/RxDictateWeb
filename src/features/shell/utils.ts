import type { NavEntry, NavGroup } from './constants';

export type NavSection = {
  key: string;
  /** Null for a menu without groups: its lines show with no heading. */
  group: NavGroup | null;
  entries: NavEntry[];
};

/** The menu cut into runs of lines that share a group, in menu order. */
export function toNavSections(entries: readonly NavEntry[]): NavSection[] {
  const sections: NavSection[] = [];
  for (const entry of entries) {
    const group = entry.group ?? null;
    const last = sections.at(-1);
    if (last && last.group === group) last.entries.push(entry);
    else sections.push({ key: entry.key, group, entries: [entry] });
  }
  return sections;
}
