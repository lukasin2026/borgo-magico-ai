# Automation & Sunday Weekly Report Guide

This repository contains **zero personal data** (no child names, emails, or real Drive folder IDs). Follow these 5-minute steps to connect your own private Google Sheets + Drive weekly reporting loop:

## 1. Create Google Drive Subfolders
Create these 5 folders inside your private learning folder:
- `01_Sessions`
- `02_Art_Portfolio`
- `03_Packs`
- `04_Reports`
- `05_Completed_Packs_Archive`

## 2. Deploy Google Apps Script
1. Go to https://script.google.com/ and create a new project.
2. Paste the contents of `google-apps-script/Code.template.gs`.
3. Fill in your own `ROOT_FOLDER_ID`, `SESSIONS_FOLDER_ID`, `ART_FOLDER_ID`, `PACKS_FOLDER_ID`, `REPORTS_FOLDER_ID`, a random `SYNC_TOKEN`, and optional `REPORT_RECIPIENTS`.
4. Run `setupDatabase` once (authorizes Sheets & Drive).
5. Run `installWeeklyReportTrigger` once (schedules **Sunday 20:30 Europe/Rome** automatic Markdown weekly report generation into `04_Reports/` + optional email).
6. Click **Deploy → New Deployment → Web App**, Execute as: **Me**, Who has access: **Anyone**. Copy the `/exec` URL.

## 3. Pair on iPad / Browser
1. Open the app → **Genitori** (solve the multiplication gate) → **Cloud & Audio**.
2. Paste your `/exec` URL and `SYNC_TOKEN` → **Save → Test → Sync Now**.

## 4. Validate & Inspect Progress Locally
```bash
node scripts/season-tools.mjs validate
node scripts/season-tools.mjs manifest
python3 scripts/check_progress.py /path/to/Borgo_Magico_Learning_Analytics.xlsx
```
When `needsNewSeason` is `true` (`seasonCompletionPct >= 80%`), drop a new validated JSON curriculum pack into `03_Packs/` on Google Drive (or import it in Parent Corner).
