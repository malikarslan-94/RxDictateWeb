# Backend request: the web client

Paste this into the clinic-api project. It lists what the web app (clinic-web)
needs from the server. The web app works today without any of it: each item
says what the app does in the meantime, so nothing here blocks a release.

## How to do it

- **Contract first.** Every new or changed shape goes into `src/shared` as a zod
  schema with its inferred type. Both apps copy that folder
  (`yarn sync:contract`), so settle the shapes before the endpoints.
- **An endpoint that isn't built yet answers 501** behind the real auth and
  permission chain, so the apps can ship against the contract.
- Keep the existing rules: `{ data, meta }` envelope, errors by `code`, E.164
  phones, practice and location scoping, permissions in `src/core/permissions`,
  audit entries, tests.
- Don't rename or remove anything the apps already use. Adding fields is fine.

## 1. Refresh token in an httpOnly cookie (security — most important)

**Now:** the web app keeps both tokens in `sessionStorage`, or `localStorage`
when "Keep me signed in on this computer" is ticked
(`src/lib/session/tokenStore.ts`). Any script on the page could read them.

**Asked:**

- `POST /auth/otp/verify` and `POST /auth/refresh`, when the request comes from
  the web client, set the refresh token as a cookie: `HttpOnly; Secure;
SameSite=Strict; Path=/api/v1/auth`. The body still returns the access token.
- `POST /auth/refresh` accepts the refresh token from that cookie when the body
  has none.
- A CSRF guard on the cookie routes: require a custom header (for example
  `X-Requested-With: clinic-web`) or a double-submit token.
- "Keep me signed in" decides the cookie's lifetime: a session cookie when off,
  `Max-Age` = the refresh token's lifetime when on. Add
  `keepSignedIn: boolean` (default `false`) to the verify body.
- `POST /auth/logout` clears the cookie.

## 2. `platform: 'web'`

**Now:** `devicePlatformSchema` allows `ios | android` only, so the web app
sends `'android'` (`src/lib/session/deviceInfo.ts`). Sessions from a browser
look like phones.

**Asked:** add `'web'` to the platform enum. Optionally accept a
`deviceName` such as "Chrome on Windows" for the session list (item 9).

## 3. A "printed" state for approved prescriptions

**Now:** the reception computer remembers what it printed in `localStorage`
(`src/features/printing/hooks/usePrintedMarks.ts`). Another computer, or the
doctor's list, can't tell printed from approved.

**Asked:** `POST /prescriptions/:id/printed` (assistant or doctor) records
`printedAt` and `printedBy`, and `prescriptionViewSchema` carries `printedAt:
Date | null`. Printing again keeps the first time and counts reprints if you
like. The list endpoint accepts `printed=false` so the print queue can ask for
what's left.

## 4. Visit transitions on the server

**Shipped (28 Oct 2026).** Opening a draft (typed or from a template) makes or
moves the visit to `with_doctor`, and approving moves it to `done`. The web app
no longer makes those calls itself. It still starts a visit with
`useVisitLifecycle` for vitals taken before any prescription, and for "Save and
start prescription".

**Was:** the web app moved the visit itself
(`src/features/visits/hooks/useVisitLifecycle.ts`): it creates a visit or sets
it to `with_doctor` when the doctor starts a prescription, and sets it to `done`
after approval. If the second call fails, the visit is left behind.

**Asked:** creating a draft for a patient with no open visit at this location
creates one in `with_doctor`; creating a draft on a `waiting` visit moves it to
`with_doctor`; approving moves the visit to `done`. All in the same
transaction as the prescription change.

## 5. Removing a patient from today's list

**Now:** an assistant can't take a patient off the list (added by mistake, or
left without being seen).

**Asked:** `DELETE /visits/:id` (or `POST /visits/:id/cancel`) for a visit that
is still `waiting` and has no prescription. The token isn't reused.

## 6. Live updates

**Shipped (1 Nov 2026).** `src/shared/realtime.schema.ts`, the socket at
`/api/v1/realtime`, and the events behind it. On the web, `useLiveUpdates`
keeps the connection, and every `pollingInterval` is gone. Not done on the
server, because the state doesn't exist yet: "prescription printed" (§3) and
"visit removed" (§5). What follows is the request as it was sent.

