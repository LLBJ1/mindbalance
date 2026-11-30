# Test results — MindBalance 1.1.6

## Passed
- Node syntax checks for all JS files (app, vault, device, smart, UI, SW).
- Real Node WebCrypto: legacy PBKDF2/AES-GCM password envelope opens with original password, wrong password rejects; non-extractable AES-GCM key encrypts/decrypts with new helper, wrong key rejects, no plaintext sample in envelope; backup re-encrypted with password and opens in original format.
- Chromium DOM test using mock OAuth, mock Sheets/Drive, mock localStorage, mock vault/device storage: default public Client ID used; fresh Google-first login finds unique database, validates Events and reads existing task; task save/append and pending acknowledgement; reject different Google account before opening device-mode vault; reopen correct account; explicit conversion from device to password and back, data preserved; new separate mock device reads same shared database; no files => stays on gate without creating duplicate; multiple files => explicit choice, no automatic selection; UI widths 320/390/1024/1440 and no page JS errors.
- App event header, data types, KEY/VKEY prefix and vault envelope format unchanged (deviceId metadata added only in Google mode); no embedded private Spreadsheet ID, access token or client secret.

## Not validated end-to-end
Actual HTTPS test navigation was blocked by administrator policy (ERR_BLOCKED_BY_ADMINISTRATOR). Browser DOM tests simulate storage, crypto and Google APIs; WebCrypto separately tested with real cryptography. Real IndexedDB CryptoKey structured-clone storage, OAuth permissions/Client ID, live Google Drive search, Google Sheets writes, actual PWA service-worker update/offline and Safari/iPad require testing on deployed GitHub Pages. The provided user-specific public Client ID is taken from the earlier setup screenshot; not validated against live OAuth. Test with dummy data first. No security audit performed. Existing simultaneous write conflict limitations remain.
