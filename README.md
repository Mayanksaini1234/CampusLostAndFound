# Campus Lost & Found Management Portal

A browser-only academic prototype for reporting campus belongings, browsing listings, submitting claims, and administering recovery workflows. Built with HTML5, CSS3, and vanilla JavaScript; all data is stored in browser LocalStorage.

## Run

Open `index.html` directly, or serve this folder with VS Code Live Server. No install or backend is needed. Data belongs to the current browser and origin; use the same origin for persistence.

## Demo accounts

- Administrator: `admin@jiit.edu` / `Admin@123`
- Student: `aarav@jiit.edu` / `Student@123`
- Faculty: `meera@jiit.edu` / `Faculty@123`

Register additional users through the registration page. These demo passwords are for demonstration only.

## Modules

Landing, registration/login, user dashboard, lost/found reporting, searchable/filterable browse and item details, claims, reports, notifications, profile, and administrator dashboards for users, items, and claims.

## Data and limitations

The first visit seeds demo users, categories, items, claims, and notifications. Collections use `campus_*` LocalStorage keys. Browser-only authentication is not secure: users can inspect or modify stored data, and it does not provide real identity verification, server-side authorization, or multi-device synchronization. Image uploads are limited to 1 MB to reduce storage pressure.

## Folder structure

HTML pages live at the root and in `admin/`; shared presentation is in `css/`; storage initialization, validation, and page behavior are centralized in `js/app.js` for an easy-to-follow student prototype.

## Manual workflow checks

1. Register or sign in with one of the demo accounts.
2. Create a lost or found report; confirm it appears in Browse and My Reports.
3. Open a found listing and submit a claim; confirm it appears in My Claims and Admin Claims.
4. Sign in as admin, approve/reject a claim, and mark its item resolved.
5. Check Notifications and confirm resolved items disappear from active browsing.
6. Refresh the page and confirm LocalStorage data persists.