**Before:** the apps poll — today's list and the print queue every 15 s, a voice
session every 1.5 s while a part is being written up, notifications every 30 s.

**Asked (revised 1 Nov 2026: a WebSocket, not Server-Sent Events):**

- **The connection:** one WebSocket at `/api/v1/realtime` per open app.
  Browsers and React Native both have WebSocket built in. The browser's
  EventSource can't send the sign-in header, and React Native has none.
- **Signing in:** the access token goes in the first message, never in the
  address, because addresses end up in logs. The same message names the clinic
  and the location, and is sent again after each token refresh.
- **Who hears what:**
  - each location has a channel, so an assistant hears only their own
    locations;
  - each person has a channel, for notifications and the session.
- **What a message says:** only what changed, `{ type: 'changed', topic, id? }`.
  The app then refetches through the normal routes, so permissions stay where
  they are.
- **The heartbeat:** the server sends one every 25 s. An app that hears nothing
  for about a minute reconnects, and every reconnect refetches what's on
  screen. That replaces polling entirely; no slow backup poll.
- **The contract:** the message shapes, topics and timings live in
  `src/shared/realtime.schema.ts`.

The prompt the user pastes into clinic-api has the details.

**The web app then:**

- turns each message into an RTK Query tag invalidation;
- refetches everything on reconnect;
- shows "Reconnecting…" while the connection is down;
- removes the `_POLL_MS` polling.

## 7. Lock time for the clinic's computers

**Now:** "Lock after inactivity" and its minutes are kept per computer
(`src/features/lock/hooks/useLockSettings.ts`). The design has the doctor set
it once for every computer, and the assistant only sees it.

**Asked:** `practiceSettingsSchema.lockAfterMinutes: 0 | 5 | 10 | 15 | 30`
(0 = never), default 10, editable by the doctor through `PATCH /practice`.

## 8. Audio retention: "Don't keep"

**Now:** `audioRetentionDays` is 1–365, so the doctor can't choose to keep no
audio after approval. The web app offers 7, 30 and 90 days.

**Asked:** allow `0`, meaning delete the audio as soon as the prescription is
approved.

## 9. Log out of all phones and computers

**Now:** `POST /auth/logout-all` is routed but not built
(`session.service.ts`). The Security page shows it as "Soon".

**Asked:** build it, and add `GET /auth/sessions` (platform, device name,
signed in at, last used at, is this one) so the page can list where the
doctor is signed in.

## 10. Small fields the pages would use

- `memberViewSchema.lastActiveAt` — Settings › Team shows when each assistant
  last used the app.
- On a patient (`patientViewSchema` or the search result): `lastDiagnosis` and
  `lastLocationId` from the latest approved prescription — the patient picker
  and the Patients page show "last seen for …, at …".
- On a patient as well: `visitCount`, how many visits they've had across the
  clinic. The Patients page tags each row "New", "2 visits" or "Regular · 6
  visits".

  **Until then** the web app asks `GET /prescriptions?patientId=…&status=approved&limit=1`
  for each row on the page. The newest gives the diagnosis, and the total
  stands in for the visit count. Both count only this location, and only
  visits that ended in a prescription.

## 11. The assistant sets the order of today's list

**Shipped (29 Oct 2026).** Visits carry `queuePosition`, and
`POST /visits/:id/move` takes `{ before }`. On the web, the assistant drags a
waiting row by its handle, and `inQueueOrder` sorts by position
everywhere, so the doctor sees the same list. What follows is the
request as it was sent.

**Why:** the assistant calls patients in, so the assistant decides who goes
next: a frail patient first, someone who stepped out last. The doctor's screens
must show that same order. Tokens never change. A token out of sequence is
itself the sign that the list was rearranged, because the patient's slip
already shows that number.

**Now:** visits carry no order. `GET /visits` returns them by arrival, and
every screen sorts by token. The web app uses one shared order everywhere
(`inQueueOrder` in `features/visits`): with the doctor, then waiting, then
seen, each by token. So the assistant and the doctor already see the same
list, but nobody can rearrange it.

**Asked:**

- `visitViewSchema.queuePosition: number`: the visit's place in its day's list
  at its location. A new visit goes to the end. `GET /visits` returns visits in
  this order.
