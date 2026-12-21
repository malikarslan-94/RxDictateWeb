import { LiveStatus, PageHeader, StatStrip, StateMessage } from '@/components';
import { HotkeyLabel } from '@/constants/keys';
import { AnnouncementBanner } from '@/features/announcements';
import { ActivityCard, NotificationsBell } from '@/features/notifications';
import { PatientPickerDialog } from '@/features/patients';
import { Icon, Kbd, Segmented } from '@/ui';

import { FollowUpsCard } from '../components/FollowUpsCard';
import { TodayTable } from '../components/TodayTable';
import { UpNextCard } from '../components/UpNextCard';
import { todayCopy } from '../copy';
import { useToday } from '../hooks/useToday';

const copy = todayCopy.list;

/** The doctor's Today: the day's numbers, who's next, the list, and what's due. */
export function TodayScreen() {
  const today = useToday();

  return (
    <div className="flex flex-col gap-6 page-pad">
      <PageHeader
        icon="home"
        meta={today.meta}
        title={today.greeting}
        actions={
          <>
            <button
              type="button"
              onClick={today.openPicker}
              className="flex h-control min-w-0 flex-1 items-center gap-3 rounded-control border border-transparent bg-bg px-4 text-left text-body text-ink-secondary transition-colors hover:border-primary md:w-80 md:flex-none"
            >
              <Icon name="search" className="size-4" />
              <span className="flex-1 truncate">{todayCopy.search}</span>
              <Kbd keys={HotkeyLabel.search} />
            </button>
            <NotificationsBell inbox={today.inbox} />
          </>
        }
      />

      {/* Beside the list from a laptop up; under it in a narrower window, so the list keeps its width. */}
      <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <StatStrip items={today.stats} progress={today.progress} />
          {today.isEmpty ? null : <UpNextCard next={today.next} />}
          <section className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <h2 className="text-section">{copy.title}</h2>
              {today.isEmpty ? null : (
                <Segmented
                  size="small"
                  label={copy.filters.label}
                  options={today.filter.options}
                  value={today.filter.value}
                  onChange={today.filter.change}
                />
              )}
              <div className="ml-auto">
                <LiveStatus
                  label={today.live.label}
                  interrupted={today.live.isInterrupted}
                />
              </div>
            </div>
            {today.rows.length > 0 ? (
              <TodayTable rows={today.rows} />
            ) : (
              <StateMessage
                isLoading={today.isLoading}
                error={today.error}
                onRetry={today.retry}
                empty={today.isEmpty ? copy.empty : copy.emptyFilter}
              />
            )}
          </section>
        </div>
        <aside className="grid items-start gap-6 md:grid-cols-2 xl:flex xl:w-panel xl:shrink-0 xl:flex-col">
          {today.followUps.isShown ? (
            <FollowUpsCard
              items={today.followUps.items}
              total={today.followUps.total}
            />
          ) : null}
          <ActivityCard inbox={today.inbox} />
          <AnnouncementBanner compact />
        </aside>
      </div>

      {today.isPicking ? (
        <PatientPickerDialog onClose={today.closePicker} />
      ) : null}
    </div>
  );
}
