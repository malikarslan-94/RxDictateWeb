export type PickListProps = {
  rows: {
    id: string;
    name: string;
    detail: string | null;
    choose: () => void;
  }[];
};

/** Search results to choose from: a name, and a line about it. */
export function PickList({ rows }: PickListProps) {
  if (rows.length === 0) return null;
  return (
    <ul className="relative mt-2 flex max-h-60 flex-col overflow-y-auto rounded-card border border-border">
      {rows.map((row) => (
        <li key={row.id}>
          <button
            type="button"
            onClick={row.choose}
            className="flex w-full flex-col px-4 py-2 text-left hover:bg-primary-tint"
          >
            <span className="block truncate text-body font-bold">
              {row.name}
            </span>
            {row.detail ? (
              <span className="block truncate text-meta text-ink-secondary">
                {row.detail}
              </span>
            ) : null}
          </button>
        </li>
      ))}
    </ul>
  );
}