- `POST /visits/:id/move` with `{ before: objectId | null }` puts the visit
  just before another visit in the same day and location, or at the end with
  `null`.
  - Only a `waiting` visit moves, and only before another `waiting` one.
    Anything else answers `VALIDATION_ERROR`.
  - Use "before" rather than an index, so two people moving at once both land
    where they meant.
  - The token never changes.
  - The answer is the moved `VisitView`. Permission `visit.update`, written to
    the audit log, and no notification.
- Both apps poll today's list, so the doctor sees a move within the poll
  interval. A live event can replace that once §6 lands.

**The web app then:** gives each waiting row on the assistant's list a drag
handle, plus Move up and Move down for the keyboard, and `inQueueOrder` sorts by
`queuePosition` in place of the token. The mobile app needs the same.

## 12. An assistant sees only the patients of their own locations

**Shipped.** Patients carry location links, and the patient routes and the
live `patients` and `reports` messages use one rule (`canSeePatient`). What
follows is the request as it was sent.

**Before:** patient routes check the clinic, not the location. An assistant
working at one location can search, list and open every patient of the
clinic, including people only ever seen at a location they aren't part of.

**Asked:** a patient is linked to the locations where they were registered,
had a visit, or have an appointment. For a member whose `allowedLocationIds`
isn't `'all'` (the assistant), every route that lists, searches, counts or
opens patients, or takes a patient id, covers only patients linked to one of
their locations. Anyone else answers `NOT_FOUND`. The doctor still sees the
whole clinic. Patients carry no location yet, so store the links, backfill
them, and keep them current. The prompt the user pastes into clinic-api has
the details.

**The web app then:** needs no change. The assistant's Patients page, search
and pickers simply return fewer people.

## 13. A QR that proves a printout is genuine

