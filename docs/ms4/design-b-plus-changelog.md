# Design B+ changelog (post-study, not part of the SUS comparison)

Branch `post-study/design-b-plus`, started from `study/design-b` (`4081e0e`; app code identical to the tested B, `5a6521a`).
The SUS study tested B at `5a6521a`; nothing here changes the study, its data or the report's numbers.

**Scope.** The remaining violations of the independent B audit (`heuristic-audit-design-b-independent.md`: 18 still present, 26 partly fixed), highest severity first. Because this branch is outside the experiment, feature, content and wording changes are allowed. Grading and safety rules are not: the teacher-approval publish gate (`getPublishBlockers`), the visibility rules (students and parents see only shared, teacher-approved data), the grading logic (`grading.ts`, `applyExtractedText`, `approveAnswer`) and the backups/migrations are unchanged.

| ID | Heuristic | What changed | Files | Commit |
|---|---|---|---|---|
| M01, M02 | H5, H4 | "Save correction" now only saves the text and says what happened to the AI suggestion ("changed from 2 to 4 / 4 … check, then verify"); it no longer approves a mark the teacher has not seen. Verifying text the scan is unsure about opens a confirmation that names the unsure words and the mark and feedback being approved ("Go back and compare" is the default). The step bar says "Check and go to next" in that case. An unsaved edit shows "Correction not saved" instead of "Text verified". | `src/App.tsx` | `82c2123` |
| M03 | H8 | The review step bar is no longer sticky, so it cannot cover "Text is correct · verify" or the 0–4 mark buttons at either width. Toasts let clicks pass through, so a toast never blocks the control under it. | `src/index.css` | `cc9ef69` |
| M05 | H2 | "Suggest wording" now writes German for German-language work, opens with praise only at 75 % or more ("Good work" from 50 %, "Thank you for your work" below), and no longer suggests practising a learning gap the teacher dismissed. | `src/App.tsx` | `769fb18` |
| M08 | H4 | The Flagged-students action is now "Accept concern (private)" with the state line "You accepted this concern … only you see it, and nothing is shared with Omar or the parent", so "Confirm" is used only for red flags and gaps that are shared with the result. | `src/App.tsx`, `tests/browser/enh-flags.part.mjs` (button text) | `d055400` |
| M09 | H1 | When a student has no parent account, the share dialog says "No parent account is linked to Hamza, so no parent is notified" and the toast adds "(no parent account is linked)"; with a parent, both name the parent as before. | `src/App.tsx` | `43ca15b` |
| M18 | H2 | A flagged student with an average of 60 % or more now shows the reason in the list ("Why, despite a 84% average: comparing fractions is at 33%."). The profile tile "not sent yet" now reads "assigned, not sent yet". | `src/App.tsx` | COMMIT |
