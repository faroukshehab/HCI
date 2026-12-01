# Brightpath tests

| Command | What it runs | Needs |
|---|---|---|
| `npm run typecheck` | TypeScript check of `src/` and `vite.config.ts` | — |
| `npm test` | Data suites (`tests/data/*.cjs`): logic, grading, migration, notifications, study controls | Node only |
| `npm run test:browser` | Browser scenarios (`tests/browser/enh-*.part.mjs`) in headless Google Chrome | Google Chrome |

## Data suites

`tests/data/run.mjs` compiles the logic modules in `src/` to CommonJS in `tests/.out/` (ignored by git) and runs every `*.cjs` suite with Node. A suite passes when its last line reports no failures. `baseline-marks.json` holds the expected marks for the 288 built-in demo answers; it was generated from the grader and is checked by `customq.cjs`.

## Browser scenarios

`tests/browser/run.sh`:
1. builds the app into a temp folder (never `dist/`);
2. serves it with `vite preview` on port 8555 (`BP_TEST_PORT` changes it);
3. drives Chrome with a throwaway profile, so no real browser data is touched;
4. stops the server.

Screenshots go to the temp folder, or to `OUTDIR` if set. Run selected scenarios with `npm run test:browser -- notify,flags`. If Chrome isn't in the default macOS location, set `BP_CHROME` to its path.

The storage key is read from `src/assessmentData.ts`, so the same scenarios work on Design A and Design B.

## Removed when the tests moved into the repository (December 2026)

These needed baselines that no longer exist. The old scratch folder with them was deleted, and git history starts on 14 November 2026. They were dropped rather than given invented baselines.

| Removed | Needed | Last passed |
|---|---|---|
| `suite.js` (data) | A compiled Stage 1 build, to compare grading before and after the rubric grader | 14 Nov 2026 |
| `backup.js` (data) | A compiled pre-version-4 build and a raw version-3 saved-data file | 14 Nov 2026 |
| `migrate.js` (data) | The same pre-version-4 build | 14 Nov 2026 |
| `parentcompat.js` (data) | A compiled Stage 3 build | 14 Nov 2026 |
| `students.js` (data) | A compiled build from enhancement round 1 | 14 Nov 2026 |
| `enh-suite-s1b`, `enh-suite-s2old` (browser) | The raw version-3 saved-data file | 14 Nov 2026 |
| `enh-before` (browser) | Screenshots of a pre-polish source copy; it never had pass/fail checks | — |

Still covered elsewhere:
- **Backups, reset and restore:** `reset.cjs` and the `reset` browser scenario.
- **Version-5 to version-6 upgrade with backup:** `study.cjs`.
- **Saved-data compatibility for notifications and support records:** `notify.cjs` and `support.cjs`.

Upgrades from versions 1–4 are no longer covered by a test.