**Shipped (2 Nov 2026).** On the web, an approved printout shows the server's
QR (it's in "Save as PDF" too), and `/v/:code` is the public page it opens.
What follows is the request as it was sent.

**Before:** the printout's footer has an empty dashed square marked "QR" beside
the Rx ID. Nothing makes a code, and there's nothing to scan to.

**Asked:**

- **The code:** at approval, a random, unguessable verification code (16
  bytes, base64url). Existing approved prescriptions get one by backfill.
- **On the prescription:** `verification: { code, url } | null`, where `url` is
  `VERIFY_BASE_URL/code`.
- **Two public routes, without sign-in and rate-limited per IP:**
  - `GET /verify/:code`: what a pharmacist needs, and no more. That's the Rx
    ID, the date, the doctor and clinic, the patient's initials, age and sex,
    and the medicines, with `valid` or `replaced`.
  - `GET /verify/:code/qr.svg`: the QR image, so the apps need no QR library.
- **The server's own PDF** prints the QR too.

The prompt the user pastes into clinic-api has the details.

**The web app then:**

- shows the QR image in that square on approved printouts; drafts keep "Not
  valid";
- adds a public page at `/v/:code`, outside sign-in, that shows the answer.

## 14. The server's print file: margins, and the web's layout

**Now:** `GET /prescriptions/:id/pdf` stores the page as HTML when
`PDF_RENDERER_URL` is unset, as it is locally. Opened in a browser, that page
runs to the edges of the window, because its margins live only in `@page`,
which applies on paper alone. A renderer that sets its own margins can drop
them too. The layout is also older than the web's page: no left column of
findings, no labels on the patient line, and a different footer. The web's
"PDF" button no longer uses this file; it saves its own page
(`src/lib/pdf`). WhatsApp still sends this link, so patients get the old page.

**Asked:**

- **Margins inside the page:** `@page { size: A4; margin: 0 }`, and the page
  itself a 210 × 297 mm box with 14 mm padding, as the web's `PrintPage` has.
  Then a browser tab, any renderer and paper all show the same margins.
- **The web's layout:** `src/components/printout/PrintPage.tsx` and its parts
  (`PrintLetterhead`, `PrintSidebar`, `PrintRx`), with the sizes in
  `src/theme/theme.css` (`--spacing-a4-*`, `--spacing-print-*`,
  `--text-print-*`).
- **A renderer wherever WhatsApp links go out**, so the link opens a PDF and
  not an HTML page.

**The web app then:** needs no change.

## 15. Foundation: organisation types, permissions, settings

**Shipped (2 Nov 2026).** On the web:

- `useCan` shows and hides actions;
- `useSetting` reads settings and writes the person's own value or the
  clinic's;
- Profile and signature has a specialty picker;
- each location's form has province and city;
- RxDictate's own team lands on `/platform`, a holding page until the admin
  console.

What follows is the request as it was sent.

The design is in `docs/design/organisations-medicines-announcements.md`; this
is its phase 1.

**Asked:**

- **Organisation types:** `clinic` (every existing practice), `platform`
  (RxDictate itself: one, with a `platformAdmin` role and a script that creates
  the first admin), and `company` reserved for phase 3.
- **Permissions:** `GET /me` returns each membership's `organisationType` and
  its `can: Action[]`.
- **Settings:** a registry of settings in `src/shared`, resolved through three
  layers (platform → organisation → user, with locks), behind `GET /settings`,
  `PATCH /settings/organisation` and `PATCH /settings/me`. The first entry is
  `medicines.source`.
- **Structured fields:** the doctor's specialties, from a shared list, and each
  location's province and city.

The prompt the user pastes into clinic-api has the details.

**The web app then:**

- shows and hides on `can`, not on role names;
- reads settings from one hook;
- edits the specialties in Profile and signature;
- edits the province and city in each location's form;
- opens the area that fits the active organisation's type.

## 16. Medicines for doctors and clinics

**Shipped (3 Nov 2026).** On the web:

- the quick medicine line marks each suggestion (your list, clinic list,
  unverified) and offers "Add to my list", "Search all medicines" and keeping a
  typed medicine;
- Settings › Medicines has the mode, the doctor's list and the clinic's;
- Settings › Team adds a medicine manager, who opens on the clinic's list at
  `/medicines`, with the clinic's mode and its lock.

**Still needed from the server, before a clinic can have a second doctor:**
`GET /settings` gives only the value that applies to the caller. A doctor with
their own value can't read what the clinic chose, so the web gives the clinic's
mode and lock to the medicine manager, and a doctor can only lift a lock. A way
to read a clinic's own values would let a doctor set them too.

**Not on the web yet:** a list item's `usual`. Nothing sets one, so the quick
line doesn't read it. The design leaves "my usual" for later.

What follows is the request as it was sent.

The design is in `docs/design/organisations-medicines-announcements.md`; this
is its phase 2.

**Asked:**

- **The national catalog** comes only from a DRAP import script
  (`yarn drugs:import <file.csv>`) and stops growing from what is typed.
- **Existing typed rows** become private to each doctor who prescribed them,
  on that doctor's list, marked unverified.
- **Lists:** the doctor's own and the clinic's, under `/drug-lists/me` and
  `/drug-lists/clinic`, each item with an optional usual dose. A clinic's own
  items and a doctor's typed ones through `POST /drugs`.
- **Usage** per clinic, doctor and drug, counted at approval.
- **Suggestions:** `GET /drugs` applies the caller's `medicines.source`, takes
  `everywhere=true` for a one-off "Search all medicines", and marks each
  result `inMyList`, `inClinicList` and `verified`.
- **Typed medicines:** a line nothing matches becomes the doctor's own
  unverified item when the prescription is approved.
- **The medicine manager:** a clinic role a doctor adds, which manages the
  clinic's list and may set the clinic's medicine mode.
- **Live updates:** a `medicines` topic.

The prompt the user pastes into clinic-api has the details.

**The web app then:**

- shows each suggestion's list and unverified marks, and "Search all
  medicines" and "Add to my list" in the quick medicine line;
- adds Settings › Medicines: the mode, the doctor's list and the clinic's;
- lets a doctor add a medicine manager, who opens on the clinic's list.

## 17. Patients: linking and the patient's own view

**Shipped (3 Nov 2026).** On the web:

- the patient panel has an Online access card: where it stands, invite, "Don't
  share online" and remove access;
- Settings › Patient access has `portal.enabled` and `portal.invites`;
- a patient's upload is marked "From patient" among that patient's reports;
- `/i/:code` explains how to get the app and shows the code;
- the no-clinic page tells a patient to use the phone app.

The patient's own screens are in the mobile app; none of this works for a patient
until they ship.

**Left open by clinic-api in this phase:**

- **Staff page keys, to fix:** `assertOwnKeys` checks only the start of a key, so
  one containing `..` should pass. With the local storage driver, a report could
  point at another clinic's file. Found by reading the code, not exploited. The
  portal checks the whole key, and staff uploads should get the same check.
- A failed SMS still uses up the 24-hour invite limit, because `core/sms` swallows
  failures. This matters once a real gateway exists.
- Correcting a mistyped phone still waits out the 24 hours.

What follows is the request as it was sent.

The design is in `docs/design/organisations-medicines-announcements.md`; this
is its phase 3.

**Asked:**

- **Linking:** a signed-in patient links one record at a time, with a matching
  phone plus a clinic invite or a printed prescription's code.
- **Clinic controls:** the settings `portal.enabled` and `portal.invites`, and
  on a patient: invite, "Don't share online" and remove the link.
- **The patient's view:** `/portal` routes for approved prescriptions, reports,
  appointments, follow-ups and vitals, and uploading a report.
- **When a link ends:** a changed record phone, or 180 quiet days.

The prompt the user pastes into clinic-api has the details.

**The web app then:**

- shows the patient's online access in the patient panel, with its actions;
- adds the two clinic settings;
- labels a patient's upload in the reports inbox;
- adds the public page an invite link opens.

## 18. Review queue, companies and the admin console

**Shipped (11 Nov 2026).** On the web:

- RxDictate's console at `/platform`: the review queue (filters, side-by-side
  comparison, likely duplicates, approve, publish or merge a proposal, reject
  or ask for changes with a note), companies (add with the first admin, edit,
  suspend, reactivate) and RxDictate's own team;
