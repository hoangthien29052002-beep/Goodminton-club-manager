# Goodminton Club Manager

A small static website for organizing badminton classes, built with HTML, CSS, JavaScript and Supabase. It manages students, classes, attendance, fees, monthly expenses and a personal calendar. The old management data in this browser's `localStorage` is not read, changed, or uploaded.

The site includes basic PWA metadata. It does not use a Service Worker or offline caching; an Internet connection is required for Supabase and the CDN libraries.

## Supabase setup

This repository does not contain the SQL that creates `students`, `classes`, `class_schedules`, `attendance` and `fees`, their RLS policies, or the `public.is_data_owner()` function. They must already exist in your project; the files below cannot build a project from scratch.

### Migration inventory

Each file is run by hand in the Supabase SQL Editor, after a backup. **Nothing in this repository records or verifies which files have been applied to your project.** The SQL files are still under review: except for an earlier version of `goodminton-class-rpc.sql`, they are kept in the owner's local folder and are not committed.

| File | Contents | Notes |
| --- | --- | --- |
| `goodminton-class-rpc.sql` | `save_class_with_schedules`, `save_class_with_fee_type` | The first function uses `CREATE FUNCTION`, so the file fails as a whole if it already exists |
| `goodminton-fee-rpc.sql` | `class_fee_policies`, `fee_credit_settlements`, first `save_fee_with_credits` | Earlier design; superseded by the next file |
| `goodminton-fee-simplify-migration.sql` | Current fee policy types and fee RPC | Drops `class_fee_policies.refund_policy` |
| `goodminton-calendar-migration.sql` | Calendar tables, RLS, `split_personal_schedule` | Refuses to run if the tables exist |
| `goodminton-calendar-stop-migration.sql` | `stop_personal_schedule` | After the calendar migration |
| `goodminton-expenses-migration.sql` | `expenses` table and RLS | |
| `goodminton-verify-readonly.sql` | Read-only checks of the live project | Not a migration; safe to run |
| `goodminton-fee-active-guard-proposal.sql` | **Proposal, not applied**: block new fees for non-Active students | Read the header first |

## Run the website

1. In Supabase Dashboard, open **Project Settings → API** and copy the **Project URL** and **Publishable key**.
2. Put those two values in `supabase-config.js`. Use only the publishable key; never put a `secret` or `service_role` key in this website.
3. Make sure your email/password account already exists in **Supabase Authentication → Users**. This website does not create accounts.
4. Open the project with VS Code **Live Server** (recommended) at a local address, or open `index.html` in Microsoft Edge or Google Chrome for ordinary local testing. The Supabase JavaScript client is loaded from a CDN, so an internet connection is required.
5. Sign in with your Supabase email and password.
6. Use Overview, Students, Classes, Absence, Fees, Income & Expenses, My Calendar and Data backup. Click **Tiếng Việt** to switch language.

If the lists are empty, the database may be empty or RLS may be filtering rows. Check the owner User ID in the RLS policies if you expect existing records.

## Important data warning

Data is stored in Supabase and is available across devices after signing in. The previous `shuttle-club-manager-v1` localStorage data is deliberately left untouched and is not imported. Only the language choice is kept in this browser. Do not enter sensitive personal information.

### Fees

- Fees are **saved to Supabase** when you press the save button after a preview. Opening the calculator or previewing writes nothing.
- One fee per student and period (`YYYY-MM`), enforced by `fees_studentId_period_key`.
- Automatic fees are saved through `save_fee_with_credits`; Manual fees are written to `fees` directly. Replacing an existing unpaid fee asks for confirmation. The calculator never recalculates a Paid fee.
- `monthly_fixed` classes use the entered monthly amount with no absence refund. `per_session` classes charge scheduled sessions × (coach + court rate) and carry the coach-rate refund for recorded absences into the next period.
- The calculator roster contains only **Active** students. This is checked by the app, not by the database.
- From the fee list you can mark a fee Paid, edit it or delete it. Editing or deleting a Paid fee is allowed after a confirmation.

### Data backup

**Data backup** downloads a JSON file (`formatVersion: 3`) with every row visible to the signed-in account from: `students`, `classes`, `class_schedules`, `attendance`, `fees`, `class_fee_policies`, `fee_credit_settlements`, `expenses`, `personal_schedules` and `personal_schedule_exceptions`.

