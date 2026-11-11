import { Banner, Segmented, Select, TextLink } from '@/ui';

import { submissionsCopy } from '../copy';
import type { useSubmissionList } from '../hooks/useSubmissionList';

const copy = submissionsCopy.filters;

export type SubmissionFiltersProps = {
  list: ReturnType<typeof useSubmissionList>;
};

/** Status and type, and a note when a link narrowed the list. */
export function SubmissionFilters({ list }: SubmissionFiltersProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <Segmented
          label={copy.status}
          options={list.statusOptions}
          value={list.status}
          onChange={list.setStatus}
        />
        <div className="w-56">
          <Select
            label={copy.type}
            options={list.typeOptions}
            value={list.type}
            onChange={list.setType}
          />
        </div>
      </div>
      {list.narrowedTo ? (
        <Banner
          tone="info"
          action={<TextLink label={copy.showAll} onClick={list.showAll} />}
        >
          {list.narrowedTo}
        </Banner>
      ) : null}
    </div>
  );
}