- a company's area at `/company`: products (add, change, discontinue, claim),
  CSV upload checked by the server before anything is sent, its submissions
  (withdraw, correct and send again) and its team, or a page saying it's
  suspended;
- on the clinic's medicine list, "Propose for the catalog", the proposal's
  status and the reviewer's note, and "Send again" when changes were asked;
- the live connection now serves the platform and companies without a
  location, and a suspension closes it and shows the suspended page.

Not on the web: the lock screen in the console and the company's area.

What follows is the request as it was sent.

The design is in `docs/design/organisations-medicines-announcements.md`; this
is its phase 4.

**Asked:**

- **The review queue:** one `submissions` collection, with medicine types now
  and room for announcements later; approve, reject or ask for changes, with
  notes and history.
- **RxDictate's console:** create, edit and suspend companies, invite a
  company's admin, and manage RxDictate's own staff.
- **Companies:** company admins and editors; products added one at a time or by
  CSV, edited, discontinued or claimed from the DRAP list, all through review.
- **Clinics:** whoever manages the clinic's list proposes one of its own items
  to the national catalog.

The prompt the user pastes into clinic-api has the details.

**The web app then:**

- replaces the `/platform` holding page with the console: companies, staff and
  the review queue;
- adds the company's area: products, CSV upload and team;
- adds "Propose for the national catalog" to a clinic's own medicine.

## 19. Found in browser testing of phase 4 (11 Nov 2026)

Status: **Shipped** in clinic-api `b6f1ed3`; the web reads `subject` for a
submission's title. Each was seen in the web app against `3ca4aea`. Where the
server differed: a form it doesn't recognise becomes "Other" as in the DRAP
importer, so it is never a CSV problem; composition stays optional; and a
merged proposal shows beside the national row too.

1. **An approved new product shows no latest review.** `latestSubmissionsFor`
   matches `drugId` only. A `drug.create` has `drugId: null` and only gains
   `resultDrugId` once approved, so its product's `latestSubmission` is null
   on `GET /company/products`. Match `drugId` or `resultDrugId`.
