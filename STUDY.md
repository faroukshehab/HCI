# MS4 study: running Design A and Design B side by side

| | Design A | Design B |
|---|---|---|
| Branch | `study/design-a` | `study/design-b` |
| Based on | `ms3-submitted` (Milestone 3 as submitted) plus study controls | Design A plus interface improvements (Phase 3) |
| Label in the sidebar | Version 1 | Version 2 |
| Saved-data key (browser localStorage) | `brightpath-ms3-assessment-v1` | `brightpath-ms4-design-b-v1` |
| Port | 8443 | 8444 |

The two versions never share saved data. Each uses its own key, even if both are opened from the same address. Content, data, features and workflows are the same; only the interface differs.

## One-time setup: a folder for each version

Run from the main project folder. Each worktree is a separate checkout next to the project folder.

```bash
git worktree add ../brightpath-design-a study/design-a
```

```bash
git worktree add ../brightpath-design-b study/design-b
```

Each folder needs its own `node_modules`. Install the project's existing dependencies (nothing new):

```bash
cd ../brightpath-design-a && npm ci
```

```bash
cd ../brightpath-design-b && npm ci
```

On macOS you can instead copy the main project's `node_modules`. `cp -Rc` makes an instant copy-on-write copy:

```bash
cp -Rc node_modules ../brightpath-design-a/ && cp -Rc node_modules ../brightpath-design-b/
```

## Run both at the same time

In one terminal:

```bash
cd ../brightpath-design-a && PORT=8443 npm run dev
```

In a second terminal:

```bash
cd ../brightpath-design-b && PORT=8444 npm run dev
```

Then open:
- Design A: http://localhost:8443
- Design B: http://localhost:8444

Stop each with Ctrl + C. To serve production builds instead, run `npm run build && PORT=8443 npm run preview` (or 8444). Both write to their own `dist/`.

## Before each participant

1. Open a fresh browser profile, or a private window, for each participant and each version. The two versions already keep separate data; this also clears leftovers from the previous participant.
2. Optionally reset the demo in the app: **How the demo works › Reset demo data**. The previous data is kept as a backup.
3. Assignment due dates are always a few days after today (3, 5, 8 and 10 days), so nothing shows as "Past due".

## Checks

```bash
npm run typecheck
```

```bash
npm test
```

```bash
npm run test:browser
```

See `tests/README.md` for details.
