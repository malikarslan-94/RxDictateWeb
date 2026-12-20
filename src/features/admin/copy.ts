import type { DrugSource } from '@/contract';

export const adminCopy = {
  /** Said once the action works; failures speak for themselves. */
  toast: {
    created: 'Company added. Its admin has been texted.',
    saved: 'Changes saved',
    suspended: 'Company suspended',
    reactivated: 'Company reactivated',
    catalogLoaded: 'DRAP file loaded into the national list',
  },
  home: {
    title: 'Nothing to do here yet',
    body: 'Your role has no pages in the console yet. Events and seminars come in a later step.',
  },
  companies: {
    title: 'Companies',
    meta: 'Medicine companies RxDictate has checked and let in.',
    add: 'Add company',
    search: 'Search by name',
    statusLabel: 'Status',
    statuses: { all: 'All', active: 'Active', suspended: 'Suspended' },
    empty: 'No companies yet.',
    noMatch: 'No company matches.',
    columns: {
      name: 'Company',
      city: 'City',
      licence: 'DRAP licence',
      status: 'Status',
    },
    showing: (from: number, to: number, total: number) =>
      `Showing ${from}–${to} of ${total}`,
  },
  company: {
    back: 'Back to companies',
    edit: 'Edit details',
    suspend: 'Suspend',
    reactivate: 'Reactivate',
    submissions: 'Their submissions',
    status: { active: 'Active', suspended: 'Suspended' },
    suspendedOn: (date: string) => `Suspended on ${date}.`,
    details: 'Details',
    fields: {
      secpRegNo: 'SECP registration no.',
      drapLicenceNo: 'DRAP licence no.',
      address: 'Address',
      place: 'City and province',
      contactPhone: 'Contact phone',
      added: 'Added',
    },
    allowance: {
      title: 'Announcements',
      hint: 'How many it may publish a month, and how many people each may reach. Publishing past either is refused.',
      posts: 'Posts a month',
      people: 'People per post',
      used: (month: string) => `Published in ${month}`,
      noLimit: 'No limit',
      change: 'Change allowance',
      announcements: 'Its announcements',
    },
    suspendDialog: {
      title: (name: string) => `Suspend ${name}?`,
      body: 'Its staff are signed out of it at once, and its waiting submissions wait. Its products stay in the catalog, because doctors already rely on them.',
      confirm: 'Suspend',
      keep: 'Keep',
    },
  },
  form: {
    addTitle: 'Add company',
    editTitle: 'Edit company',
    name: 'Company name',
    secpRegNo: 'SECP registration no.',
    drapLicenceNo: 'DRAP licence no.',
    address: 'Address',
    province: 'Province',
    provincePlaceholder: 'Choose a province',
    city: 'City',
    contactPhone: 'Contact phone (optional)',
    adminTitle: 'Who runs it',
    adminHint:
      'They get a company admin role and a text saying so. They add the rest of their team.',
    adminName: 'Their name',
    adminPhone: 'Their mobile number',
    save: 'Save changes',
    add: 'Add company',
    cancel: 'Cancel',
    errors: {
      name: 'Enter the company’s name',
      secpRegNo: 'Enter its SECP registration number',
      drapLicenceNo: 'Enter its DRAP licence number',
      adminName: 'Enter the name of who runs it',
    },
  },
  allowanceForm: {
    title: (name: string) => `${name}’s allowance`,
    posts: 'Posts a month',
    people: 'People per post',
    hint: 'Leave blank for no limit.',
    invalid: 'Enter a whole number in range, or leave it blank',
    save: 'Save allowance',
    cancel: 'Cancel',
  },
  team: {
    title: 'RxDictate team',
    meta: 'Admins, reviewers and content managers.',
  },
  catalog: {
    title: 'Medicines',
    meta: 'The national list every doctor’s suggestions come from.',
    load: 'Load DRAP file',
    search: 'Search by name or registration no.',
    statusLabel: 'Status',
    statuses: { all: 'All', active: 'Active', discontinued: 'Discontinued' },
    empty: 'The national list is empty. Load DRAP’s file to fill it.',
    noMatch: 'No medicine matches.',
    columns: {
      brand: 'Medicine',
      composition: 'Composition',
      form: 'Form',
      company: 'Company',
      registrationNo: 'Registration no.',
      source: 'Source',
    },
    sources: {
      drapImport: 'DRAP',
      company: 'Company',
      clinic: 'Clinic',
      typed: 'Typed',
    } satisfies Record<DrugSource, string>,
    discontinued: 'Discontinued',
    showing: (from: number, to: number, total: number) =>
      `Showing ${from}–${to} of ${total}`,
  },
  catalogImport: {
    title: 'Load DRAP file',
    meta: 'Check the file first, then load it into the national list.',
    back: 'Back to medicines',
    columns: (names: readonly string[]) =>
      `The CSV needs these columns, in any order: ${names.join(', ')}.`,
    choose: 'Choose file',
    chooseAnother: 'Choose another file',
    tooLarge: 'This file is too large to load from here.',
    discontinue: 'Mark medicines missing from this file as discontinued',
    discontinueHint:
      'Leave unticked to only add and update. A company’s products are never changed.',
    check: 'Check file',
    load: 'Load into the national list',
    counts: (summary: {
      inserted: string;
      updated: string;
      skipped: string;
      discontinued: string;
    }) =>
      `${summary.inserted} new · ${summary.updated} updated · ${summary.skipped} skipped · ${summary.discontinued} to discontinue`,
    willDiscontinue: (count: string) =>
      `${count} medicines will be marked discontinued and stop showing in doctors’ suggestions.`,
    nothingToLoad: 'Nothing in this file would change the list.',
    skipped: 'Skipped lines',
    table: {
      line: 'Line',
      registrationNo: 'Registration no.',
      reason: 'Why it was skipped',
    },
  },
} as const;