2. **A submission's list row can't name its product.** For `drug.update` and
   `drug.discontinue` the payload carries only what changes, and a claim
   carries only the registration number; `GET /submissions` gives no
   `current`. The queue and the company's list then read "A product" or
   "Registration no. 000355". Add a short summary to `submissionViewSchema`,
   e.g. `subject: { brand, strength } | null` (the live row's, or the
   payload's for a new product).
3. **CSV problems are zod's own text.** A blank brand reads "brand: Too small:
   expected string to have >=1 characters". Say it the way the forms do
   ("Enter the brand name"), or send a code per field the app can word.

## 20. Announcements: a medicine search for the console

Status: **Shipped** in clinic-api `39121de` (15 Nov 2026). The console's
editor now offers a product: choose the sponsor, then one of its medicines.
The server also requires a product's medicine to be the sponsor's own
(`drug.companyId`), refusing anything else with `VALIDATION_ERROR` on
`drugId`, so a medicine no company has claimed can't be promoted.

A `product` announcement needs `drugId`, an active national medicine, but
nobody on the platform can search the catalog: `GET /drugs` needs
`drug.search`, which only doctors and medicine managers hold, and it searches
a clinic's lists. So the console can't start a product announcement; it
offers seminar, event and update, and edits an existing product
announcement without changing its medicine.

Asked: a search of active national medicines for whoever holds
`announcement.create`, e.g. `GET /announcements/products?q=` answering
`{ id, brand, strength, form, company }[]`, independent of any clinic's
lists and of `medicines.source`.

## 21. Found in testing all three apps (15 Nov 2026)

Status: **Shipped** in clinic-api `5207785` (15 Nov 2026). The live socket
also accepts the server's own origin (the Origin's host equals the request's
Host, or `X-Forwarded-Host` behind a trusted proxy), and a signed-in request
counts against its user, an anonymous one against its IP. The limit stays 300
per 15 minutes. Seen with the web app, and the phone app on the iOS simulator,
against a local clinic-api at `39121de`.

1. **The phone's live connection is refused.** React Native's WebSocket on
   iOS sends the API's own address as `Origin` (`http://localhost:3000`
   locally). The upgrade handler checks it against `CORS_ORIGINS` and answers
   403, so the phone shows "Reconnecting…" for good whenever the list isn't
   `*`. The web is unaffected: in development Vite strips `Origin`, and a
   deployed web app's origin is on the list.
2. **The general rate limit counts by IP address.** 300 requests in 15
   minutes is shared by every computer behind one connection, and a clinic's
   reception and doctor usually share one. Browser testing reached it in a
   few minutes, and the web then reads "Can't reach the server". Count a
   signed-in request by its user, and an anonymous one by IP.

## 22. Announcements: chosen doctors, companies' own, allowances, who saw what

Status: **Shipped** in clinic-api `b0977e2` (16 Nov 2026), and on the web
against it. Decided with the product owner on 15 Nov 2026; the design doc
(`docs/design/organisations-medicines-announcements.md`, sections 7 and 9
and Decisions) says the same. Where the server settled what this left open:

- a company's payload is strict at the top level too: `sponsorId`,
  `placements`, `priority` or `maxShows` is a `VALIDATION_ERROR`;
- `POST /company/announcements` answers the submission view, the product
  routes the submission detail;
- an image key is checked by its prefix, the uploading organisation's id;
- `audience-count` from a company refuses clinics or people;
- `?userId=` lists what is published and in its window for them, or that
  they have a record of; `forPerson.inAudience` is the audience match alone;
- a published one moved to another sponsor counts against the new one, in
  the month it was first published.

On the web: the console's editor chooses doctors by name, the list filters
by company and by doctor, "Who it reached" shows for one announcement and for
a sender, a company's page has its allowance, and the review queue shows a
company's announcement as it would look and opens the draft it becomes. A
company has an Announcements page to send one, follow it, and see its totals
and registrations. The two gaps it left are §23, now shipped.

What follows is the request as it was sent.

**Now:**

- The audience already takes `userIds`, but nobody on the platform can find a
  doctor, so the console can't choose one. It only notes how many were chosen
  some other way.
- Only RxDictate's team writes announcements. A company asks outside the app.
- Nothing limits how many announcements a company runs, or how many doctors
  each one reaches.
- The console sees totals only. It can't tell which doctors a company's
  announcements reached, or what one doctor has been shown. A click is counted
  on the announcement, not on the person.
- Filtering the console's list by company needs nothing new: the web now sends
  `sponsorId` (a company, or `none`).

**Asked:**

### 22a. Choosing doctors by name

- `GET /announcements/people?q=&role=&limit=` for whoever holds
  `announcement.create`: people with an active membership in an active
  clinic, matched by name or by phone (local `03…` or E.164). `role` is an
  `AudienceRole`; the console sends `doctor`. Never a patient, a company's
  member or the platform's. Answers `announcementPersonViewSchema[]`:
  `{ id, name, phone, roles: AudienceRole[], specialties, clinics: { id, name }[], cities: string[] }`.
