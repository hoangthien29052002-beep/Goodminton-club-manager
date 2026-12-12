# Goodminton Club Manager

A small static website for organizing badminton classes. It uses HTML, CSS, JavaScript, and Supabase. Students, classes, attendance, and fees are loaded from and saved to Supabase. The old management data in this browser's `localStorage` is not read, changed, or uploaded.

The site includes basic PWA metadata. It does not use a Service Worker or offline caching; an Internet connection is required for Supabase and the CDN libraries.

## Run the website

1. In Supabase Dashboard, open **Project Settings → API** and copy the **Project URL** and **Publishable key**.
2. Put those two values in `supabase-config.js`. Use only the publishable key; never put a `secret` or `service_role` key in this website.
3. Make sure your email/password account already exists in **Supabase Authentication → Users**. This website does not create accounts.
4. Open the project with VS Code **Live Server** (recommended) at a local address, or open `index.html` in Microsoft Edge or Google Chrome for ordinary local testing. The Supabase JavaScript client is loaded from a CDN, so an internet connection is required.
5. Sign in with your Supabase email and password. The website loads `students` and `classes`; Overview and Fees load `fees` and its related students from Supabase.
6. Use Overview, Students, Classes, Attendance, and Fees. Open the gear menu beside the language toggle to choose **My Calendar**, **Data backup**, or **Sign out**. Click **Tiếng Việt** to switch language.

If the lists are empty, the database may be empty or RLS may be filtering rows. Check the owner User ID in the RLS policies if you expect existing records.

## Important data warning

Students, classes, attendance, and fees are stored in Supabase and are available across devices after signing in. The previous `shuttle-club-manager-v1` localStorage data is deliberately left untouched and is not imported.

- The language choice remains in this browser's `localStorage`.
- Fees are created only when you submit the fee form; adding a student does not create a fee automatically.
- Each fee uses a `studentId` reference and a `period` in `YYYY-MM` format. The database should have a unique constraint on (`studentId`, `period`) and owner-only RLS policies.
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

### Record attendance

1. Open **Attendance**.
2. Choose a class and date.
3. Change a student's status to Present or Absent; the website confirms the change with Supabase before updating the list.
4. Choose **Not marked** to remove that student's attendance record for that class and date.

### Manage fees

1. Open **Fees** and click **Add fee**.
2. Choose a student, month, amount in VND, and a status (`Due`, `Paid`, or `Overdue`).
3. Click **Save fee**. The page displays the student name, month/year, amount, and saved status.
4. Click **Edit** to change the amount or status. Student and period remain unchanged for an existing fee.
5. A second fee for the same student and period is rejected.

## Existing local data

The old `shuttle-club-manager-v1` data is not used by the new application and is not automatically deleted or transferred. Do not clear browser data if you want to keep that legacy copy.

## Project files

- `index.html` — page structure and edit dialogs
- `styles.css` — colors, layout, tables, and mobile styles
- `app.js` — navigation, Supabase sign-in, and student/class/attendance/fee operations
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
4. Mark, edit, and unmark attendance for a chosen class/date, then reload and confirm it persists.
5. Create one fee for a student/month you choose, edit its amount and status, reload, and confirm the record remains.
6. Try creating another fee for the same student/month; it should be rejected. Confirm the Dashboard outstanding amount and fee reminders change.
7. Check the displayed error if Supabase is unavailable or RLS denies an operation. These checks should use only records you approve on your own project.
8. Open the gear menu and choose **Data backup**, then download the JSON. Check `formatVersion: 2`, `backedUpAt`, all five `tables` (including `class_schedules`), matching `counts`, and that each schedule's `class_id` exists in `classes`. On iPhone, use Safari's download controls to save the JSON to Files and confirm it can be opened.
