# Design B+ changelog (post-study, not part of the SUS comparison)

Branch `post-study/design-b-plus`, started from `study/design-b` (`4081e0e`; app code identical to the tested B, `5a6521a`).
The SUS study tested B at `5a6521a`; nothing here changes the study, its data or the report's numbers.

**Scope.** The remaining violations of the independent B audit (`heuristic-audit-design-b-independent.md`: 18 still present, 26 partly fixed), highest severity first. Because this branch is outside the experiment, feature, content and wording changes are allowed. Grading and safety rules are not: the teacher-approval publish gate (`getPublishBlockers`), the visibility rules (students and parents see only shared, teacher-approved data), the grading logic (`grading.ts`, `applyExtractedText`, `approveAnswer`) and the backups/migrations are unchanged.

| ID | Heuristic | What changed | Files | Commit |
|---|---|---|---|---|
| M01, M02 | H5, H4 | "Save correction" now only saves the text and says what happened to the AI suggestion ("changed from 2 to 4 / 4 … check, then verify"); it no longer approves a mark the teacher has not seen. Verifying text the scan is unsure about opens a confirmation that names the unsure words and the mark and feedback being approved ("Go back and compare" is the default). The step bar says "Check and go to next" in that case. An unsaved edit shows "Correction not saved" instead of "Text verified". | `src/App.tsx` | COMMIT |