- `announcementViewSchema` gains `people: announcementPersonViewSchema[]`,
  the people `audience.userIds` names, so the editor shows them by name. Someone
  who has left every clinic still appears, with `clinics: []`.
- Nothing else changes: `userIds` already narrows the audience, and
  `audience-count` already counts it.

### 22b. A company sends an announcement for review

- **Permission:** `announcement.submit`, held by `companyAdmin` and
  `companyEditor` (whoever holds `drug.submit`).
- **Submission type `announcement.create`**, with its payload schema in
  `SUBMISSION_PAYLOAD_SCHEMAS`:
  - what it says: `kind`, `title`, `body`, `imageKey`, `link`, `cta`, `event`,
    `drugId`, with the same rules as `createAnnouncementBodySchema`. A
    `product` names one of the company's own active medicines, checked as the
    console's is.
  - what the company would like: `showFrom`, `showUntil`, and an `audience` of
    `roles`, `specialties`, `provinces` and `cities` only. A company never
    names clinics or people; it must not learn who works where.
  - never sent: `sponsorId` is the sending company. `placements`, `priority`
    and `maxShows` are RxDictate's to choose.
- **Images and reach:** `POST /announcements/images` and
  `POST /announcements/audience-count` also for `announcement.submit`, so the
  company can add a picture and see how many people its wishes reach. An image
  key may be used only by the organisation that uploaded it.
- **Approving** (`POST /submissions/:id/approve`, no `decision`) creates the
  announcement as a `draft` from the payload: the company as sponsor,
  `placements: ['inbox.updates']`, priority 0, no cap. It isn't published.
  RxDictate adjusts the audience, slots and dates in the console and publishes
  it there, where the allowance is checked (22c).
- `submissionViewSchema` gains `resultAnnouncementId` (null until approved),
  and `announcementViewSchema` gains `submissionId` (null for one RxDictate
  wrote), so each side links to the other.
- Rejecting, asking for changes, withdrawing and sending again work as for
  products. A company can't edit an announcement once approved; it asks
  RxDictate.
- **What the company sees afterwards:** `GET /company/announcements` (paged),
  everything with this company as sponsor, whoever wrote it: title, kind,
  status, `ended`, dates, and the totals of `announcementStatsViewSchema`.
  Totals only. For its own seminars and events, the registrations as the
  console sees them, since design section 9 lets a sponsor see whoever
  registered: `GET /company/announcements/:id/registrations` and `.csv`.
- **Live:** send the `announcements` topic to the sponsor company too, so its
  list follows a publish or a takedown.

### 22c. A company's allowance

- On the company: `announcementAllowance: { postsPerMonth, peoplePerPost }`,
  each a positive integer or `null` for no limit. Set with `PATCH
/companies/:id` (`company.update`); both `null` by default, so nothing
  changes until RxDictate sets one.
- **What counts:** an announcement with that company as sponsor, in the
  calendar month (Asia/Karachi) it was first published, whoever wrote it. A
  draft doesn't count; one taken down after publishing still does.
- **Checked when publishing** (`POST /announcements/:id/publish`), and on an
  edit that widens a published one's audience:
  - posts used up → `ANNOUNCEMENT_ALLOWANCE_USED` (409),
    `details: { used, allowed, month }`;
  - the audience reaches more people than `peoplePerPost` (the
    `audience-count` number) → `ANNOUNCEMENT_REACH_OVER_ALLOWANCE` (409),
    `details: { reach, allowed }`.
- A company's submission is accepted whatever its allowance; only publishing
  is refused.
- `announcementAllowanceViewSchema`:
  `{ postsPerMonth, peoplePerPost, usedThisMonth, month }`. It goes on the
  console's company view, on the submission detail of an
  `announcement.create` (for the reviewer), and on what the company reads
  about itself.

### 22d. Who saw what (RxDictate's console only)

- **Permission:** `announcement.people.read`, for `platformAdmin`. Never a
  company role. Each read writes an audit entry.
- **Stored per person:** `AnnouncementState` gains `clicks`, `firstShownAt`
  and `lastShownAt`. A `clicked` event adds to the person's `clicks` as well
  as the total.
