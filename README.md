# MindBalance v1.3.0 — Ocean Experience Edition
Static PWA for GitHub Pages and personal Google Sheets. No additional paid service or AI API. Update all devices from v1.2.0 after syncing and exporting encrypted backups. Upload all files to the existing repository root and approve the PWA update. Thai manual: `คู่มือ.html`.

## Additions
- Recovery space with optional synthesized sound and rest timer; Health Plus (manual inventory, sleep rhythm, health notes, selected doctor report); Daily Review; in-app Notification Center with quiet hours; four themes and local widget preferences; local Global Search.
- Optional Google Calendar read-only authorization, separate from the four original sign-in scopes. Select events and import local copies, default generic event titles, no outbound write. Enable Calendar API and add calendar.events.readonly and calendar.calendarlist.readonly only if needed.
- Teacher Hub CSV/JSON bridge for minimal teaching events/tasks, preview and deduplication; direct school API not available. Prior JSON importer retained.

## Compatibility / privacy
Existing Events A:F header, storage keys, vault.js, device.js, original account and public OAuth Client ID retained. New types healthExtra, healthNote, dailyReview require all devices on 1.3.0 before writing new records; do not roll back to old clients after that. Sheets is not end-to-end encrypted; keep Restricted. Google-only mode stores an encryption key in the browser, weaker than password vault mode. Auto sync and notification center work in the foreground only. No background health alerts, no medical recommendations. Avoid concurrent edits to the same record. Theme/preferences are local. Calendar copies are not live/two-way sync. No embedded client secret or spreadsheet ID. Backups merge missing records. See TEST-RESULTS.md for validation boundaries.
