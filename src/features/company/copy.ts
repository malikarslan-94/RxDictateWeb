import { COMPANY_CSV_COLUMNS, COMPANY_CSV_MAX_ROWS } from '@/contract';

export const companyCopy = {
  /** Said once the action works; failures speak for themselves. */
  toast: {
    sent: 'Sent to RxDictate for review',
  },
  products: {
    title: 'Products',
    meta: 'What doctors can find of yours. Every change waits for RxDictate’s review first.',
    add: 'Add product',
    claim: 'Claim a product',
    search: 'Search your products',
    empty:
      'No products yet. Add one, claim one from the DRAP list, or upload a CSV.',
    noMatch: 'No product matches.',
    columns: {
      product: 'Product',
      registrationNo: 'Registration no.',
      pack: 'Pack',
      status: 'In the catalog',
      review: 'Latest review',
    },
    status: { active: 'Live', discontinued: 'Discontinued' },
    edit: 'Edit',
    discontinue: 'Discontinue',
    showing: (from: number, to: number, total: number) =>
      `Showing ${from}–${to} of ${total}`,
  },
  form: {
    addTitle: 'Add product',
    editTitle: 'Change product',
    resubmitTitle: 'Correct and send again',
    note: 'Nothing changes for doctors until RxDictate approves it.',
    brand: 'Brand name',
    composition: 'Composition',
    compositionPlaceholder: 'Paracetamol 500mg + Caffeine 65mg',
    strength: 'Strength',
    form: 'Form',
    pack: 'Pack',
    packPlaceholder: '10x10',
    registrationNo: 'DRAP registration no.',
    send: 'Send for review',
    cancel: 'Cancel',
    brandRequired: 'Enter the brand name',
    registrationNoRequired: 'Enter its DRAP registration number',
  },
  claim: {
    title: 'Claim a product',
    body: 'A product of yours already on the DRAP list. Once RxDictate approves the claim, it’s yours to keep up to date.',
    send: 'Send claim',
  },
  discontinueDialog: {
    title: (name: string) => `Discontinue ${name}?`,
    body: 'Once RxDictate approves it, doctors stop being offered it. It stays on their lists, marked discontinued.',
    confirm: 'Send for review',
    keep: 'Keep',
  },
  upload: {
    title: 'Upload CSV',
    meta: `Up to ${COMPANY_CSV_MAX_ROWS} products at once. Each row is reviewed on its own.`,
    columns: `Columns, in any order: ${COMPANY_CSV_COLUMNS.join(', ')}.`,
    choose: 'Choose a CSV file',
    chooseAnother: 'Choose another file',
    tooLarge: 'That file is too large. Split it into smaller ones.',
    check: 'Check the file',
    send: 'Send for review',
    counts: (counts: {
      new: number;
      update: number;
      claim: number;
      unchanged: number;
      problems: number;
    }) =>
      [
        `${counts.new} new`,
        counts.update === 1 ? '1 change' : `${counts.update} changes`,
        counts.claim === 1 ? '1 claim' : `${counts.claim} claims`,
        `${counts.unchanged} unchanged`,
        `${counts.problems} with problems`,
      ].join(' · '),
    fixFirst:
      'Fix the rows with problems and check the file again. Nothing is sent while any row has a problem.',
    nothingToSend: 'Every row already says what’s in the catalog.',
    table: {
      line: 'Line',
      registrationNo: 'Registration no.',
      brand: 'Brand',
      outcome: 'Becomes',
      problems: 'Problems',
    },
    outcomes: {
      new: 'New',
      update: 'Change',
      claim: 'Claim',
      unchanged: 'Unchanged',
    },
  },
  submissions: {
    title: 'Submissions',
    meta: 'What you’ve sent RxDictate, and where each one stands.',
    empty: 'Nothing sent yet.',
    back: 'Back to submissions',
    withdraw: 'Withdraw',
    resubmit: 'Correct and send again',
    sendAgain: 'Send again',
  },
  announcements: {
    title: 'Announcements',
    meta: 'Seminars, events, news and your products, shown to doctors once RxDictate approves and publishes them.',
    add: 'New announcement',
    empty:
      'Nothing yet. Send one for review, and it appears here once RxDictate approves it.',
    noLimit: 'RxDictate hasn’t set a limit on your announcements.',
    allowance: (parts: {
      posts: number | null;
      people: number | null;
      used: number;
      month: string;
    }) =>
      [
        parts.posts === null
          ? 'You can publish any number a month'
          : `You can publish ${parts.posts} a month`,
        parts.people === null
          ? 'each to any number of doctors'
          : `each to up to ${parts.people} people`,
        `${parts.used} published in ${parts.month}.`,
      ].join(', '),
    columns: {
      title: 'Title',
      kind: 'Kind',
      dates: 'Dates',
      status: 'Status',
      shows: 'Shows',
      clicks: 'Clicks',
      registrations: 'Registered',
    },
    registrations: 'Registrations',
    registrationsTitle: (title: string) => `Registered for ${title}`,
    download: 'Download CSV',
    close: 'Close',
    showing: (from: number, to: number, total: number) =>
      `Showing ${from}–${to} of ${total}`,
  },
  send: {
    newTitle: 'New announcement',
    correctTitle: 'Correct and send again',
    meta: 'RxDictate reviews it before any doctor sees it.',
    back: 'Back',
  },
  team: {
    title: 'Team',
    meta: 'Admins add the team; editors send products and announcements.',
  },
  suspended: {
    title: 'This company is suspended',
    body: 'RxDictate has suspended this company. Its products stay in the catalog, and what it sent waits. Contact RxDictate to restore it.',
    checkAgain: 'Check again',
  },
} as const;
