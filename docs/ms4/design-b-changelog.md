# Design B changelog

Each change on `study/design-b` after the Phase 2 evaluation. Heuristic codes are H1–H10; course-rule codes (L0-Fitts, L1-TA, L2-IA, L3-KLM, L4-…) are defined in `design-b-proposal.md`.

| ID | Issues fixed | Heuristics / course rules | Screens | Before → after | Files | Commit |
|---|---|---|---|---|---|---|
| B-02, B-12 | A-H8-01 | H8, H4; L2-SF, L4-Desat, L4-Blue, L0-Fitts | All screens | Type scale 12/13/15/17/22/28px → 13 (captions only)/14/15/16/18/24/30px; student body 16 → 17px; saturated blue-violet brand `#5546d6` → deep teal `#0f5f5a`; blue info text → slate; spacing tokens; buttons 40 → 44px. Text under 14px: 37–67% → 1–12% on teacher and parent pages | `src/index.css` | `247c754` |
| B-09 | A-H1-03 | H1 | All roles | A message from the previous role stayed on screen after switching → cleared on switch | `src/App.tsx` | `cf35e94` |
| B-13 | – | H1, H4, H6; L2-IA, L2-SK, L4-NoColour | Sidebar, top bar, teacher Home | Flat list of 7 teacher pages → grouped Today / My class / Plan; active page = colour only → side bar + bold + `aria-current`; "View as" → "Viewing as" with `aria-pressed`; role shown under the user's name; Home shortcuts in sidebar order, 3 columns (no orphan tile) | `src/App.tsx`, `src/index.css` | `d379ba2` |
