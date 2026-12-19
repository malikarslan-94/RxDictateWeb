import { ANNOUNCEMENT_IMAGE } from '@/contract';

const MB = 1024 * 1024;

export const announcementsCopy = {
  /** Said once the action works; failures speak for themselves. */
  toast: {
    created: 'Draft saved',
    saved: 'Changes saved',
    published: 'Published',
    withdrawn: 'Taken down',
    reminded: 'We’ll remind you a day and an hour before.',
    unreminded: 'Reminder off',
    registered: 'Registered. The organiser has your name, phone and clinic.',
    unregistered: 'Registration cancelled',
  },
  kinds: {
    seminar: 'Seminar',
    event: 'Event',
    update: 'Update',
    product: 'Product',
  },
  statuses: {
    draft: 'Draft',
    published: 'Live',
    ended: 'Ended',
    withdrawn: 'Taken down',
  },
  ctas: {
    register: 'Register',
    learnMore: 'Learn more',
    addToCalendar: 'Add to calendar',
    none: 'No button',
  },
  placements: {
    'today.banner': 'Banner on Today',
    'sidebar.card': 'Card in the menu',
    'inbox.updates': 'Updates in the bell',
  },
  roles: {
    doctor: 'Doctors',
    pa: 'Assistants',
    medicineManager: 'Medicine managers',
  },

  /** What a clinic member sees. */
  slot: {
    sponsored: 'Sponsored',
    sponsoredBy: (name: string) => `Sponsored by ${name}`,
    fromRxDictate: 'From RxDictate',
    online: 'Online',
    dismiss: 'Dismiss',
    remind: 'Remind me',
    reminded: 'Reminder set',
    registered: 'Registered',
    cancelRegistration: 'Cancel registration',
    when: (day: string, time: string) => `${day}, ${time}`,
  },
  register: {
    title: (title: string) => `Register for ${title}`,
    body: 'The organiser gets your name, phone number and clinic, so they can confirm your place. Nothing else is shared.',
    consent: 'Share my name, phone number and clinic with the organiser',
    consentRequired: 'Tick the box to share your details',
    confirm: 'Register',
    cancel: 'Cancel',
  },
  updates: {
    tab: 'Updates',
    empty: 'No updates right now.',
  },
  settings: {
    title: 'Sponsored updates',
    body: 'Companies sponsor some seminars, events and product news. RxDictate’s own updates always show.',
    mine: 'Show sponsored updates',
    mineHint: 'Only for you.',
    lockedByClinic: 'Your clinic has decided this for everyone.',
    clinicLabel: 'For everyone at the clinic',
    clinic: {
      each: 'Each person decides',
      on: 'Show to everyone',
      off: 'Hide for everyone',
    },
  },

  /** The console. */
  list: {
    title: 'Announcements',
    meta: 'Seminars, events and news for clinics, shown in the apps’ own slots.',
    add: 'New announcement',
    status: 'Status',
    allStatuses: 'All',
    kind: 'Kind',
    allKinds: 'All kinds',
    sender: 'From',
    allSenders: 'Anyone',
    ownSender: 'RxDictate',
    view: 'Show',
    views: { announcements: 'Announcements', reach: 'Who it reached' },
    empty: 'No announcements yet.',
    columns: {
      title: 'Title',
      kind: 'Kind',
      from: 'From',
      window: 'Dates',
      status: 'Status',
    },
    window: (from: string, until: string) => `${from} – ${until}`,
    showing: (from: number, to: number, total: number) =>
      `Showing ${from}–${to} of ${total}`,
  },
  editor: {
    newTitle: 'New announcement',
    back: 'Back to announcements',
    meta: (status: string, by: string) => `${status} · ${by}`,
    content: 'What it says',
    kind: 'Kind',
    title: 'Title',
    body: 'Text',
    link: 'Link (optional)',
    linkPlaceholder: 'https://',
    cta: 'Button',
    ctaNotForKind: 'Only a seminar or an event takes this button',
    image: 'Image (optional)',
    imageHint: `JPEG or PNG, up to ${ANNOUNCEMENT_IMAGE.maxBytes / MB} MB.`,
    chooseImage: 'Choose an image',
    replaceImage: 'Replace',
    removeImage: 'Remove',
    imageTooLarge: `That image is over ${ANNOUNCEMENT_IMAGE.maxBytes / MB} MB.`,
    imageWrongType: 'Choose a JPEG or PNG image.',
    sponsor: 'Sponsor',
    noSponsor: 'None: from RxDictate',
    chooseSponsor: 'Choose a company',
    sponsorRequired: 'Choose the company sponsoring it',
    product: 'Medicine',
    productGone: 'A medicine no longer in the catalog',
    sponsorFirst: 'Choose the sponsor first to see its medicines.',
    productSearch: 'Search its medicines',
    productNone:
      'This company has no active medicines in the catalog yet. A medicine it hasn’t claimed can’t be promoted.',
    productNoMatch: 'None of its medicines match.',
    ownProductSearch: 'Search your products',
    ownProductNone:
      'You have no live products yet. Add or claim one under Products first.',
    ownProductNoMatch: 'None of your products match.',
    changeProduct: 'Change',
    productRequired: 'Choose the medicine',
    event: 'When and where',
    startsDate: 'Date',
    startsTime: 'Starts',
    endsTime: 'Ends (optional)',
    place: 'Place',
    onlineUrl: 'Online link',
    placeOrOnline: 'Give a place, an online link, or both',
    endsAfter: 'It has to end after it starts',
    display: 'Where and when it shows',
    wishedDates: 'When you’d like it shown',
    wishedDatesHint:
      'RxDictate decides where it shows and confirms the dates when publishing.',
    showFrom: 'Show from',
    showUntil: 'Show until',
    untilAfter: 'The last day has to be on or after the first',
    placements: 'Where',
    placementsRequired: 'Choose at least one place',
    priority: 'Priority',
    priorityHint: 'Higher shows first when two compete for a slot.',
    maxShows: 'Show each person at most (optional)',
    maxShowsHint: 'Times. Leave blank to show it until they dismiss it.',
    audience: 'Who sees it',
    audienceHint:
      'Leave a list empty to include everyone. Each list you fill narrows it.',
    roles: 'Roles',
    specialties: 'Specialties',
    provinces: 'Provinces',
    cities: 'Cities (optional)',
    citiesHint: 'Separate cities with commas.',
    pickedOut: (count: number) =>
      count === 1
        ? 'Also limited to 1 chosen clinic.'
        : `Also limited to ${count} chosen clinics.`,
    preview: 'Preview',
    save: 'Save draft',
    unsaved: 'Unsaved changes',
    saveBeforePublish: 'Save your changes before publishing.',
    saveChanges: 'Save changes',
    publish: 'Publish',
    withdraw: 'Take down',
    withdrawnNote: (date: string) =>
      `Taken down on ${date}. It can’t be shown again; start a new one instead.`,
    sentBy: (company: string) =>
      `${company} sent this for review. Check it, then publish it here.`,
    seeReview: 'See the review',
    titleRequired: 'Enter a title',
    bodyRequired: 'Enter the text',
    linkInvalid: 'Enter a link that starts with https://',
    dateRequired: 'Choose a date',
    timeRequired: 'Choose a time',
    numberInvalid: 'Enter a whole number',
  },
  people: {
    label: 'Chosen doctors (optional)',
    hint: 'Only these doctors see it, if you choose any. The lists above still apply.',
    search: 'Search by name or phone',
    noMatch: 'Nobody matches.',
    gone: 'Someone no longer in any clinic',
    remove: (name: string) => `Remove ${name}`,
    full: 'That’s as many people as one announcement can name.',
  },
  /** The box at the top of "Who sees it". */
  audienceSummary: {
    headline: (count: number) => {
      if (count === 0) return 'Nobody matches this yet';
      return count === 1
        ? '1 person will see this'
        : `${count} people will see this`;
    },
    counting: 'Counting…',
    everyone: 'Everyone in every clinic',
    separator: ' · ',
    chosenClinics: (count: number) =>
      count === 1 ? '1 chosen clinic' : `${count} chosen clinics`,
    chosenPeople: (count: number) =>
      count === 1 ? '1 chosen doctor' : `${count} chosen doctors`,
    twoNames: (first: string, second: string) => `${first} and ${second}`,
    namesAndMore: (names: string, more: number) => `${names} and ${more} more`,
    seeAll: (count: number) => (count === 1 ? 'See who' : `See all ${count}`),
  },
  /** "See all": everyone the audience being edited reaches now. */
  audiencePeople: {
    title: 'Who’s in this group',
    note: 'Everyone it reaches now, by name. Only RxDictate sees this, never the company.',
    empty: 'Nobody is in this group right now.',
    close: 'Close',
    columns: {
      person: 'Person',
      role: 'Role',
      phone: 'Phone',
    },
    roles: {
      doctor: 'Doctor',
      pa: 'Assistant',
      medicineManager: 'Medicine manager',
    },
  },
  reach: {
    title: 'Who it reached',
    note: 'Person by person. Only RxDictate sees this, never the company.',
    empty: 'Nobody has been shown it yet.',
    columns: {
      person: 'Person',
      phone: 'Phone',
      announcements: 'Announcements',
      shows: 'Shows',
      clicks: 'Clicks',
      dismissed: 'Dismissed',
      lastShown: 'Last shown',
    },
  },
  /** One person's record of each, when the list is filtered by them. */
  person: {
    filter: 'Doctor',
    choose: 'Choose a doctor',
    chooseTitle: 'Show one doctor’s announcements',
    chooseHint:
      'What they’re in the audience of now, and anything they’ve been shown.',
    showing: (name: string) => `Showing ${name}’s announcements.`,
    showAll: 'Show all',
    cancel: 'Cancel',
    seen: (times: number, date: string) =>
      times === 1 ? `Once, ${date}` : `${times} times, last ${date}`,
    notYet: 'Not yet',
    notNow: 'No longer for them',
    dismissed: 'Dismissed',
    reminded: 'Reminder set',
    registered: 'Registered',
    columns: { seen: 'Seen', clicks: 'Clicks', actions: 'Did' },
  },
  /** A company's own, sent for review. */
  company: {
    reviewNote:
      'RxDictate reviews this before anyone sees it, then chooses where it shows and publishes it.',
    send: 'Send for review',
  },
  /** A company's announcement, as a reviewer reads it. */
  request: {
    title: 'What it asks for',
    unreadable:
      'This submission can’t be read. Ask the company to send it again.',
    dates: 'Would like it shown',
    audience: 'For',
    everyone: 'Everyone in a clinic',
    medicine: 'Medicine',
    link: 'Link',
    allowance: 'Allowance',
    noLimit: 'No limit set',
    allowanceLine: (parts: {
      posts: number | null;
      people: number | null;
      used: number;
      month: string;
    }) =>
      [
        parts.posts === null
          ? 'Any number of posts a month'
          : `${parts.posts} posts a month`,
        parts.people === null
          ? 'any number of people each'
          : `up to ${parts.people} people each`,
        `${parts.used} used in ${parts.month}`,
      ].join(', '),
  },
  withdrawDialog: {
    title: (title: string) => `Take down ${title}?`,
    body: 'It stops showing at once and its reminders are cancelled. A taken-down announcement can’t be published again.',
    confirm: 'Take down',
    keep: 'Keep',
  },
  stats: {
    title: 'How it’s doing',
    note: 'Totals only. Nobody’s name is shown, except those who registered.',
    shows: 'Shows',
    clicks: 'Clicks',
    dismissals: 'Dismissed',
    reminders: 'Reminders',
    registrations: 'Registered',
  },
  registrations: {
    title: 'Registrations',
    empty: 'Nobody has registered yet.',
    download: 'Download CSV',
    fileName: (title: string) => `${title} registrations.csv`,
    columns: {
      name: 'Name',
      phone: 'Phone',
      clinic: 'Clinic',
      at: 'Registered',
    },
  },
} as const;
