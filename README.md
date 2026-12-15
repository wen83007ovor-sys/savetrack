# savetrack

A single-page budgeting PWA. No backend, no build step — `index.html` loads
`script.js` and `style.css` directly, and all data lives in the browser's
`localStorage`. A service worker (`sw.js`) caches the app for offline use and
installability ("Add to Home Screen").

## Running locally

Serve the directory over HTTP (the service worker requires a real origin,
not `file://`), e.g.:

```sh
python3 -m http.server 8765
```

Then open `http://localhost:8765`.

## Tests

Automated tests use [Playwright Test](https://playwright.dev/docs/test-intro)
against a static server (`tests/static-server.js`):

```sh
npm install
npx playwright install --with-deps   # first time only
npm test
```

Tests run in CI on every push/PR via `.github/workflows/test.yml`.

## Data model

All state is plain JSON in `localStorage`, read into module-level variables on
load and written back on every mutation. The keys exported/imported as a unit
via the backup menu are listed in `DATA_KEYS` in `script.js`:

| Key | Shape | Holds |
|---|---|---|
| `budget_entries` | `{id, desc, amt, date, cat}[]` | Logged expenses |
| `budget_settings` | `{savingsTarget, savingsAdjustment, bills[], incomeSources[]}` | Weekly savings target, manual calibration offset, recurring bills/income |
| `budget_goals` | `{id, emoji, name, targetAmt, savedAmt, autoAccumulate}[]` | Savings goals; at most one may have `autoAccumulate: true` |
| `budget_extra_deposits` | `{[weekKey]: {id, desc, amt, spread, toSavings}[]}` | One-off extra income entries, keyed by the Monday of the week they land in |
| `budget_var_expenses` | `{[weekKey]: {id, desc, amt, spread}[]}` | One-off variable expenses, keyed the same way |
| `budget_networth` | `{assets[], liabilities[], updatedAt}` | Net-worth tracker entries |
| `budget_week_snapshots` | `{[weekKey]: number}` | Frozen spending-limit for a past week, computed once and never recalculated afterward |
| `budget_week_targets` | `{[weekKey]: number}` | Frozen savings-target for a past week (so retroactively changing `savingsTarget` doesn't rewrite history) |
| `budget_week_sweeps` | `{[weekKey]: number}` | Manual carryover sweeps applied to a week |
| `budget_lang` / `budget_theme` | string | UI language / theme preference |

Two more keys are local bookkeeping only, deliberately excluded from
`DATA_KEYS` (and so not part of export/import): `budget_last_export_at` and
`budget_backup_reminder_dismissed_at`, used only to drive the backup-reminder
nudge.

A `weekKey` is the ISO date (`YYYY-MM-DD`) of that week's Monday, computed by
`weekKey(offset)` / `getWeekDates(offset)` where `offset` is the number of
weeks from the current week (`0` = this week, `-1` = last week, etc.).

## Week-based budgeting model

- **Carryover**: `getCarryoverBalance(uptoOffset)` sums each past week's
  under/overspend from the earliest logged entry up to a given week, so
  unspent budget rolls forward (and overspending rolls backward as a debt
  against future weeks).
- **Freeze/snapshot**: once a week is in the past, its spending limit and
  savings target are frozen into `budget_week_snapshots` /
  `budget_week_targets` the first time they're read, so later changes to
  settings (e.g. raising `savingsTarget`) only affect the current/future
  weeks, never silently rewrite history.
- **Auto-accumulate**: a goal with `autoAccumulate: true` automatically pulls
  in each week's own target + leftover as it's earned, on top of manual
  deposits. Only one goal may have this flag at a time — turning it on for
  one goal turns it off for every other goal, both on the toggle action and
  on load (to self-heal any legacy/corrupted data with more than one flagged
  `true`) — since the money is only actually set aside once.
- **Manual calibration**: `settings.savingsAdjustment` is a manual
  plus/minus offset against the computed total, for correcting drift against
  a real bank balance without having to fake historical entries.

## Cross-cutting behavior

- **Cross-tab sync**: the `storage` event fires in every other tab on the
  same origin when one of the `DATA_KEYS` changes, so other open tabs reload
  to pick up the change — deferred until the user isn't mid-edit (no focused
  input/select/textarea, no open dialog) to avoid yanking away in-progress
  work.
- **Storage-failure banner**: if `localStorage` reads/writes throw (e.g.
  private browsing, quota exceeded), a dismissible banner warns that changes
  aren't persisting.
- **Backup reminder**: a dismissible (7-day snooze) nudge appears once there's
  meaningful data and the last export (`budget_last_export_at`) is more than
  30 days old, or there's never been one.
