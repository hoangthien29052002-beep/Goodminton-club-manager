# Goodminton Club Manager

A small static website for organizing badminton classes. It uses HTML, CSS, JavaScript, and Supabase. Students, classes, and attendance are loaded from and saved to Supabase. Existing fee records are loaded for viewing; the fee calculator is currently preview-only and does not write fee data. The old management data in this browser's `localStorage` is not read, changed, or uploaded.

The site includes basic PWA metadata. It does not use a Service Worker or offline caching; an Internet connection is required for Supabase and the CDN libraries.

## Run the website

1. In Supabase Dashboard, open **Project Settings → API** and copy the **Project URL** and **Publishable key**.
2. Put those two values in `supabase-config.js`. Use only the publishable key; never put a `secret` or `service_role` key in this website.
3. Make sure your email/password account already exists in **Supabase Authentication → Users**. This website does not create accounts.
4. Open the project with VS Code **Live Server** (recommended) at a local address, or open `index.html` in Microsoft Edge or Google Chrome for ordinary local testing. The Supabase JavaScript client is loaded from a CDN, so an internet connection is required.
5. Sign in with your Supabase email and password. The website loads `students` and `classes`; Overview and Fees load `fees` and its related students from Supabase.
6. Use Overview, Students, Classes, Absence, and Fees. Open the gear menu beside the language toggle to choose **My Calendar**, **Data backup**, or **Sign out**. Click **Tiếng Việt** to switch language.

If the lists are empty, the database may be empty or RLS may be filtering rows. Check the owner User ID in the RLS policies if you expect existing records.

## Important data warning

Students, classes, attendance, and fees are stored in Supabase and are available across devices after signing in. The previous `shuttle-club-manager-v1` localStorage data is deliberately left untouched and is not imported.

- The language choice remains in this browser's `localStorage`.
- The Fees page reads existing fee records and offers calculation previews only. No fee records are created or changed from the current calculator.
- Each fee uses a `studentId` reference and a `period` in `YYYY-MM` format. The Supabase project has the confirmed `fees_studentId_period_key` unique index on (`studentId`, `period`) and should retain owner-only RLS policies.
- The Fees page filters the current month by default and can combine month, class, and payment-status filters. Existing fees without `class_id` remain visible under **All classes**.
- Fee details show only values stored on that fee record. Fee records are read-only in the current preview phase.
- Automatic mode is the default. Each class stores one of two fee types: `monthly_fixed` or `per_session`; class names do not determine fee behavior. A monthly-fixed fee uses the entered monthly amount and creates no absence refund. A per-session fee uses the class schedule count times the coach and court rates, then carries coach-rate refunds for recorded absences into the next automatic period.
- Manual mode previews the entered final amount without applying or recalculating automatic credits. Automatic and Manual previews do not write data; a separate save implementation will be considered after preview behavior is validated.
- `fees-utils.js` contains independently tested schedule, fee, absence-refund, credit-chain, and prior-rate suggestion logic. Paid fee records are shown unchanged in previews.
- PWA icons are generated from the supplied `app-icon.png` without cropping or changing the artwork: `apple-touch-icon.png` (180×180), `icon-192.png`, and `icon-512.png`.
- There is no Service Worker. The app does not cache private data, API responses, or login information, and is not designed to work offline.
- Keep appropriate backups of your Supabase project.
- **Data backup** downloads a JSON file (`formatVersion: 2`) containing every row visible to the signed-in account under RLS from `students`, `classes`, `class_schedules`, `attendance`, and `fees`. It uses exact counts and pagination, verifies schedule-to-class references, and does not upload data or store a copy in the app. Keep downloaded backup files in a secure location; `.gitignore` excludes files named `goodminton-backup-*.json`.
- A backup file is not an automatic restore mechanism. Before any restore, keep the original file unchanged, verify its format/version, record IDs, row counts, and foreign-key relationships, and take a fresh Supabase backup. Have a database administrator review and test an import plan on a separate environment first; only proceed with an explicitly approved recovery plan. Do not execute unreviewed replacement/deletion SQL on production.
- Do not enter sensitive personal information.

