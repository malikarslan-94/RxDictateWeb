export const todayCopy = {
  meta: (parts: string[]) => parts.filter(Boolean).join(' · '),
  greeting: {
    morning: 'Good morning',
    afternoon: 'Good afternoon',
    evening: 'Good evening',
  },
  greet: (greeting: string, name: string) =>
    name ? `${greeting}, ${name}` : greeting,
  doctorName: (firstName: string) => `Dr. ${firstName}`,
  search: 'Search patients by name or phone',
  stats: {
    today: 'Patients today',
    waiting: 'Waiting',
    draft: 'Draft open',
    approved: 'Approved',
    seenAndLeft: (seen: number, left: number) => `${seen} seen · ${left} to go`,
    longestWait: (wait: string) => `Longest wait ${wait}`,
    progress: "Today's progress",
    progressSummary: (done: number, drafts: number, waiting: number) =>
      `${done} done · ${drafts} draft · ${waiting} waiting`,
  },
  list: {
    title: "Today's list",
    live: (assistant: string | null) =>
      assistant ? `Live · ${assistant} adds patients from reception` : 'Live',
    columns: {
      token: '#',
      patient: 'Patient',
      reason: 'Reason',
      added: 'Arrived',
      status: 'Status',
    },
    filters: {
      label: "Show on today's list",
      all: 'All',
      waiting: 'Waiting',
      drafts: 'Drafts',
      done: 'Done',
      withCount: (label: string, count: number) => `${label} ${count}`,
    },
    empty:
      'No one on today’s list yet. Add a patient, or start a prescription.',
    emptyFilter: 'No one here right now.',
    waiting: (minutes: string) => `Waiting ${minutes}`,
    draftOpen: 'Draft open',
    approved: 'Approved',
    start: 'Start',
    continue: 'Continue',
    view: 'View',
  },
  next: {
    upNext: (token: number) => `Up next · Token ${token}`,
    waited: (wait: string) => `Waiting ${wait}`,
    allergy: (allergy: string) => `Allergy: ${allergy}`,
    noKnownAllergies: 'No known allergies',
    vitalsTaken: 'Vitals taken',
    noVitals: 'No vitals yet',
    start: 'Start prescription',
    dictateAnyTime: 'Dictate any time with',
    noOne: 'No one is waiting.',
  },
  followUps: {
    title: 'Follow-ups due',
    none: 'No follow-ups due today.',
    dueToday: 'Due today',
    overdue: 'Overdue',
  },
} as const;
