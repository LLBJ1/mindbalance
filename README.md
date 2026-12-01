# MindBalance v1.3.5 — Ocean Design System

Full cumulative release from v1.3.4. Sync and export an encrypted backup before uploading all 24 files (including .nojekyll) to the existing GitHub Pages repository. New design.css is in the service-worker shell. Shared presentation tokens, theme-aware controls, labels, selected states, icon normalization and typography across the 24 pages. No new API scopes or data schema changes. Previous Rescue and sleep fixes retained. See คู่มือ.html and TEST-RESULTS.md.

# MindBalance v1.3.4 — Ocean Sleep Hotfix
Full update from v1.3.3; preserves previous Rescue fix. Sleep interval estimate supports midnight crossing, manual hours override, equal-time ambiguity and skip. Existing sleep/bed/wake fields, OAuth, vault and event schema unchanged. Sync and export encrypted backup before replacing all 23 files. No new Google settings.

# MindBalance v1.3.3 — Ocean Rescue Hotfix
Full update of v1.3.2. Sync and export an encrypted backup before uploading all 23 files to the existing GitHub Pages repository. No OAuth, Sheets, schema or storage key change.

Changes: compact Ocean Rescue cards, explicit SVG icons (no heuristic duplicate), readable theme-aware text, selected state and result scroll, reduced motion support. All existing features are retained; only the targeted UI was retested. See TEST-RESULTS.md and คู่มือ.html.

# MindBalance v1.3.2 — Ocean App Library Edition
Full update of v1.3.1 (includes v1.3.0 features). Upload all 23 files to the existing repository root after syncing and exporting encrypted backups. No new Google Cloud project, Client ID, Sheet or scopes are required for this UI-only update. See `คู่มือ.html`.

- 20 original menu destinations, grouped into four categories; original menu remains a fallback if enhancement fails.
- Responsive grid: 3 / 4 / 5 / 6 columns; consistent SVG outline menu icons; Thai/English menu search and aliases.
- Favorites, recent menus (max 6), hide/show, move within category, reset. Settings and support cannot be hidden. Preferences are local to each browser; recent history pauses in discreet mode and can be disabled/cleared. No health record or query is added to this preference store.
- Noto Sans Thai loopless via existing Google Fonts, system fallback; no bundled font files. Emoji retained in expressive check-in and some existing content.
- Existing 24 pages, 16 forms, original Events A:F, OAuth, vault/device, storage keys and schema retained. No additional paid service. Real-device OAuth/PWA/font delivery unverified. See TEST-RESULTS.md.
