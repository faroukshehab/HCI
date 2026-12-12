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
| M18 | H2 | A flagged student with an average of 60 % or more now shows the reason in the list ("Why, despite a 84% average: comparing fractions is at 33%."). The profile tile "not sent yet" now reads "assigned, not sent yet". | `src/App.tsx` | `2240162` |
| M20 | H3 | Partly: the teacher can delete their own notes and support records on a flag case, and the parent can undo the last "We practised this". Not changed: messages and replies already sent to a child, assignments a child may have started, and read marks (undoing what another person has already received needs a recall rule; listed as future work). | `src/App.tsx` | `37b45df` |
| M32 | H10 | New "Help with tasks" in the sidebar opens role-specific help: 5 teacher tasks, 3 student tasks and 3 parent tasks, each a short list of steps using the on-screen button names. "How the demo works" stays for the simulation. | `src/App.tsx`, `src/index.css` | `e389346` |
| M33 | H2 | On the student's screens (Home, result page, bell) stored teacher wording is shown in child words: "Requires additional support in fractions" → "A little more practice with fractions", "Incorrect comparison of fractions" → "Picking the bigger fraction", categories "Additional Support" → "Help from your teacher" and "Learning Recommendation" → "Something to practise". Stored data and teacher views are unchanged. | `src/App.tsx`, `tests/browser/enh-demonotes.part.mjs`, `tests/browser/enh-audit.part.mjs` (expected text) | `57aacbc` |
| M34 | H1 | Assigning an assessment now adds a "New work" notification to each student's bell ("Your teacher gave you new work", title and due date); selecting it opens Home, where the work is listed. Assigning the same work again adds nothing (one key per student and assessment). The parent bell wording was already fixed in B. | `src/App.tsx`, `src/notifications.ts`, `src/assessmentData.ts` (new notification kind only) | `387054c` |
| M35 | H4 | Each role's bell panel now has one line saying how its list works (teacher: tasks that leave when finished; student: messages that stay marked as read; parent: new results to mark or open). The parent panel gains per-item "Mark as read", like the student panel. The student's bell now shows "shared" instead of "published" in notification messages (display only; the stored demo text, which the data migration also uses, is unchanged). The teacher list stays a task list, so it has no read state. | `src/App.tsx`, `src/index.css` | `20f71c8` (seed text change reverted in the closing commit) |
| M45 | H9 | The review warning, the checklist and the "Items to do" line no longer say the teacher "approved" the mark. They now say "You corrected the text after setting the mark, so the AI checked it again" (also for a typo fix) and that the teacher's mark is kept until they choose. The re-check itself is grading logic and is unchanged; the "Items to do" text is reworded at display time, so `getPublishBlockers` is untouched. | `src/App.tsx`, `src/review.ts`, `tests/browser/enh-suite-s2.part.mjs` (expected text) | `ddd743a` |
| M48 | H1 | When a teacher changes a mark and that resets a gap they had already confirmed or dismissed, a warning toast now names the topic and says to decide it again on Summary before sharing. The reset rule itself (gaps follow the current marks) is unchanged. | `src/App.tsx` | `201b810` |
| M49 | H4 | After a teacher uploads work on Review submissions, the page now clears any active search and switches to "To review" (filter "All"), so the new row appears where the confirmation message says it will. | `src/App.tsx` | `25fb893` |
| M62 (partly) | H4 | Where a child or parent reads a teacher message that uses "denominator" (student result page, parent latest result, parent Results), one line now explains it in the tips' words ("the denominator is the bottom number of a fraction. In 3/4 it is 4."). The teacher's text is not rewritten: the demo message is tied to a data migration and stays as stored, so "Practice"/"Practise" in that message is unchanged. | `src/App.tsx`, `src/index.css` | `395cf3d` |
| M43 (warning only) | H5 | While the teacher edits the extracted text, a warning appears once the text has 3 or more words more than before: added words are marked as if the student wrote them, and the AI suggestion can go up. If "Save correction" then raises the AI suggestion, the confirmation is a warning that names the number of added words and asks the teacher to check them against the original work. Re-grading after a correction is grading logic and is unchanged. | `src/App.tsx`, `src/index.css` | `2d8a229` |
| M73 | H8 | The "Version M" label, which only told study participants which version they used, is no longer shown in the sidebar. The constant stays in `src/studyVersion.ts` as a record. | `src/App.tsx`, `src/studyVersion.ts` | `8dce5e2` |
| M74 | H7 | The Student, Shared, Average and Status headers on Students are now buttons that sort the list; selecting the same header again reverses it. The current order is shown with an arrow and announced with `aria-sort`. The default order is by name. | `src/App.tsx`, `src/index.css` | `b8efce1` |
| M44 | H8 | The mark status ("AI draft · not approved yet", "Approved by you", "Changed by you") is shown once, under the mark, instead of twice in the same card. On a shared result the panel no longer repeats "Shared mark" (the compare column reads "Mark as shared"). The verified button now reads "Verified ✓ · re-verify after changes" instead of "Verified · verify again". | `src/App.tsx` | `51f6e23` |
| M26 | H2 | Review submissions now explains the row labels in one line: "Draft mark" still includes AI-suggested marks you haven't approved; "Approved mark" means every question is approved. The teacher upload dialog stacks Student and Assessment, so a long assessment name is no longer cut off at 1280 px. | `src/App.tsx`, `src/index.css` | `ab3fc28` |
| M27 | H1 | While a search is active on Review submissions, each tab count shows "matches of total" (for example "1 of 6"), so the counts agree with the filtered list. Without a search the counts are unchanged. | `src/App.tsx` | `d19e683` |
| M54 | H1 | The line that confirms an accepted concern ("You accepted this concern on … only you see it") now ends with an "Undo" button that reopens the flag; the undo is kept in the flag history like any other decision. | `src/App.tsx` | `d11b704` |
| M55 | H1 | With fewer than 3 questions chosen, the Difficulty balance now says there is no real mix to check yet and asks for at least 3, instead of "The chosen questions match the target mix". From 3 questions on, the message is unchanged. | `src/App.tsx` | `91ffa0f` |
| M57 | H6 | Each card on "Drafts and saved" now ends with "saved {date}" and, once assigned with a due date, "due {earliest due date}", so similar cards can be told apart. | `src/App.tsx` | `2a67722` |
| M06 | H5 | The personal message on Summary is now saved as soon as the teacher leaves the box (as the extracted text already was), with the message "Personal message saved. It is shared only when you share the result." "Save message" and the share dialog's unsaved-message warning stay as they were. | `src/App.tsx` | `cc9a678` |
| M12 | H6 | The second line of each review row (title · subject · unit · Sent/Shared date) now wraps at narrow widths instead of ending in "…", so the date stays readable at 1280 px. | `src/index.css` | `bb61dfb` |
| M16 | H4 | The backup panel now shows "Saved Dec 2, 5:35 PM" (the app's date style) instead of "12/2/2026, 5:35:48 PM". The due-date field keeps the browser's own date picker, which a web page cannot restyle, but a line under it now shows the date as students will see it ("Students will see: due Mon, Dec 7, 2026"). | `src/App.tsx` | `0cd0592` |
| M19 | H4 | The summary line on Flagged students now starts with "Open flags by priority:" and ends with "The chips below filter by what you have done.", so the priority counts no longer read as a second set of statuses beside the Open / New / Reviewed / Support given / Improving chips. | `src/App.tsx`, `src/index.css` | `98acef6` |
| M24 | H4 | Fixed a CSS bug: the colour rules for the difficulty menus used the `background` shorthand, which reset the arrow's size and position, so the arrow pattern could tile over the whole menu and hide "Easy/Medium/Difficult". The arrow is now drawn once at the right, and the menus have 8 px corners instead of a pill shape, so they read as menus, not badges. | `src/index.css` | `5883e64` |
| M66 | H4 | The result page said "You weren't sure, but you got 4 questions fully right" while some of those questions showed "You felt: a bit sure". It now says "You felt only “a bit sure” or “not sure” about 4 questions, but got them fully right", which matches the ratings shown per question. The count itself is unchanged. | `src/App.tsx` | `d4c1468` |
| M72 (warning only) | H5 | When a reopened result is still identical to the shared version (marks, feedback, text, personal message and gap decisions), the share dialog now warns: "Nothing has changed since you shared this result. Sharing again only notifies … again", and points to "Cancel correction". The publish gate is unchanged, so sharing is still possible. | `src/App.tsx` | `8d4aa4c` |
| M59 | H8 | In the review's left column the "Before you can share" checklist now comes after the Question and Summary buttons. Chips that appear or disappear (for example "1 changed mark to choose") no longer push the Question buttons down while the teacher works. | `src/App.tsx`, `src/index.css` | `009c76e` |
| M30 | H4 | The last "template" words seen by teachers now say "assessment" ("Ready questions can be added to any assessment you build for the same unit", "used in a saved assessment", "An assessment called … already exists", "Untitled assessment", and the delete messages). The question editor's field that lists units is now labelled "Unit", as in the builder. | `src/App.tsx`, `tests/browser/enh-questions.part.mjs`, `tests/browser/enh-create.part.mjs` (field label) | `930bbea` |
| M31 (partly) | H2 | Under each "Accepted words or phrases" box, a live list now shows how Brightpath reads it ("Idea 1: “root” or “roots” or “Wurzel”") and warns when a "/" has no spaces around it between words, so the teacher can see the effect of the " / " rule instead of guessing. The rule itself belongs to the grader and is unchanged. The marks fields show a real default value (not a placeholder), so that part was left as is. | `src/App.tsx`, `src/index.css` | `5767853` |
| M36 (partly) | H6 | Results from before assessments had titles were listed by unit only, so two results from the same unit looked alike. When a student has more than one such result in a unit, each now gets a display name with a number, oldest first (for example "Plants & Life Cycles check 1" and "… check 2"), wherever result titles are shown. Nothing is saved. Work assigned from a unit without its own title on My work is unchanged. | `src/App.tsx` | `5030b5b` |
| M38 | H4 | On Get help, the self-check list for work the student has already sent is now titled "What a good answer includes (you already sent this work)" instead of "Check your answer before you send it". The teacher-reply styling was already changed in B and is unchanged here. | `src/App.tsx` | `e965b21` |
| M53 (partly) | H8 | The support card on a student's profile now lists only the reasons ("Serious weakness in comparing fractions."), not the "33% across 3 answers in 2 assessments…" sentences, which repeated the Weakest topics line in the same card. The full numbers stay in the flag case under "Why … is flagged". | `src/App.tsx` | `642c8a8` |
| M25 (partly) | H8 | The review counters now name their unit: the checklist chip says "1 answer to check" and a question says "2 things to check" (one answer can have two checks), which explains the "1 to check" vs "2 to check" mismatch. The Summary item says "N to do before sharing", the same words as the title bar. The counters were not merged into one, which would redesign the approved checklist. | `src/App.tsx` | `09b53b0` |
| M40 | H4 | With "Deutsch" chosen on Practise at home, each activity card's labels now follow the activity language: the topic name (from the German questions), "Kam in 2 korrigierten Arbeiten vor", "Frau Raghda übt das auch im Unterricht", "Wir haben das geübt", "2× geübt · zuletzt am …", "Letzten Eintrag zurücknehmen". The switch is now labelled "Activity language (activities and their labels)", because page headings stay English like the rest of the app. The German steps no longer mix "Sie" with "ihr" ("Sucht gemeinsam…" → "Suchen Sie gemeinsam…"). | `src/App.tsx`, `src/homeActivities.ts` | `f1461ea` |
| M41 | H4 | "Working on (all results)" on Parent Home was cut off at three topics, so Comparing fractions was missing although Results listed it. It now lists every practising or getting-better topic. Each line uses the Results wording ("Practising · Ms. Raghda chose this topic to practise.") and adds "She is also following it up in class." where that applies, instead of a different phrase. | `src/App.tsx` | `4aa59f0` |
| M58 (partly) | H2 | On Help requests, a question asked in German now also shows the question's English wording ("… (In English: Where does the water in the puddle go?)"). The "Notes from parents" heading now says "not help requests: left when a parent marked a result as read". The student's own typed message is not translated: that would need a translation service (future work). | `src/App.tsx` | `9939c55` |

## Test-only commits

These commits change only expected texts or selectors in the browser tests, because a fix above changed what is on screen. No check was removed or loosened; one check was added (the M01 unsure-text prompt). Final run on this branch: typecheck OK, 15 of 15 data suites, 658 of 660 browser checks (the 2 failures are the known date-dependent checks for the Dec 1 due date, also failing on B).

| Commit | Why |
|---|---|
| `4e72e5a` | M01 asks before verifying text the scan is unsure about. A `verifyQ` helper chooses "Verify anyway"; a new check confirms the prompt names the unsure words and that "Go back and compare" keeps the text unverified. |
| `55898c4` | M01 split "Save correction" from verifying. The helper saves an unsaved correction first, as a user would. |
| `77c01b0` | M45 expected text: "you corrected the text after setting 4/4, so the AI checked it again". |
| `14eb618` | M44 shows the mark status once, in the score card; two S1 checks now read it there. |
| `f46965c` | M38 retitles the self-check list for work already sent; three steps open it by its class instead of its title. |
| `cd50cdc` | M40 shows German card labels when "Deutsch" is chosen; the practice-count check looks for "Pflanzenwortschatz" and "2× geübt". |

## Not changed, and why

| ID | Heuristic | Severity | Reason |
|---|---|---|---|
| M63 | H2 | 2 | The feedback text that reads like the wrong advice is written by the grader and stored with each answer. Changing it would change the grading output, which this branch must keep. |
| M64 | H6 | 2 | Showing a child's answers to the parent would change the visibility rules (parents see only the shared summary). |

## Partly changed (what is left)

| ID | What is left | Why |
|---|---|---|
| M20 | Undo for messages and replies already sent to a child, assignments a child may have started, and read marks. | Recalling something another person has already received needs a recall rule; future work. |
| M25 | The review still has several counters. | Merging them into one would redesign the approved review checklist. |
| M31 | Alternative wordings still need " / " with spaces. | The rule is part of the grader's reading of the criteria; the editor now shows how each line is read. |
| M36 | Work assigned from a unit without its own title still shows the unit title on My work. | Low severity; left for a later pass. |
| M43 | A correction can still raise the AI suggestion. | Re-grading after a correction is grading logic; a warning was added instead. |
| M53 | The flag case still states the numbers for each topic. | That is where the teacher checks the evidence; the repetition on the profile card was removed. |
| M58 | The student's own typed question is not translated. | Needs a translation service (external service; future work). |
| M62 | The stored demo message still says "Practice comparing fractions with different denominators". | That text is used by a data migration, which must stay as it is; a "Word to know" line now explains the term. |
| M72 | An unchanged reopened result can still be shared again. | The publish gate must stay as it is; a warning was added instead. |

## Future work (needs a backend, an external service or a new package)

- Translating students' free-text help questions for the teacher (M58): needs a translation service.
- Recalling messages already delivered to a child or parent (M20): needs a delivery and recall model, ideally server-side.

## Re-check by the same three blind evaluators

Each evaluator (E1, E2, E3) re-checked only their own remaining violation cells from the B audit (35, 35 and 32 cells) on a build of this branch, at both 1440×900 and 1280×800. Each used a separate local port (8445, 8446, 8447), so their demo data could not affect one another. No new violations were reported. Merged with the same rule as before (a cell is a violation if any evaluator still finds one, at the highest severity):

| Heuristic | A: violations | B (tested): OK / violation / N/A | B+: OK / violation / N/A | B+ violations, sev 2 / 1 |
|---|---|---|---|---|
| H1 | 14 | 23 / 8 / 0 | 27 / 4 / 0 | 1 / 3 |
| H2 | 17 | 18 / 13 / 0 | 22 / 9 / 0 | 2 / 7 |
| H3 | 10 | 25 / 6 / 0 | 26 / 5 / 0 | 3 / 2 |
| H4 | 22 | 14 / 17 / 0 | 27 / 4 / 0 | 0 / 4 |
| H5 | 9 | 16 / 4 / 11 | 17 / 3 / 11 | 1 / 2 |
| H6 | 9 | 25 / 6 / 0 | 26 / 5 / 0 | 1 / 4 |
| H7 | 2 | 26 / 1 / 4 | 27 / 0 / 4 | 0 / 0 |
| H8 | 9 | 24 / 7 / 0 | 29 / 2 / 0 | 0 / 2 |
| H9 | 1 | 14 / 1 / 16 | 14 / 1 / 16 | 0 / 1 |
| H10 | 5 | 26 / 2 / 3 | 27 / 1 / 3 | 0 / 1 |
| **All 310 cells** | **98** | **211 / 65 / 34** | **242 / 34 / 34** | **8 / 26** |

What the 34 remaining cells (34 open findings) are about:
- **Kept on purpose by the rules (grading, visibility, the publish gate):** generated feedback that reads like the wrong advice (E2-46, E3-43); parents see comments without the child's answers (E2-52); verifying text also approves the shown mark and feedback (E2-03); a typo fix still forces a mark choice (E2-08); a correction can still raise the AI suggestion (E2-05, now warned); an unchanged reopened result can still be re-shared (E3-29, now warned).
- **No undo for things another person already received** (needs a recall rule, future work): sent messages, replies and parent notes (E3-15, E3-34, E1-43, E2-56); assignments cannot be withdrawn (E1-30, E3-25); repeated "We practised this" on one day (E1-40, E2-54, now undoable).
- **A fix here that did not fully work:** M48 warns only when a decided gap is reset, not when the gap disappears (E2-13). A second attempt was reverted after the re-check (see below).
- **Smaller wording and layout leftovers (severity 1):** toasts can still cover a control for a moment (E1-04, E2-06); the left-column chips still appear and disappear (E2-41); counters repeat the same number (E1-25); "Verified ✓ · re-verify after changes" mixes status and action (E2-07); some seeded items are named by unit only (E1-37, E3-38); German leftovers and translation of free text (E1-06, E2-38, E2-45); and others (E1-33, E1-35, E2-29, E2-37, E2-47, E2-48, E2-50, E3-02).

## Second round (Dec 13): M26 and M48 only

| ID | Heuristic | Change | Commit | Re-check |
|---|---|---|---|---|
| M26 | H2 | The stacked-fields rule named `.upload-dialog`, but the teacher upload dialog is `.confirm-dialog.teacher-upload`, so it never applied. The rule now names it, the dialog is a little wider, options start with the assessment's own title, and the full chosen name is shown under the menu. | `2d9ec79` | E3: E3-27 fixed; T2 × H8 and T7 × H8 now OK (every student and assessment choice checked at 1440×900 and 1280×800) |
| M48 | H1 | Warning when a decided gap disappears or comes back, shown after the "Mark saved" notice (which replaced earlier warnings). | `a5621aa`, reverted in `ca9611d` | E2: still only "Mark saved" seen on Omar's Fractions result; T6 × H1 stays V2. The warning depends on save timing, so it was reverted. |

The table above includes this round: H8 went from 4 to 2 violation cells, and the total from 36 to 34. Only E3's two cells and E2's one cell were re-checked.