- **One doctor:** `GET /announcements?userId=` lists what this person is in
  the audience of now (as the slots work it out, over every clinic they're
  active in), and what they have been shown before. Each row gains
  `forPerson: { inAudience, shows, clicks, dismissed, reminded, registered,
firstShownAt, lastShownAt } | null`, filled only when `userId` is sent. It
  combines with `sponsorId`, `status` and `kind`, and needs
  `announcement.people.read`.
- **One company, by doctor:** `GET /announcements/reach?sponsorId=` (a
  company, or `none`) or `?announcementId=`, paged: one row per person shown
  at least one of them,
  `{ person: announcementPersonViewSchema, announcements, shows, clicks, dismissed, lastShownAt }`,
  where `announcements` is how many different ones they were shown, and
  `dismissed` how many they dismissed. Most shows first.
- `GET /company/announcements` stays totals only.

### 22e. The contract, in one list

- actions `announcement.submit` and `announcement.people.read`;
- submission type `announcement.create`, its payload schema,
  `resultAnnouncementId`, and `allowance` on the submission detail;
- `announcementPersonViewSchema`; `people` and `submissionId` on
  `announcementViewSchema`; `forPerson` on it when listed with `userId`;
- `userId` on `listAnnouncementsQuerySchema`; the reach query and row;
- `announcementAllowance` on the company's update body and view;
  `announcementAllowanceViewSchema`;
- the company's announcements list and its views;
- error codes `ANNOUNCEMENT_ALLOWANCE_USED` and
  `ANNOUNCEMENT_REACH_OVER_ALLOWANCE`.

**The web app then:**

- **Editor:** "Chosen doctors" under Who sees it: search by name or phone, each
  one a chip with their clinic. It replaces the "Also limited to…" note.
- **List:** a doctor filter beside the company one, with seen, clicked and
  dismissed on each row.
- **A company's page:** its allowance (editable), this month's use, and
  "Doctors reached" from `/announcements/reach`.
- **An announcement's page:** "Sent by" with a link to its review, and "Who
  saw it" under the totals.
- **Review queue:** the new type, shown as the banner preview with the
  company's wishes and its allowance. Approving opens the new draft.
- **The company's area:** an Announcements page to send one (the editor
  without clinics, people, slots, priority or cap), follow its submissions,
  and see its live ones with totals and registrations.
- The two new error codes get their messages in `errorMessages.ts`.

## 23. A company's announcement in the review queue: its medicine and image

Status: **Shipped** in clinic-api `db47d8f` (17 Nov 2026), pushed to `main`
with `b0977e2`. The server named the shapes differently: the product is
`announcementProductRefSchema` (`AnnouncementProductRef`, the old private
`productViewSchema`, renamed so it isn't confused with
`announcementProductViewSchema`), the image `signedImageSchema`
(`SignedImage`), and the part `SubmissionAnnouncement`. The announcement
views' shapes are unchanged.

On the web: the review's card names the medicine (or says it's gone from the
catalog) and its preview shows the medicine and the image; the company's
editor, correcting one sent back, starts with both. The image and medicine
pickers now start from what was saved (`saved`), the console's view or what
the company sent, instead of from a whole announcement view.

What follows is the request as it was sent.

**Was:** for an `announcement.create`, `GET /submissions/:id` has `current:
null` (the submission's `drugId` stays null) and the payload holds only
`imageKey`. So the reviewer reads "One of the company's own" for a product's
medicine and "Attached" for its image, and sees both only on the draft that
approving makes. The company correcting one sees its chosen medicine as "The
medicine chosen before".

**Asked:** on the submission detail of an `announcement.create`, an
`announcement` part: `{ product: { id, brand, strength } | null, image: {
url, expiresAt } | null }`, the medicine `payload.drugId` names and a signed
link to `payload.imageKey`, for the reviewer and the sender alike.

**The web app then:** shows both in the review's preview and in the
company's editor, and drops the two stand-in lines
(`announcementsCopy.request.medicineLater`, `imageLater`).

## Already known from testing (not web-specific)

- **`PATCH /practice` replaces `features` (and `settings`) whole.**
  `{ features: { templates: true } }` turns voice back on. clinic-api found it
  in phase 1 and left it alone. The web app only ever sends
  `settings.audioRetentionDays`, the one key there is, so nothing breaks
  today. Fix it before either object gains a second key the apps set
  separately.

- The voice extractor overwrote earlier lines on an "update" op, and an op with
  no drug name failed the whole part instead of only that line.