## PWA and GitHub Pages release

The manifest uses relative `start_url`, `scope`, and icon paths, so it can work at a GitHub Pages project URL inside a repository subfolder. GitHub Pages serves the production site over HTTPS. On iPhone, open the deployed HTTPS page in Safari, use **Share → Add to Home Screen**, and choose **Open as Web App** if that option is shown.

No automatic deployment workflow is included. Once Git for Windows is installed and this folder is initialized as a repository:

1. Keep `main` as the stable release branch and create `dev` for development. Work and test locally with Live Server on `dev`.
2. Do not merge or push `dev` while testing. When you personally approve a release, merge `dev` into `main` locally.
3. In GitHub, create a repository yourself and add it as the remote; no repository or remote is created by this project.
4. In repository **Settings → Pages**, choose deployment from a branch, select `main` and the repository root (`/`). Turn on **Enforce HTTPS** when available.
5. Only push `main` after approving the release. GitHub Pages then updates the production site from `main`; commits or pushes to `dev` do not deploy.

Git is not currently available in the development environment, so no Git repository, `main`/`dev` branches, remote, or Pages settings have been created. After installing Git for Windows, you can initialize the branches from this folder in the VS Code terminal:

```powershell
git init -b main
git add .
git commit -m "Initial stable version"
git switch -c dev
```

Do development and local testing on `dev`, and save your work there with commits. Only after you approve a release, merge it into `main`:

```powershell
git switch main
git merge dev
```

After you create a GitHub repository and configure Pages for `main`, pushing `main` is the release action that updates production. Do not push `dev`; no commands here have been run and no remote is configured. The `.gitignore` excludes local backups, editor settings, and `.azure` planning files from a future `git add`.

Before publishing, review `supabase-config.js`: the Project URL and Publishable Key are intended to be visible in a browser. Never commit a password, Supabase Secret Key, or `service_role` key. The Publishable Key is safe to expose only when Supabase RLS correctly protects every table. This project cannot verify the live project’s RLS or account permissions; check those in Supabase before publishing.

## How to use it

### Add a student

1. Open **Students**.
2. Click **Add student**.
3. Enter the student's name and optional phone number, then choose a class and learning status.
4. Click **Save student**.

### Add or edit a class

1. Open **Classes**.
2. Click **Add class** or edit an existing class.
3. Enter the name, coach, capacity, and at least one weekly session. Each session has its own weekday, start time, and duration; a class can meet once per weekday.
4. Click **Save class**.
5. Search by class name or coach, filter by a scheduled weekday, or click a class name to view its sessions and enrolled students.

## My Calendar

1. Open the gear menu, then choose **My Calendar**.
2. The current Monday-to-Sunday week is shown from the already loaded `classes` and `class_schedules` data. Use **Previous week**, **Next week**, and **Today** to navigate.
3. Click any session card to open that class's existing details dialog. The calendar is read-only and does not create calendar records.

### Record an absence

1. Open **Absence** and choose a date. The class filter starts at **All classes** and shows each class scheduled for that weekday, ordered by start time and class name. Choose one class to show only that class.
2. Each scheduled class appears in its own group with its session time and enrolled students. Changing the date resets the class filter to **All classes**; the selected date is retained while navigating during the current page session.
3. The app enables **Record absence** only for classes with a session on the chosen weekday in `class_schedules`. Classes with multiple weekly sessions are supported.
4. Click **Record absence** for an absent student. Only that student's row changes after Supabase confirms the `Absent` row.
5. Click **Cancel record** to remove that matching `Absent` row. Existing `Present` rows are preserved and are never changed by this screen.
6. You can view saved absence history on past dates, including dates that are no longer scheduled. On an unscheduled date, new absence records are disabled.

### Monthly absence summary

1. On **Absence**, click **📊 Absence summary**.
2. Select a month, year, and either all classes or one class. The initial filters use the current month/year and all classes.
3. The summary shows students with absences, total distinct student-days absent, and the dates in ascending order. Dates use `DD/MM/YYYY`.
4. Click **Back to absences** to return. The summary reads only `Absent` rows from `attendance`; it does not save local state or change attendance or fees.

