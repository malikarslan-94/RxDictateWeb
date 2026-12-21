/** Hours (24h) at which the greeting moves on. */
export const AFTERNOON_STARTS_AT = 12;
export const EVENING_STARTS_AT = 17;

export const GreetingPeriod = {
  Morning: 'morning',
  Afternoon: 'afternoon',
  Evening: 'evening',
} as const;
export type GreetingPeriod =
  (typeof GreetingPeriod)[keyof typeof GreetingPeriod];

/** The tabs over Today's list: everyone, or one stage of the day. */
export const TodayFilter = {
  All: 'all',
  Waiting: 'waiting',
  Drafts: 'drafts',
  Done: 'done',
} as const;
export type TodayFilter = (typeof TodayFilter)[keyof typeof TodayFilter];

/** How many follow-ups Today's side card lists before "See all". */
export const FOLLOW_UPS_LIMIT = 4;

/** "Waiting 18 min" moves on every minute. */
export const WAIT_TICK_MS = 60_000;
