import { Banner, Button, Icon, Segmented, Select, TextLink } from '@/ui';

import { announcementsCopy } from '../copy';
import type { AnnouncementList } from '../hooks/useAnnouncements';

const copy = announcementsCopy;

export type AnnouncementFiltersProps = { list: AnnouncementList };

/**
 * Status, kind, sender and one doctor. With a sender chosen, whoever may see
 * people switches between its announcements and who they reached.
 */
export function AnnouncementFilters({ list }: AnnouncementFiltersProps) {
  const isReach = list.reachSender !== null;
  const person = list.person;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4">
        {isReach ? null : (
          <>
            <Segmented
              label={copy.list.status}
              options={list.statusOptions}
              value={list.status}
              onChange={list.setStatus}
            />
            <div className="w-56">
              <Select
                label={copy.list.kind}
                options={list.kindOptions}
                value={list.kind}
                onChange={list.setKind}
              />
            </div>
          </>
        )}
        <div className="w-56">
          <Select
            label={copy.list.sender}
            options={list.senderOptions}
            value={list.sender}
            onChange={list.setSender}
          />
        </div>
        {list.canSeeReach ? (
          <Segmented
            label={copy.list.view}
            options={list.viewOptions}
            value={list.view}
            onChange={list.setView}
          />
        ) : null}
        {person.canFilter && !person.note && !isReach ? (
          <Button
            label={copy.person.choose}
            variant="secondary"
            icon={<Icon name="user" className="size-4" />}
            onClick={person.choose}
          />
        ) : null}
      </div>
      {person.note && !isReach ? (
        <Banner
          tone="info"
          action={
            <TextLink label={copy.person.showAll} onClick={person.clear} />
          }
        >
          {person.note}
        </Banner>
      ) : null}
    </div>
  );
}