### Manage fees

1. Open **Fees**. The list initially shows the current month; combine the month, class, and status filters or choose **Reset filters**. Legacy records without a class remain visible when **All classes** is selected.
2. Click **Calculate this month's fees** to open the calculator. Choose a month, class, whole-class or single-student scope, and Automatic (default) or Manual. Opening the page or calculator does not calculate or save anything; press **Preview fees** to read the schedule, absences, roster, and fee history and inspect every result.
3. Configure each class as `monthly_fixed` or `per_session` from **Classes**. Automatic monthly fixed uses the entered monthly amount and creates no absence refund. Per session counts `class_schedules`, uses coach and court rates per session, and generates a coach-only credit for each recorded absence; unused credits carry into the next automatic period. Selecting a class and period fills the rates from the nearest earlier Automatic fee records, if available; different rates leave the inputs blank with a warning, and no suggestion is calculated or saved automatically.
4. The preview allows individual students to switch to Manual and enter a final amount. Manual does not apply existing credits or recalculate the amount. Paid rows remain unchanged.
5. The calculator is preview-only: it does not create, edit, or overwrite fee records. Review the result on screen; existing fee records and their details remain available below.

## Existing local data

The old `shuttle-club-manager-v1` data is not used by the new application and is not automatically deleted or transferred. Do not clear browser data if you want to keep that legacy copy.

## Project files

- `index.html` — page structure and edit dialogs
- `styles.css` — colors, layout, tables, and mobile styles
- `app.js` — navigation, Supabase sign-in, and student/class/attendance/fee operations
- `attendance-utils.js` — guarded absence writes, paginated monthly reads, and absence aggregation
- `fees-utils.js` — isolated fee math, schedule counts, filters, and credit-chain validation
- `supabase-config.js` — Supabase Project URL and publishable key
- `manifest.webmanifest` — install name, colors, display mode, and relative scope/start URL
- `app-icon.png` — supplied source artwork for the app icons
- `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` — generated size-specific app icons
- `.gitignore` — excludes local backup and planning files from future Git commits
- `README.md` — beginner instructions

## Manual checks

1. Sign in and confirm students/classes load from Supabase; empty tables should show empty lists, not sample records.
2. With a record you are prepared to create, add/edit/delete a student and class; confirm the UI changes only after Supabase responds.
3. Reload and confirm the server data appears again.
4. Run the fake-data-only automated tests with `node --test tests/*.test.js`.
5. On an absence date shared by multiple classes, confirm **All classes** shows separate groups in schedule order, then filter each class. Record/cancel an absence in each group and confirm the other groups and existing `Present` rows remain unchanged. Change to a date with no classes, then reload to verify saved results.
6. Open **Absence summary** and check all classes and one class, another month/year, multiple absences for one student, and the empty state. Confirm duplicate student/date rows count once and `Present` rows are excluded.
7. Check the Fees page's default current-month filter, combine class and status filters, reset them, and confirm legacy classless fees appear under **All classes**. Open a record's details and confirm absent calculation fields are not fabricated.
8. Use fake/demo data for the calculator tests: whole class and single student, monthly fixed and per-session, Manual override, prior credit carry-forward, Paid-row protection, nearest prior Automatic rate, missing periods, and differing rates. Confirm opening the calculator, changing the class/month, and previewing do not write data.
9. On an iPhone-sized viewport, confirm the fee page does not overflow horizontally; the preview table should scroll inside its own container. Verify the day-one reminder is shown without starting a calculation.
10. Check the displayed error if Supabase is unavailable or RLS denies a read. Automated tests use fake records; manual checks should use only records you approve on your own project.
11. Open the gear menu and choose **Data backup**, then download the JSON. Check `formatVersion: 2`, `backedUpAt`, all five `tables` (including `class_schedules`), matching `counts`, and that each schedule's `class_id` exists in `classes`. On iPhone, use Safari's download controls to save the JSON to Files and confirm it can be opened.
12. On iPhone, open the app in Safari using Live Server's network URL, verify the fee filters and list fit the screen, and check that the table can scroll horizontally without overflowing the page.
