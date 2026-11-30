# Test results v1.3.0

## Verified in this development environment
- `node --check` for all JS; source derived from original v1.2.0 ZIP. The existing encryption implementation and device module are unchanged.
- Chromium DOM with mock OAuth, Google Sheets/Drive, Calendar API, vault and device store: Google-first automatic discovery, write/acknowledgement, reject wrong account and reopen correct account, password/device modes, second clean simulated device loads same sheet, no duplicate sheet when not found, explicit sheet choice on ambiguity.
- Regression: Ocean Journey, Mood Calendar, medication records/logs/side effects/appointments, wallet exact satang and edit, old teaching JSON dedup, focus progress, Rescue, discreet mode and original new-module records loaded on simulated second device.
- Added modules: manual inventory, health notes and report preview; daily review and privacy-aware search; theme and widget preferences; recovery timer and notification view; Calendar separate auth, minimal import and dedup; teacher CSV task import. Local mocked pending queue successfully synced. No JS page errors or horizontal overflow in tested pages at 320/390/768/1024/1440px.
- Final pass after fixes to notification rendering, draft selection, and cancellation checks: see same test coverage above.

## Not verified / limitations
No actual Google OAuth/API or production deployment; no Safari/iPad physical testing, PWA upgrade/offline, real IndexedDB or cryptographic security audit, audio playback quality, PDF print output, simultaneous cross-device writes, or actual classroom API testing. Browser tests used mock storage/crypto; not a security audit. New health/review types require all clients updated. Sheets is not end-to-end encrypted. Calendar is read-only selected copy import, not live two-way synchronization; teaching bridge is file-based, no direct API. No student data should be included. Local UI preferences do not sync. No background medication reminders. Backup import merges missing records rather than full overwrite. Actual data and backup files must never be uploaded to GitHub.