- Every table is read in pages with exact counts; a count change, duplicate row or failed request cancels the whole backup.
- The last five tables are optional. If one does not exist in your project it is listed in `missingTables`, is absent from `tables` and `counts`, and the app shows a warning.
- Schedule, fee policy, settlement and calendar exception references are checked against their parent rows.
- Version 3 keeps every version 2 key and adds tables and `missingTables`.
- The tables are read one after another, not as one database snapshot. Do not edit data in another window while a backup runs.
- The file does not contain the database schema, functions, policies or accounts. There is no restore feature. Keep the file private (`.gitignore` excludes `goodminton-backup-*.json`) and keep Supabase backups too. Before any restore, have the file and an import plan reviewed and tested on a separate project.

### Calendar

- Class sessions come from `class_schedules` and are read-only here. Personal schedules are one-off or weekly.
- For a weekly schedule you can change or cancel one day, change this and future days (split), stop repeating from a day, edit the whole series, or delete it. Stopping or deleting removes the affected exceptions after a confirmation.
- A change is reported as saved only when Supabase confirms the affected row, or the database function succeeds. Current data is reloaded before editing, stopping or deleting. Editing the same schedule on two devices at the same moment can still let the later save win.
- "Today", the default attendance date and the default fee period use `Asia/Ho_Chi_Minh`.

### Known limitations

- Class capacity is shown but not enforced.
- Deleting a student or class relies on database foreign keys that are not defined in this repository.
- Paid-fee and later-period protections for editing and deleting run in the browser, not in the database.
- Attendance has a browser-side duplicate check; no unique constraint is defined here.
- Lists load all rows, so large histories take longer to open.
- The automated tests use fake data. They do not execute `app.js` in a browser or any SQL.

## PWA and GitHub Pages release

The manifest uses relative `start_url`, `scope`, and icon paths, so it can work at a GitHub Pages project URL inside a repository subfolder. GitHub Pages serves the production site over HTTPS. On iPhone, open the deployed HTTPS page in Safari, use **Share → Add to Home Screen**, and choose **Open as Web App** if that option is shown.

No automatic deployment workflow is included. GitHub Pages publishes the `main` branch. Work on `dev`. Before releasing:

1. Run the tests and try the app with Live Server.
2. Check that every script referenced by `index.html` is committed.
3. Apply any SQL the new code needs, after a backup.
4. Merge `dev` into `main` and push only when you approve the release.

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

1. Open **My Calendar** from the sidebar, or from **More** on a phone.
2. Switch between day and week view, move with previous/next, or return to **Today**.
3. Tap a class session to see class details, or a personal schedule to edit, cancel, stop or delete it. Add schedules with the add button or by tapping an empty slot.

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
2. Click **Calculate this month's fees**. Choose a month, class, whole class or one student, and Automatic or Manual, then press **Preview fees**.
3. Set each class to `monthly_fixed` or `per_session` under **Classes**. Rates are suggested from the nearest earlier Automatic fee when they agree.
4. Check every row. A student can be switched to Manual with a final amount; Manual does not apply carried credit.
5. Save, and confirm any replacement. If some rows fail, saving again retries only those.

## Existing local data

The old `shuttle-club-manager-v1` data is not used by the new application and is not automatically deleted or transferred. Do not clear browser data if you want to keep that legacy copy.

## Project files

- `index.html` — page structure and edit dialogs
- `styles.css` — colors, layout, tables, and mobile styles
- `app.js` — navigation, Supabase sign-in, and student/class/attendance/fee operations
- `data-utils.js` — complete paginated reads with exact counts
- `backup.js` — backup export
- `calendar-utils.js`, `calendar-data-utils.js` — recurrence rules and calendar reads/writes
- `class-schedule-utils.js`, `expenses-utils.js` — class schedules and expenses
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
8. Use demo data for the calculator tests (saving writes to the database): whole class and single student, monthly fixed and per-session, Manual override, prior credit carry-forward, Paid-row protection, nearest prior Automatic rate, missing periods, and differing rates. Confirm opening the calculator, changing the class/month, and previewing do not write data, while saving does.
9. On an iPhone-sized viewport, confirm pages do not overflow horizontally and wide tables scroll inside their container.
10. Check the displayed error if Supabase is unavailable or RLS denies a read. Automated tests use fake records; manual checks should use only records you approve on your own project.
11. Open **Data backup** and download the JSON. Check `formatVersion: 3`, `missingTables`, all tables with matching `counts`, and on iPhone that the file saves to Files and opens.
12. On iPhone, open the app in Safari using Live Server's network URL, verify the fee filters and list fit the screen, and check that the table can scroll horizontally without overflowing the page.
