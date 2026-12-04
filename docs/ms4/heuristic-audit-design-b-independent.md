# Independent heuristic audit of Design B (three evaluators)

**What:** a blind Nielsen heuristic evaluation of `study/design-b` by three independent evaluators (E1, E2, E3), then fixes, then a re-check by the same evaluators.  
**Evaluators:** three separate AI-assistant subagents. None saw the others' results, the changelog, the proposal, the earlier self-audit or the Phase 2 evaluation. Each worked only through its own copy of B in its own browser origin (ports 8461–8463), using Nielsen's ten heuristics and a fixed list of 31 screens and states. They are not human experts and share one underlying model; treat agreement between them as weaker evidence than agreement between independent people.  
**Viewports:** 1440×900 and 1280×800 (each evaluator documents where it checked only one).  
**Dates:** evaluation 2–3 December 2026; fixes on 2–4 December; re-check on the final build (app code `5a6521a`, same as the parity-verified `1132d6b` plus a display-only backup-list change).

## Method for merging

- Each evaluator filled a matrix of 31 screens × H1–H10 with "OK" (with evidence), "violation" (element, description, severity 0–4) or "N/A" (with reason). No cell was left empty.
- **Matrix merge:** a cell is a violation if any evaluator marked it so (severity = the highest; the others are in the appendices); otherwise OK if any evaluator found it applied; otherwise N/A.
- **Issue merge:** the 150 individual findings describe 71 distinct problems (M01–M74; three numbers unused). Each lists the evaluators who found it and their severities.
- **Re-check:** each evaluator re-tested only its own violations on the final build and marked each "fixed", "partly fixed" or "still present" with a new severity and on-screen evidence (appendices).

## Findings per evaluator

| Evaluator | Findings | Sev 4 | Sev 3 | Sev 2 | Sev 1 | Re-check: fixed / partly / still present |
|---|---|---|---|---|---|---|
| E1 | 44 | 0 | 5 | 22 | 17 | 20 / 12 / 12 |
| E2 | 58 | 0 | 5 | 34 | 16 | 26 / 17 / 15 |
| E3 | 48 | 0 | 3 | 29 | 16 | 23 / 13 / 12 |

Of the 71 distinct problems, **32 were found by only one evaluator**, 11 by two and 28 by all three.

## Distinct problems per heuristic and severity (highest severity given by any evaluator)

| Heuristic | Sev 4 | Sev 3 | Sev 2 | Sev 1 | Total | Fixed | Partly fixed | Still present |
|---|---|---|---|---|---|---|---|---|
| H1 | 0 | 0 | 9 | 3 | 12 | 6 | 3 | 3 |
| H2 | 0 | 2 | 5 | 3 | 10 | 3 | 4 | 3 |
| H3 | 0 | 0 | 2 | 1 | 3 | 2 | 1 | 0 |
| H4 | 0 | 1 | 12 | 7 | 20 | 7 | 9 | 4 |
| H5 | 0 | 3 | 3 | 3 | 9 | 5 | 2 | 2 |
| H6 | 0 | 0 | 4 | 0 | 4 | 0 | 3 | 1 |
| H7 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 1 |
| H8 | 0 | 0 | 3 | 5 | 8 | 2 | 3 | 3 |
| H9 | 0 | 0 | 2 | 1 | 3 | 2 | 1 | 0 |
| H10 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 1 |
| **All** | 0 | 6 | 41 | 24 | 71 | 27 | 26 | 18 |

**After the fixes (evaluators' re-check):** 27 fixed; 44 remain, at severity 4: 0, 3: 0, 2: 19, 1: 25, 0: 0.

## Merged matrix summary (31 screens per heuristic)

| Heuristic | Before: OK / violation / N/A | After re-check: OK / violation / N/A |
|---|---|---|
| H1 | 16 / 15 / 0 | 23 / 8 / 0 |
| H2 | 17 / 14 / 0 | 18 / 13 / 0 |
| H3 | 21 / 10 / 0 | 25 / 6 / 0 |
| H4 | 8 / 23 / 0 | 14 / 17 / 0 |
| H5 | 11 / 9 / 11 | 16 / 4 / 11 |
| H6 | 24 / 7 / 0 | 25 / 6 / 0 |
| H7 | 26 / 1 / 4 | 26 / 1 / 4 |
| H8 | 21 / 10 / 0 | 24 / 7 / 0 |
| H9 | 12 / 3 / 16 | 14 / 1 / 16 |
| H10 | 26 / 2 / 3 | 26 / 2 / 3 |
| **All 310 cells** | 182 / 94 / 34 | 211 / 65 / 34 |

## Merged matrix after the re-check

Each cell: OK, N/A, or the highest remaining severity with the evaluator IDs still open.

| Screen | H1 | H2 | H3 | H4 | H5 | H6 | H7 | H8 | H9 | H10 |
|---|---|---|---|---|---|---|---|---|---|---|
| G1 Sidebar, top bar, role switch | OK | OK | OK | OK | OK | OK | OK | V1 (E3-30) | N/A | V2 (E2-39) |
| G2 Notifications panel | V2 (E1-35, E2-48) | OK | OK | V2 (E1-36, E2-47, E3-36) | N/A | OK | OK | OK | N/A | N/A |
| G3 "How the demo works" | OK | OK | OK | OK | OK | OK | N/A | OK | N/A | V2 (E1-33, E2-39) |
| T1 Teacher Home | OK | OK | OK | OK | N/A | OK | OK | OK | N/A | N/A |
| T2 Review submissions | V2 (E1-27, E3-12) | V1 (E2-20) | OK | OK | N/A | V1 (E1-13, E3-38) | OK | V1 (E3-27) | OK | OK |
| T3 Review question view | V1 (E1-03, E3-02) | V1 (E2-07) | OK | V2 (E1-02) | V2 (E1-01, E2-03, E2-05, E3-01) | OK | OK | V2 (E1-04, E2-06, E2-40, E2-41, E3-09, E3-10) | V2 (E2-08) | OK |
| T4 Review Summary | OK | V2 (E1-06) | OK | V2 (E1-09) | V1 (E3-03) | OK | OK | V1 (E1-25) | OK | OK |
| T5 Share dialog and after | V2 (E1-10, E3-12) | OK | OK | OK | OK | OK | N/A | OK | N/A | OK |
| T6 Reopen / correct | V2 (E2-13) | OK | OK | V1 (E1-17) | V1 (E3-29) | OK | N/A | OK | N/A | OK |
| T7 Teacher upload dialog | OK | OK | OK | OK | OK | OK | OK | V1 (E3-27) | OK | OK |
| T8 Students | OK | OK | OK | OK | N/A | OK | V1 (E3-31) | OK | OK | OK |
| T9 Student profile | OK | V1 (E3-16) | V2 (E3-15) | V1 (E1-17) | OK | OK | OK | V1 (E2-25) | OK | OK |
| T10 Flagged students | OK | V2 (E3-18) | OK | V1 (E2-26) | N/A | OK | OK | OK | OK | OK |
| T11 Flag case | V1 (E2-27) | V2 (E1-06) | V2 (E1-20, E2-28, E3-19) | V2 (E1-09) | OK | OK | OK | OK | OK | OK |
| T12 Learning insights | OK | V1 (E2-29) | OK | OK | N/A | OK | OK | OK | N/A | OK |
| T13 Create assessment | V1 (E2-33) | OK | OK | V1 (E1-24, E2-35) | OK | OK | OK | OK | OK | OK |
| T14 Drafts and saved | OK | OK | V2 (E1-30, E3-25) | V1 (E1-31, E2-35) | OK | V1 (E2-36) | OK | OK | OK | OK |
| T15 My questions / Add a question | OK | V1 (E2-37, E3-33) | OK | V1 (E2-35) | OK | OK | OK | OK | OK | OK |
| T16 Help requests | OK | V1 (E2-38) | V2 (E3-34) | OK | OK | OK | OK | OK | OK | OK |
| S1 Student Home | OK | V2 (E1-34, E2-44, E3-37) | OK | OK | N/A | OK | OK | OK | N/A | OK |
| S2 My work | OK | OK | OK | V1 (E1-37) | OK | V1 (E3-38) | OK | V1 (E3-09) | N/A | OK |
| S3 Send dialog step 1 | OK | OK | OK | OK | OK | OK | OK | OK | OK | OK |
| S4 Send dialog step 2 | OK | OK | OK | OK | OK | OK | OK | OK | N/A | OK |
| S5 My results | OK | OK | OK | V1 (E1-17) | N/A | V1 (E1-37, E3-38) | OK | OK | N/A | N/A |
| S6 Result page | OK | V2 (E1-34, E2-46, E2-44, E3-37, E3-43) | OK | V2 (E1-17, E2-45, E2-58) | N/A | OK | OK | OK | N/A | OK |
| S7 Get help | OK | V1 (E2-50, E3-40) | OK | OK | OK | OK | OK | OK | OK | OK |
| S8 Leaving with unsent text | OK | OK | OK | OK | OK | OK | N/A | OK | OK | OK |
| P1 Parent Home | V2 (E1-35, E2-48) | OK | OK | V1 (E1-42, E2-51, E3-42) | N/A | OK | OK | OK | N/A | OK |
| P2 Parent Results | OK | OK | OK | V1 (E1-42, E3-42) | N/A | V1 (E3-38) | OK | OK | N/A | OK |
| P3 Teacher feedback | OK | V2 (E2-46, E3-43) | V1 (E1-43, E2-56) | V2 (E1-17, E2-45) | OK | V2 (E2-52) | OK | OK | N/A | OK |
| P4 Practise at home | OK | OK | V2 (E1-40, E2-54, E3-44) | V1 (E1-41, E2-55, E3-45) | V2 (E1-40, E2-54) | OK | OK | OK | N/A | OK |

## All distinct problems, what was done and the result

| ID | Heur. | Found by | Sev (before) | Problem | Action | Commit(s) | Re-check | Sev now |
|---|---|---|---|---|---|---|---|---|
| M01 | H5 | E1/E2/E3 | 3 | Verify also approves the AI mark and feedback; one click verifies text the scan is unsure about | Fixed | `1739c35` | partly fixed | 2 |
| M02 | H4 | E1/E2/E3 | 2 | Save correction & verify may not verify; toast hides re-grade side effects | Fixed | `6a9015d` | partly fixed | 2 |
| M03 | H8 | E1/E2/E3 | 2 | Toasts and the sticky step bar cover the next buttons | Fixed | `680195d` | partly fixed | 2 |
| M04 | H8 | E1/E3 | 2 | At 1280 the mark panel sits below the answer (below the fold) | Fixed | `e1eabe9` | fixed | 0 |
| M05 | H2 | E1 | 2 | Suggest wording message is English for a German student and praises a 33% result | Not changed | – | still present | 2 |
| M06 | H5 | E1/E2/E3 | 2 | Unsaved personal message is ignored at sharing / lost on leaving | Fixed | `2e77c4c` | partly fixed | 1 |
| M07 | H4 | E1/E2 | 1 | Share action has several names; "you'll see exactly what X will see" is a text summary | Fixed | `927e502` | fixed | 0 |
| M08 | H4 | E1 | 3 | Confirming a red flag in the review vs confirming a flag case: same words, different visibility | Partly addressed (wording) | `bd32fa9` | partly fixed | 2 |
| M09 | H1 | E1 | 2 | Share dialog/toast does not mention the parent | Not changed | – | still present | 2 |
| M10 | H3 | E1/E2/E3 | 2 | Notifications panel does not close with Escape or a click outside | Fixed | `0de5623` | fixed | 0 |
| M11 | H1 | E1/E2/E3 | 2 | Teacher bell "6 new" is neither new items nor all waiting items | Fixed | `00336c6` | fixed | 0 |
| M12 | H6 | E1/E2/E3 | 2 | Review list rows have no date or title; duplicates look identical | Fixed | `e9dd17f` | partly fixed | 1 |
| M13 | H5 | E1/E2/E3 | 3 | Teacher upload: duplicate upload without warning; student preselected | Fixed | `097ce41` | fixed | 0 |
| M14 | H1 | E1/E2/E3 | 2 | Upload student list: unsorted, two students missing without explanation | Fixed | `097ce41` | fixed | 0 |
| M15 | H4 | E1/E2/E3 | 2 | Cancel button inside "Cancel this correction?" | Fixed | `c91da39` | fixed | 0 |
| M16 | H4 | E1/E2/E3 | 2 | Mixed date formats (11/10/2026 vs Nov 10) | Fixed | `a0474f9` | partly fixed | 1 |
| M17 | H4 | E2 | 2 | Flag case and profile show different, unlabelled dates for the same results | Fixed | `03d1211` | fixed | 0 |
| M18 | H2 | E1/E2/E3 | 3 | No concern next to 17% and 25% averages | Fixed | `714e18f` | partly fixed | 2 |
| M19 | H4 | E1/E2/E3 | 2 | Flagged summary cards look clickable; "Improving" means two things | Fixed | `d5029c3` | partly fixed | 1 |
| M20 | H3 | E1/E2/E3 | 2 | No edit/delete/undo for support records, notes, messages, replies, assignments, read marks, practice clicks | Not changed | – | partly fixed | 2 |
| M21 | H4 | E1/E2/E3 | 2 | Home "23 decisions pending" has no match on Learning insights | Fixed | `1a2ca59` | fixed | 0 |
| M22 | H2 | E1/E2/E3 | 2 | Common learning gaps heading does not describe the list | Fixed | `63dfdbf` | fixed | 0 |
| M23 | H9 | E1/E3 | 1 | Assign to students disabled with no reason | Fixed | `6ed6aac` | fixed | 0 |
| M24 | H4 | E1 | 1 | Difficulty chips are dropdowns that look like badges | Fixed | `262635f` | still present | 1 |
| M25 | H8 | E1 | 1 | Several overlapping progress counters in review | Not changed | – | still present | 1 |
| M26 | H2 | E1/E2/E3 | 2 | Draft 50% unclear; "Shared" repeated; truncated placeholder/select | Fixed | `f7095ef` | partly fixed | 1 |
| M27 | H1 | E1 | 1 | Tab counts ignore the search | Not changed | – | still present | 1 |
| M28 | H5 | E1/E2/E3 | 3 | Half-built assessment / new question lost without warning | Fixed | `6d180b4` `af4737b` | fixed | 0 |
| M29 | H1 | E1 | 2 | Empty due date silently becomes a default date | Fixed | `eaf913e` | fixed | 0 |
| M30 | H4 | E1/E2/E3 | 2 | assessment/draft/template naming; "1 questions" | Fixed | `67b6b6a` | partly fixed | 1 |
| M31 | H2 | E1/E2/E3 | 2 | Criterion placeholders from another subject; slash syntax | Fixed | `2c93d6f` | partly fixed | 1 |
| M32 | H10 | E1/E2 | 2 | Only help is "How the demo works"; no task help | Not changed | – | still present | 2 |
| M33 | H2 | E1/E2/E3 | 3 | Clinical support wording on the child's screens | Partly addressed (wording) | `4eabc48` | partly fixed | 2 |
| M34 | H1 | E1/E2/E3 | 2 | Student/parent bell does not reflect events; parent "all caught up" with unread feedback | Partly addressed (wording) | `5835280` | partly fixed | 2 |
| M35 | H4 | E1/E2/E3 | 2 | Notification panels differ by role; "published" in a notification | Not changed | – | partly fixed | 2 |
| M36 | H6 | E1/E3 | 2 | Results named by unit only | Fixed | `bc4cf6f` | partly fixed | 1 |
| M37 | H9 | E1/E2/E3 | 2 | Send to my teacher disabled with no reason | Fixed | `10996a6` | fixed | 0 |
| M38 | H4 | E1/E2/E3 | 1 | Teacher reply styled like a hint; pizza placeholder on any question | Fixed | `216ecf5` | partly fixed | 1 |
| M40 | H4 | E1/E2/E3 | 1 | Practise at home German only partly translated | Not changed | – | still present | 1 |
| M41 | H4 | E1/E2/E3 | 2 | Parent: "Working on" vs "Topics to practise" disagree | Fixed | `0e5bb98` | partly fixed | 1 |
| M42 | H2 | E1/E2/E3 | 1 | Technical text in the child's send dialog | Fixed | `c5a69f4` | fixed | 0 |
| M43 | H5 | E2 | 2 | Text correction can add content and raise the mark | Not changed | – | still present | 2 |
| M44 | H8 | E2/E3 | 1 | Mark panel: "context only", repeated "AI draft", "verify again" | Fixed | `d5fa539` | partly fixed | 1 |
| M45 | H9 | E2 | 2 | Wrong explanation after a typo fix | Fixed | `1ecbda6` | partly fixed | 2 |
| M46 | H4 | E2/E3 | 2 | Share dialog: "all as suggested by the AI" vs "AI suggestions are never shown" | Fixed | `8293a67` | fixed | 0 |
| M47 | H1 | E2 | 1 | Chosen gap decision not clearly shown | Fixed | `1694187` | fixed | 0 |
| M48 | H1 | E2 | 2 | Changing a mark silently resets a gap decision | Partly addressed (wording) | `2177030` | partly fixed | 2 |
| M49 | H4 | E2/E3 | 2 | Sharing lands on different pages; stale search hides work | Fixed | `a1f5215` | partly fixed | 2 |
| M50 | H1 | E2/E3 | 2 | New pages open at the old scroll position | Fixed | `cd76868` | fixed | 0 |
| M52 | H4 | E2 | 1 | Teacher's own message labelled "Message from your teacher" | Fixed | `53dc3d2` | fixed | 0 |
| M53 | H8 | E2 | 1 | Weakest topics not in order | Fixed | `35c2fda` | partly fixed | 1 |
| M54 | H1 | E2 | 2 | Confirming a flag shows no new state | Fixed | `34b08cc` | partly fixed | 1 |
| M55 | H1 | E2 | 1 | Difficulty balance says target met with 1 question | Not changed | – | still present | 1 |
| M56 | H5 | E2 | 2 | Past due date accepted | Fixed | `6678cb2` `1132d6b` | fixed | 0 |
| M57 | H6 | E2/E3 | 2 | Drafts and saved: no status or dates | Fixed | `ce75fa5` | partly fixed | 1 |
| M58 | H2 | E2 | 1 | German help questions; parent notes inside Help requests | Not changed | – | still present | 1 |
| M59 | H8 | E2 | 1 | Left column jumps while working | Not changed | – | still present | 1 |
| M60 | H3 | E2 | 1 | Chosen file cannot be removed (teacher upload) | Fixed | `22d6cb7` | fixed | 0 |
| M61 | H8 | E2 | 2 | Flag case suggested actions squeezed at 1280 | Fixed | `86bb1ba` | fixed | 0 |
| M62 | H4 | E2 | 2 | Mixed maths vocabulary (denominator / bottom number, practise/practice) | Not changed | – | still present | 2 |
| M63 | H2 | E2/E3 | 2 | Generated feedback reads like the wrong advice | Not changed | – | still present | 2 |
| M64 | H6 | E2 | 2 | Parent sees comments without the child's answers | Not changed | – | still present | 2 |
| M65 | H4 | E2 | 1 | We've read this vs "Mark as read"; 18/25 vs 72% | Fixed | `4045be1` | fixed | 0 |
| M66 | H4 | E2 | 1 | Encouragement contradicts the child's ratings | Not changed | – | still present | 1 |
| M68 | H1 | E3 | 2 | Changing the language silently removes the chosen scan | Fixed | `a049044` | fixed | 0 |
| M69 | H5 | E3 | 1 | Leave anyway is the primary button | Fixed | `f18a943` | fixed | 0 |
| M70 | H5 | E3 | 1 | Dismiss with reason is the first decision button | Fixed | `f2661ed` | fixed | 0 |
| M71 | H2 | E3 | 1 | Choose changed marks · 0 left unclear | Fixed | `a841f73` | fixed | 0 |
| M72 | H5 | E3 | 1 | Unchanged corrected result can be re-shared | Not changed | – | still present | 1 |
| M73 | H8 | E3 | 1 | Version M label | Not changed | – | still present | 1 |
| M74 | H7 | E3 | 1 | Students columns not sortable | Not changed | – | still present | 1 |

## Not fixed, and why

Every one is also listed in the changelog's compromises. "Rule" means changing it would change what is stored or decided, which the study forbids (A and B must store identical data).

| ID | Heur. | Sev | Screens / task | Problem | Reason |
|---|---|---|---|---|---|
| M05 | H2 | 2 | – | Suggest wording message is English for a German student and praises a 33% result | Content generated by the app (message suggestion); identical in A |
| M09 | H1 | 2 | – | Share dialog/toast does not mention the parent | No change needed: only Omar has a parent account in the demo, and dialog and toast name the parent when there is one |
| M20 | H3 | 2 | – | No edit/delete/undo for support records, notes, messages, replies, assignments, read marks, practice clicks | Editing or deleting stored records would be a new feature (data rules) |
| M25 | H8 | 1 | – | Several overlapping progress counters in review | Merging the review counters would redesign the approved checklist; sev 1 |
| M27 | H1 | 1 | – | Tab counts ignore the search | Sev 1, left as is |
| M32 | H10 | 2 | – | Only help is "How the demo works"; no task help | Task help per role would be new content and would help B participants on the study tasks |
| M35 | H4 | 2 | – | Notification panels differ by role; "published" in a notification | Role features differ; the "published" wording is stored notification text |
| M40 | H4 | 1 | – | Practise at home German only partly translated | Activity texts are content; translating the interface would be a new feature |
| M43 | H5 | 2 | – | Text correction can add content and raise the mark | Re-grading after a text correction is a grading rule |
| M55 | H1 | 1 | – | Difficulty balance says target met with 1 question | Balancer rule |
| M58 | H2 | 1 | – | German help questions; parent notes inside Help requests | Content and information architecture shared with A |
| M59 | H8 | 1 | – | Left column jumps while working | Sev 1, left as is |
| M62 | H4 | 2 | – | Mixed maths vocabulary (denominator / bottom number, practise/practice) | Vocabulary is in content texts |
| M63 | H2 | 2 | – | Generated feedback reads like the wrong advice | Feedback wording comes from the grader (stored data) |
| M64 | H6 | 2 | – | Parent sees comments without the child's answers | Showing children's answers to parents would change parent visibility (rule) |
| M66 | H4 | 1 | – | Encouragement contradicts the child's ratings | Computed content |
| M72 | H5 | 1 | – | Unchanged corrected result can be re-shared | Rule |
| M73 | H8 | 1 | – | Version M label | Required study label |
| M74 | H7 | 1 | – | Students columns not sortable | Sorting would be a new feature |

## Other observations from the re-check

- **E2 (once, not reproduced in two retries):** during a reopened correction, Question 2's text showed Question 1's text after Reopen → Cancel correction → Keep correcting → J, J. The draft-sync code and the J shortcut are identical in A and B (`App.tsx`, same lines), so if this is a timing issue it exists in both designs. Not changed; worth watching in the pilot.
- **E1:** the demo help listed the raw storage key after a reset, which also named the study condition. Fixed (`5a6521a`, display only).
- **E1-24:** the difficulty menus looked like plain pills in E1's screenshots although their style is applied; recorded by E1 as unconfirmed.

## Re-verification after the fixes

- Full T1→T4 protocol path, fresh data, same clock for the upload: A and B store identical data on app code `1132d6b` (`a0b489b6…`) and again on the final app code `5a6521a` (`3ace1d7b…`, 219,281 bytes; the hash changes from day to day because due dates are relative to today).
- Extra parity checks: assigning with a past and an empty due date (`f4b84f06…`); T1 with a language switch after choosing the sample (`49faa20d…`). Identical in A and B.
- Text under 14px: 0–4% on every B page (unchanged by the fixes); no horizontal overflow at 1440×900 and 1280×800.
- Tests: see the final report (typecheck, 15/15 data suites, browser suite).


---

## Appendix E1: full report as written by the evaluator

### Heuristic evaluation — Brightpath — Evaluator E1

**Coverage.** I evaluated every listed screen in the running app (localhost:8461), first in browser tab-3 and, after an interruption, in tab-2.
- Viewports: every screen was checked at 1440×900 and at 1280×800. A JS check at 1280 found no horizontal overflow on any teacher, student or parent route (`scrollWidth = innerWidth = 1280` everywhere). The smallest computed text in the review screen was 13px.
- Data: the interruption lost one unsaved assessment draft, which I rebuilt. Nothing was reset. Student = Omar Hassan (age 9). Parent = Nadia (Omar's parent).
- One state I could not trigger: in S3, a "wrong file" error needs a real file from the OS file picker, which I am not allowed to use.

#### Matrix

| Screen | H1 | H2 | H3 | H4 | H5 | H6 | H7 | H8 | H9 | H10 |
|---|---|---|---|---|---|---|---|---|---|---|
| G1 Sidebar, top bar, role switch (all roles) | OK — active page highlighted, breadcrumb, live sidebar badges ("8 waiting" → "7 waiting"); top bar shows "Omar · Student" / "Nadia · Parent" after a role switch | OK — role-specific menus: student "My work / My results / Get help", parent "Results / Teacher feedback / Practise at home" | OK — breadcrumbs and Back buttons; role switch always at the bottom of the sidebar | OK — same sidebar/top-bar layout in all three roles | N/A — navigation only | OK — all sections visible with counts | OK — Home shortcut cards repeat the sidebar in every role | OK — uncluttered; no overflow at 1280/1440 in any role | N/A — no errors possible | OK — "How the demo works" always in the sidebar (content: see G3) |
| G2 Notifications panel (teacher, student, parent) | V2 — E1-12; V2 — E1-35 | OK — teacher "Check scanned text · Nov 12"; student "Your teacher is here to help!"; parent "Updates about Omar" | V2 — E1-11 | V1 — E1-36 | N/A — read-only list | OK — each item names student/subject, task and date | OK — items jump to the task; student has "Mark all as read" | OK — short lists | N/A — no errors | N/A — self-explanatory |
| G3 "How the demo works" dialog | OK — "No backup exists in this browser."; reset shows "Replace the data in this browser with fresh demo data?" | OK — headings "Student work / AI suggestions / Teacher decisions / Sharing" (but see E1-33 for the wording) | OK — "Got it", ✕, and Cancel in the reset confirmation | OK — standard modal; Esc and ✕ close it | OK — reset needs a second confirmation and keeps a "Before reset" backup | OK — the reset section says exactly what fresh data contains | N/A — rarely used | OK — collapsible "Saved-data backup" and "Reset demo data" sections | N/A — no errors | V2 — E1-33 |
| T1 Home | OK — "Next up · Farida Mansour · Check scanned text" with "Continue review" | OK — plain card labels | OK — cards are links only | V2 — E1-21 | N/A — no data entry | OK — counts on every card | OK — "Continue review" in one click | OK — 6-card grid plus recent activity | N/A — no errors | N/A — dashboard |
| T2 Review submissions list | V1 — E1-27 | OK — the tab names are explained by the empty-state text | OK — "Clear search"; tabs switch freely | OK — status chips match the review page | N/A — list (upload is T7) | V2 — E1-13 | OK — search plus "Show: Needs a decision / Scanned text to check" | V1 — E1-26 | OK — "No matches for “zzqx” here." + Clear search | OK — "Nothing is ready to share yet. A result moves here once every answer is checked and every gap and flag is decided." |
| T3 Review — question view | V1 — E1-03 | OK — "Text is correct · verify", "Hamza felt Very sure · context only" | OK — marks changeable, "Use AI mark (2)", "Mark changes" history | V2 — E1-02 | V3 — E1-01 | OK — original work shown above the extracted text; marking guide expandable | OK — J/K/S shortcuts plus a "Keyboard shortcuts" dialog | V2 — E1-05; V1 — E1-04 | OK — "Uncertain text The scan is unsure about: rcgnet. Compare with the original work, correct the text, then verify it." | OK — "Why the AI suggests 0" explains criteria credited/missing |
| T4 Review — Summary | OK — "Items to do (6)" checklist; header switches to "Ready to share" | V2 — E1-06 | OK — Confirm/Dismiss stay switchable | V3 — E1-09; V1 — E1-08 | V2 — E1-07 | OK — each to-do item names the question or gap | OK — to-do items link to the question | V1 — E1-25 | OK — "Finish the items in step 1 to share." | OK — "What this means:" boxes |
| T5 Share confirmation + after sharing | V2 — E1-10 | OK — "Share results with Hamza Fouad?" with a plain list | OK — Cancel; "You can reopen and correct this result later." | V1 — E1-08 | OK — lists score, marks, topics and message before sharing | OK — the dialog summarises all shared content | N/A — one-off confirmation | OK — compact | N/A — no errors | OK — "AI suggestions are never shown to them." |
| T6 Reopen / correct shared result | OK — banner "Reopened 12/1/2026. Hidden from Hamza until you share it again." | OK — "Reopen to correct", "Put back the shared version" | OK — "Cancel correction" restores the shared version exactly | V2 — E1-16; V1 — E1-17 | OK — the reopen dialog explains the student loses visibility | OK — optional "What needs correcting?" | N/A — rare | OK — "Shared · read-only" state clear | N/A — no errors | OK — the dialog explains the consequences |
| T7 Upload student work dialog | OK — new row "Reading scan" plus toast | OK — "Choose scans or photos", "Language of the answers" | OK — Cancel | OK — standard dialog | V3 — E1-14 | V2 — E1-15 | OK — "Use a sample (demo)" | OK — short form | OK — "Choose the scanned pages first, or use a sample (demo)." | OK — "PDF, JPG or PNG · up to 20 MB each · up to 10 pages" |
| T8 Students list | OK — status column | OK — "Shared", "Average", "Status" | OK — Clear search | OK — same chips as the Review list | N/A — read-only | OK — average and status per row | OK — search plus "Review"/"View latest" | OK — clear table | OK — "No students match “zzqx”." + Clear search | OK — "Select a name to open the profile." |
| T9 Student profile + Send a message | OK — "Recently sent ... Not read yet" plus toast | V2 — E1-18 | OK — Back to students | V1 — E1-17 | OK — empty message blocked | OK — weakest/strongest topics | OK — message type presets | OK — sectioned | OK — "Write a message for Hamza first." | OK — "Hamza sees this in their notifications. Keep it short and kind." |
| T10 Flagged students list | OK — chip counts "Open 3 · New 1 · Support given 2" | OK — "A flag is not a diagnosis, and you decide every step." | OK — filters reversible | V2 — E1-19 | N/A — read-only | OK — reasons on each row | OK — status chips filter | OK — clear list | OK — "No students in this group. Choose another filter above." | OK — "These results aren’t shared yet, so they don’t count..." |
| T11 Flag case page | OK — "Reviewed by you" → "Support given"; "Decision history (1)" | V2 — E1-06 | V2 — E1-20 | V3 — E1-09 | OK — dismiss needs a reason; "Save note" disabled while empty | OK — "Why Hamza is flagged" with "Review answer" | OK — "Record as support" from suggested actions | OK — long but sectioned | OK — "Give a reason for dismissing the flag." / "Describe the support you gave." | OK — "Later shared results in this topic are compared with the ones before this date." |
| T12 Learning insights (5 tabs) | OK — "Youssef, Kareem, Farida have new work waiting for your review that could change this." | V2 — E1-18; V1 — E1-22 | OK — tabs switch freely | V2 — E1-21 | N/A — read-only | OK — struggling students named per topic | OK — "Assign practice", "Profile", "Evidence" | OK — cards, tables, footnotes | N/A — no errors | OK — "Trend compares the earlier half of those answers with the more recent half" |
| T13 Create assessment — Create tab | V2 — E1-29 | OK — "Learning objectives (topics)", "Difficulty balance (optional)" | OK — ✕ remove, ↑↓ reorder, Cancel in the assign confirmation | V1 — E1-24 | V3 — E1-28 | OK — sticky "Your assessment" summary panel | OK — "Select everyone not assigned"; swap suggestion "Accept" | OK — numbered steps 1-2-3 | V1 — E1-23 | OK — "Add a title in step 1 to continue." / "Add at least one question in step 2 to continue." |
| T14 Drafts and saved tab | OK — toasts "Draft saved. You’ll find it under Drafts and saved." / "Plant check December assigned to 18 students."; the list shows "assigned to 18 students" | OK — "Preview as student", "Reuse", "Assign" | V2 — E1-30 | V1 — E1-31 | OK — re-assigning greys out students who already have it ("Already assigned") | OK — each row shows unit, question count, marks and difficulty mix | OK — "Reuse" and "Assign" straight from the list | OK — compact rows | OK — "Everyone already has this template." explains why nobody can be chosen | N/A — self-explanatory list |
| T15 My questions + Add a question editor | OK — live "Check and save · 6 to fix" list; "4 of 5 marks" counter | OK — "Marking criteria", "Accepted words or phrases" with a worked example "root / roots / Wurzel" | OK — Cancel; "Save as draft"; delete asks "Delete this question?" | V1 — E1-32 | OK — "Save question" disabled until every check passes; used questions can’t be deleted ("so their results stay complete") | OK — all unmet checks listed in one place | OK — "Test the marking: type an answer a student might give" | OK — numbered sections 1-4 | OK — "The criteria add up to 4 marks, but the question is worth 5." | OK — inline rules on how criteria are matched |
| T16 Help requests | OK — "2 waiting for your reply" → "1 waiting"; toast "Reply sent to Hamza Fouad. They have been notified."; card moves to "Answered (2)" | OK — reply starters offered in the student’s language (German for Hamza, English for Omar) | OK — the reply box can be edited before sending | OK — same card layout for every request | OK — "Send reply" disabled while empty, with "Write a reply or pick a starter to send." | OK — shows the question, "Help seen first: Small hint · didn’t help", "Already tried" and "asks" | OK — one-click reply starters | OK — one card per request; answered ones collapsed | OK — the hint text explains the disabled button | OK — "Hamza sees this on their Get help page and in their bell." |
| S1 Student Home | OK — "Your teacher shared a new result · See it"; "Next · Plant check December · Send my work" | V3 — E1-34 | OK — every card is a link; nothing destructive | OK — same card style as teacher Home | N/A — no data entry | OK — latest grade, next task and help visible at once | OK — "Send my work" directly from Home | OK — friendly, uncluttered | N/A — no errors | N/A — dashboard |
| S2 My work (to send / sent, processing) | V2 — E1-29 | OK — "Send a photo or scan of each finished assessment. Your teacher checks it before you see your marks." | OK — "Send my work" opens a cancellable dialog | V2 — E1-37 | OK — sent items leave "To send", so a double send is impossible | OK — due date and question count on every item | OK — one button per item | OK — "To send (3)" / "Sent (2)" split; toast covers "See my results" (cf. E1-04) | N/A — no errors | OK — the page intro explains the process |
| S3 Send-work step 1 | OK — "How sure were you? 1 of 6" counter; footer "✓ Photo or scan chosen · How sure: 1 of 1 questions" | V1 — E1-44 | OK — ✕ close; Cancel | OK — same dialog pattern as the teacher upload | OK — "Next" disabled until file and all ratings are given, with the reason "To go on, choose your photo or scan, and choose how sure you felt for every question." | OK — question text repeated next to each confidence rating | OK — emoji buttons, one click per question | OK — clear 2-step indicator; sticky footer at 1280 | N/A — a wrong-file error can only be triggered via the OS file picker, which was not used | OK — "PDF, JPG or PNG · up to 20 MB each · several pages are fine" |
| S4 Send-work step 2 + success | OK — "Your work was sent to your teacher." then "Sent ✓ · getting it ready for your teacher" → "waiting for your teacher" | OK — "Send this to Ms. Raghda?" | OK — "Change" on every row, "Go back and change", Cancel | OK — "Change" links consistent | OK — "After you send it, you can’t change it or send it again." | OK — summary of assessment, language, file and confidence | N/A — once per assessment | OK — compact summary | N/A — no errors | OK — "What happens next: Ms. Raghda checks your work, then shares your marks with you." |
| S5 My results list | OK — "New" badge on the newest result | OK — "Only results your teacher has checked and shared." | OK — each row opens a result; Back from the result | V1 — E1-17 | N/A — read-only | V2 — E1-37 | OK — bar chart plus list | OK — clear chart and ring percentages | N/A — no errors | N/A — self-explanatory |
| S6 One result page | OK — "Your grade: 72% · 18 / 25 marks · Checked by your teacher" | V3 — E1-34 | OK — "Back to my results", breadcrumb | V1 — E1-17 | N/A — read-only | OK — each question shows the answer, mark, feedback and "You felt" | OK — "Practise fractions" link to Get help | OK — card per topic; demo note clearly boxed | N/A — no errors | OK — tip text "if the bottom numbers are different, draw both fractions first" |
| S7 Get help | OK — "You are here" step marker; "Your question was sent to your teacher. Waiting for your teacher" | OK — "Small hint / Bigger hint / Example / Ask my teacher", child-level hints | OK — Cancel in the ask form; "Ask another question" | V1 — E1-39 | OK — steps unlock in order ("Try the step above first."), so the answer isn't revealed at once | OK — the question is repeated above the hints | OK — "Did this help? Yes / Not yet" moves the child on quickly | OK — clear vertical step list | V2 — E1-38 | OK — "Start with a small hint. Each step helps a bit more, but never gives you the answer." |
| S8 Leaving with unsent text | OK — dialog "Leave without sending?" appears | OK — "You started your question to your teacher but haven’t sent it yet..." | OK — "Cancel" (stay) / "Leave anyway" | OK — standard confirmation dialog | OK — warns before losing typed text | OK — the dialog names what would be lost | N/A — one-off | OK — short dialog | OK — "Choose “Cancel” to stay and finish it." | N/A — no help needed |
| P1 Parent Home | V2 — E1-35 | OK — "Omar’s learning", "Only results Ms. Raghda has checked and shared appear here." | OK — every card is a link | V2 — E1-42 | N/A — no data entry | OK — latest result, message and topics on one screen | OK — "Read all feedback", "Practise at home" shortcuts | OK — clear cards | N/A — no errors | N/A — dashboard |
| P2 Parent Results | OK — "Latest 72% · was 88% on Oct 29" | OK — "Practising / Doing well" | OK — "Feedback" buttons, breadcrumb | V2 — E1-42 | N/A — read-only | OK — per-subject chart plus topic summary | OK — "Feedback" per result | OK — one card per subject | N/A — no errors | OK — "Teacher-checked progress for Omar, one subject at a time." |
| P3 Teacher feedback (mark read, note) | OK — toast "Marked as read. Your note was sent to Ms. Raghda."; "You marked this as read on 12/2/2026" | OK — "We’ve read this", "Add a short note" | V1 — E1-43 | V1 — E1-17 | OK — the note is optional and the button label changes to "Mark as read and send note" | OK — every question's mark and comment listed | OK — one-click "We’ve read this" | OK — older results collapsed | N/A — no errors | OK — "Optional. Ms. Raghda can see that you read it." |
| P4 Practise at home (language, "we practised this") | OK — "Nice! Practice noted." and "Practised 1× · last on Dec 2" | OK — everyday activities with "You need: Two paper circles..." | V2 — E1-40 | V1 — E1-41 | V2 — E1-40 | OK — each activity shows materials and steps | OK — activity language switch | OK — collapsible activity cards, ~10 min each | N/A — no errors | OK — "Chosen by Ms. Raghda after checking Omar’s work. Short activities with things you have at home." |

#### Violations

1. **E1-01** — T3 Review question view — **H5** — Element: "Verify and go to next" on Hamza Fouad, Question 1. What happens: the scan read the original "Es regnet." as "Es rcgnet." (68% sure), and the page warned "Uncertain text The scan is unsure about: rcgnet...". One click on "Verify and go to next" marked the uncorrected text "Text verified", set the mark to "Approved by you" (0/4) and approved the AI feedback. There was no warning, and "Unsure about rcgnet" stayed visible next to "Text verified". Why: one primary click commits a wrong transcript, a mark and feedback even though the page knows the text is doubtful. (After the correction the AI suggested 1/4.) Severity **3**. Viewport: 1440×900.

2. **E1-02** — T3 — **H4** — Element: "Save correction & verify". What happens: after clicking it, the toast says "Text saved. The AI suggestion was updated; marks you set stay as they are." But the answer went back to "Not verified yet", the counter became "0/3 answers verified · 1 to check", and the to-do count rose from 5 to 7. The "Uncertain text — The scan is only 68% sure" warning still asked to correct the text. Why: the label promises "verify" but the action doesn't verify. Severity **2**. Viewport: 1440×900.

3. **E1-03** — T3 — **H1** — Element: badge "Text verified". What happens: after I typed a correction, the badge still said "Text verified" until I pressed save. Severity **1**. Viewport: 1440×900.

4. **E1-04** — T3/T4 (also S2) — **H8** — Element: toasts at the bottom right. What happens: toasts covered the sticky "Verify and go to next" button and the Summary red-flag "Dismiss" button. On the student's My work page, "Your work was sent to your teacher." covered "See my results". Severity **1**. Viewport: 1440×900.

5. **E1-05** — T3 — **H8** — Element: review layout at 1280×800. What happens: the answer and "Mark and feedback" panels stack in one column, so on load the AI mark and feedback are below the fold. The sticky "Verify and go to next" button, which also approves the mark, stays visible. At 1440 the panels sit side by side. Why: the teacher must scroll for the core grading information and is invited to approve a mark they haven't seen. Severity **2**. Viewport: 1280×800.

6. **E1-06** — T4, T11 — **H2** — Element: "Suggest wording" and the prefilled "Message to Hamza". What happens: Hamza works in German. "Suggest wording" produced the English "Well done, Hamza! Thank you for working so carefully. Next, let’s practise water cycle and weather patterns together." That message says "Well done" for 4/12 (33%) and names "weather patterns", a gap the teacher had just dismissed. The flag case prefilled the English "Hi Hamza! Let’s practise reading data...". (The help-request reply starters, by contrast, do adapt to German.) Severity **2**. Viewport: 1440×900, 1280×800.

7. **E1-07** — T4 — **H5** — Element: "Personal message for Hamza" with "Save message". What happens: with unsaved text in the box, "Review and share" showed "Personal message: none" with no warning. Leaving with "Back to review submissions" silently discarded the typed text. Why: typed text is lost without warning. The student role does warn in the same situation ("Leave without sending?", S8), so the teacher side is also inconsistent. Severity **2**. Viewport: 1440×900.

8. **E1-08** — T4/T5 — **H4** — Element: the share action. What happens: one action has four names: "Approve & share", "Review and share", "Share results" and "Share corrected result". "You’ll see exactly what Hamza will see before anything is shared" leads to a text summary, not Hamza's view. Severity **1**. Viewport: 1440×900.

9. **E1-09** — T4 vs T11 — **H4** — Element: "red flag" / "flag" confirmation. What happens: the Summary says of a red flag "Confirm it to follow it up (the parent sees it as an area to keep practising)". After I confirmed it there, Hamza's case in Flagged students was still "New" with its own "Confirm flag". Confirming that showed "Flag confirmed for Hamza Fouad. **Only you see it**". Why: two confirmations with the same name, different meaning and opposite visibility for a sensitive label about a child (see also E1-34). Severity **3**. Viewport: 1440×900, 1280×800.

10. **E1-10** — T5 — **H1** — Element: "Share results with Hamza Fouad?" and the post-share toast. What happens: both mention only Hamza ("Hamza will see:", "Hamza has been notified."). The parent is not mentioned, although the Summary says gaps and flags go to "the student and parent". Severity **2**. Viewport: 1440×900.

11. **E1-11** — G2 (teacher and student) — **H3** — Element: the notifications panel. What happens: Escape does not close it in the teacher or student role. In the teacher role, clicking outside didn't close it either; only the bell does. In the same session, Escape did close the "Keyboard shortcuts" dialog. Severity **2**. Viewport: 1440×900.

12. **E1-12** — G2 (teacher) — **H1** — Element: badge "Notifications, 6 new". What happens: the badge stayed at 6 through opening the panel, clicking items, and sharing Hamza's result. The panel is a rolling top-6 task list: when Hamza's item cleared, Lina's took its place. Meanwhile 7–9 submissions plus 2 help requests were waiting, and there is no "see all". The badge only dropped (to 5) after I answered a help request, leaving fewer than 6 tasks. Why: "6 new" is neither a count of new items nor of all tasks. Severity **2**. Viewport: 1440×900.

13. **E1-13** — T2 — **H6** — Element: list rows. What happens: rows show no submission date and there is no sorting. "Draft 50%" is ambiguous. After a second upload there were two identical "Kareem Fathy · Science · Weather & Water" rows. The Shared tab lists 39 rows the same way. Severity **2**. Viewport: 1440×900, 1280×800.

14. **E1-14** — T7 — **H5** — Element: "Upload" in "Upload a student’s work". What happens: uploading for Kareem / Weather & Water while a submission was already waiting created a duplicate without warning. Flagged students then showed "2 results waiting · Weather & Water 25% (not shared), Weather & Water 63% (not shared)". The dialog also opens with "Omar Hassan" preselected. Severity **3**. Viewport: 1280×800.

15. **E1-15** — T7 — **H6** — Element: "Student" dropdown. What happens: 16 names in a non-alphabetical order, with no search. Farida Mansour and Hamza Fouad are missing without explanation (the class has 18). Severity **2**. Viewport: 1280×800.

16. **E1-16** — T6 — **H4** — Element: dialog "Cancel this correction?" with buttons "Cancel" / "Put back the shared version". What happens: a "Cancel" button sits inside a "Cancel ...?" dialog, so it is ambiguous. Severity **2**. Viewport: 1440×900.

17. **E1-17** — T6, T9, T11, S5/S6, P3 — **H4** — Element: dates. What happens: dates mix "Uploaded 11/11/2026", "Shared 12/1/2026" and (student result) "Shared 11/10/2026" with "Nov 10" (student results list) and "Dec 1". The parent sees "You marked this as read on 12/2/2026". The due-date picker uses "mm/dd/yyyy". One assessment shows "Oct 15" on the flag page and "Shared Oct 18" on the profile, without labels. Why: "12/1/2026" is ambiguous for children, parents and teachers used to day/month. Severity **1**. Viewport: both.

18. **E1-18** — T9, T12 — **H2** — Element: concern labels. What happens: the profile shows "Weather patterns (0%)" under "No concern" (the gap had been dismissed). Insights Students tab shows "Youssef Ali · 25% average · No concern" and "Hana Nabil · -33 points since the first · No concern" in green. Severity **2**. Viewport: 1280×800.

19. **E1-19** — T10 — **H4** — Element: summary cards vs filter chips. What happens: "Improving" is both a priority card and a status chip. The cards look like the clickable Home cards but are inert. Severity **2**. Viewport: 1280×800.

20. **E1-20** — T11 — **H3** — Element: support records, notes, "Confirm flag". What happens: there is no edit or delete for recorded support ("Targeted practice · Reading data · Dec 1") or notes. "Confirm flag" has no undo. Severity **2**. Viewport: 1280×800.

21. **E1-21** — T1 vs T12 — **H4** — Element: Home card "Learning insights · 23 decisions pending" (later 22). What happens: the Insights page lists no such decisions, only "4 flags on individual results still need your decision in Review submissions." Severity **2**. Viewport: 1440×900, 1280×800.

22. **E1-22** — T12 — **H2** — Element: "Common learning gaps — Topics where most students are below 60% or flagged". What happens: the list includes "Fraction models · 4 students · 83%" but leaves out "Adding fractions · 44% · Falling". Severity **1**. Viewport: 1280×800.

23. **E1-23** — T13 — **H9** — Element: "Assign to students". What happens: the button is greyed out with no students ticked, and no message says why. Severity **1**. Viewport: 1280×800.

24. **E1-24** — T13 — **H4** — Element: difficulty badges "Easy / Medium / Difficult" on bank questions. What happens: they look like status badges but are dropdowns that change a built-in question's difficulty. Severity **1**. Viewport: 1280×800.

25. **E1-25** — T3/T4 — **H8** — Element: progress counters. What happens: six overlapping counters ("6 things to do before sharing", "0/3 answers verified · 1 to check", "Learning gaps 0/3 decided", "3 gap or flag decisions left", "6 left before sharing", "6 to do"). Question 1 said "2 to check" while the side panel said "1 to check". Severity **1**. Viewport: 1440×900.

26. **E1-26** — T2 — **H8** — Element: Shared rows and search box. What happens: each row repeats "Shared" three times. The placeholder is cut to "Search by student or assessme" at both widths. Severity **1**. Viewport: both.

27. **E1-27** — T2 — **H1** — Element: tab counters during search. What happens: with "No matches for “zzqx” here.", the tabs still read "To review 7 · Ready to share 0 · Shared 39". Severity **1**. Viewport: 1440×900.

28. **E1-28** — T13 Create — **H5** — Element: the whole Create form. What happens: after I typed the title "Plant check December" and added a question, clicking "Home" in the sidebar left without warning. Back on Create, the title and question were gone, because nothing is kept until "Save as draft" is pressed. The student "Get help" form does warn in the same situation ("Leave without sending?"). Why: a teacher can lose an assessment they were building with one stray click. Severity **3**. Viewport: 1440×900.

29. **E1-29** — T13 → S1/S2 — **H1** — Element: "Due date (optional)" vs the student's due date. What happens: I left the due date empty when assigning "Plant check December". Omar's Home and My work then showed "Due Sat, Dec 5, 2026 · 1 question". Why: the teacher is never told a default deadline was set, and the child sees a deadline the teacher didn't choose. Severity **2**. Viewport: 1440×900.

30. **E1-30** — T14 Drafts and saved — **H3** — Element: assessment rows (buttons "Preview as student", "Reuse", "Assign"). What happens: there is no Edit, Delete or Unassign. "Plant check December", assigned to all 18 students, cannot be withdrawn or corrected. Severity **2**. Viewport: 1440×900, 1280×800.

31. **E1-31** — T14 — **H4** — Element: naming. What happens: the same object is called an "assessment" (page title, "Create assessment"), a "draft" ("Save as draft", tab "Drafts and saved") and a "template" ("Everyone already has this template.", Home "5 saved templates", "in 1 template"). Rows also read "1 questions" and "1 marks". Severity **1**. Viewport: 1440×900.

32. **E1-32** — T15 Add a question — **H4** — Element: criterion placeholders. What happens: in a "Science: Plants & Life Cycles" question, the criterion examples read "Names the tool" and "thermometer / temperature / degrees", from a weather question. The list shows "1 marks". Severity **1**. Viewport: 1440×900.

33. **E1-33** — G3 "How the demo works" — **H10** — Element: dialog content (the only help in the app). What happens: the same text appears in all three roles, written for developers: "Synthetic classroom records with simulated OCR and grading", "the question’s rubric", "A backup is made before saved data is upgraded, restored or reset." It gives no task steps (how to send work, review, or read feedback). Children and parents get no help written for them. Severity **2**. Viewport: 1440×900.

34. **E1-34** — S1 Student Home, S6 Result, student notifications — **H2** — Element: support/flag wording shown to the 9-year-old. What happens: Omar sees "Extra help: Requires additional support in fractions", "A mistake to watch: Incorrect comparison of fractions" and a notification category "Additional Support". The result page repeats "Requires additional support in fractions." Why: this is clinical teacher/flag language on a child's screen. It contradicts the teacher-side promise that a confirmed flag is something "Only you see". (Omar is a "High priority · Support given" case.) Severity **3**. Viewport: 1440×900, 1280×800.

35. **E1-35** — G2 (student, parent), P1 — **H1** — Element: the bell. What happens: the student bell showed only four pre-seeded "Demo example" items. Nothing appeared for the newly assigned "Plant check December" or for the work Omar had just sent. The parent bell said "You’re all caught up." while parent Home showed the latest teacher feedback as "Not marked as read yet". Why: the bell doesn't reflect real events for students and parents. Severity **2**. Viewport: 1440×900.

36. **E1-36** — G2 — **H4** — Element: the notifications panel across roles. What happens: the teacher panel ("Needs your attention") has no read state and no "Mark all as read". The student panel has "Mark all as read" and per-item "Mark as read". The parent panel is a bare "Updates about Omar". Severity **1**. Viewport: 1440×900.

37. **E1-37** — S5 My results, S2 My work — **H6** — Element: result names. What happens: My results lists "Math: Fractions in Everyday Life" twice and "Science: Plants & Life Cycles" twice, named by unit only. My work names the same items by title ("Fractions check", "Plant life quick check"), and one to-send item has no title at all ("Math: Fractions in Everyday Life"). Why: a child can tell results apart only by date. Severity **2**. Viewport: 1440×900, 1280×800.

38. **E1-38** — S7 Get help → Ask my teacher — **H9** — Element: "Send to my teacher". What happens: the button stays greyed out until "What feels confusing?" is filled. Only the other box is marked "(optional)", and no message says what's missing. The send-work dialog does explain its disabled "Next". Why: a 9-year-old can't tell why the button doesn't work. Severity **2**. Viewport: 1440×900.

39. **E1-39** — S7 — **H4** — Element: the teacher's reply under "Help on other questions". What happens: the reply ("Stell dir dieselbe Pizza vor...") uses the same grey box and icon style as the hints and examples. It has no author or date; only a "Your teacher replied" badge sits on the card. The ask form's placeholder "I drew two pizzas…" appears on a plant question. Severity **1**. Viewport: 1440×900.

40. **E1-40** — P4 Practise at home — **H3** (also H5) — Element: "We practised this". What happens: each click adds one session. Two clicks the same day gave "Practised 2× · last on Dec 2". There is no undo, and the button doesn't change state after a click. Why: an accidental double tap inflates practice data the teacher may rely on. Severity **2**. Viewport: 1440×900.

41. **E1-41** — P4 — **H4** — Element: "Activity language: Deutsch". What happens: only the activity body is translated. Topic headings, the badge "Ms. Raghda is following up in class" and "We practised this" stay English. The German text mixes formal "Falten Sie / Fragen Sie" with informal plural "Sucht gemeinsam / Sprecht / lest". Severity **1**. Viewport: 1440×900, 1280×800.

42. **E1-42** — P1 Parent Home vs P2 Results / P4 — **H4** — Element: topic status wording. What happens: Home "Working on" lists "Plant vocabulary — Ms. Raghda is following up in class" and "Weather observations — A practice topic". Results lists both as "Practising — Ms. Raghda chose this topic to practise". Home omits "Comparing fractions", which Practise at home lists first with "Ms. Raghda is following up in class". Why: parents get three different descriptions of what the child is working on. Severity **2**. Viewport: 1440×900, 1280×800.

43. **E1-43** — P3 Teacher feedback — **H3** — Element: "Mark as read and send note". What happens: after sending, the card shows "You marked this as read on 12/2/2026. Your note: “...”". There is no way to undo the read mark or to edit or withdraw the note. Severity **1**. Viewport: 1440×900.

44. **E1-44** — S3/S4 Send-work dialog — **H2** — Element: demo footnote. What happens: a child-facing dialog says "Demo: your file isn’t read for marking. Sample answers stand in for it, and the submission is saved in this browser. The photo preview stays on this screen only." Why: technical wording that a 9-year-old won't understand, inside an otherwise child-friendly dialog. Severity **1**. Viewport: 1440×900, 1280×800.

#### Counts

All rows evaluated. 44 violations in total.

**Per heuristic**

| Heuristic | Violations | IDs |
|---|---|---|
| H1 Visibility of system status | 6 | E1-03, E1-10, E1-12, E1-27, E1-29, E1-35 |
| H2 Match with real world | 5 | E1-06, E1-18, E1-22, E1-34, E1-44 |
| H3 User control and freedom | 5 | E1-11, E1-20, E1-30, E1-40, E1-43 |
| H4 Consistency and standards | 14 | E1-02, E1-08, E1-09, E1-16, E1-17, E1-19, E1-21, E1-24, E1-31, E1-32, E1-36, E1-39, E1-41, E1-42 |
| H5 Error prevention | 4 | E1-01, E1-07, E1-14, E1-28 |
| H6 Recognition rather than recall | 3 | E1-13, E1-15, E1-37 |
| H7 Flexibility and efficiency | 0 | — |
| H8 Aesthetic and minimalist design | 4 | E1-04, E1-05, E1-25, E1-26 |
| H9 Error recognition and recovery | 2 | E1-23, E1-38 |
| H10 Help and documentation | 1 | E1-33 |
| **Total** | **44** | |

**Per severity**

| Severity | Count | IDs |
|---|---|---|
| 4 catastrophe | 0 | — |
| 3 major | 5 | E1-01, E1-09, E1-14, E1-28, E1-34 |
| 2 minor | 22 | E1-02, E1-05, E1-06, E1-07, E1-10, E1-11, E1-12, E1-13, E1-15, E1-16, E1-18, E1-19, E1-20, E1-21, E1-29, E1-30, E1-33, E1-35, E1-37, E1-38, E1-40, E1-42 |
| 1 cosmetic | 17 | E1-03, E1-04, E1-08, E1-17, E1-22, E1-23, E1-24, E1-25, E1-26, E1-27, E1-31, E1-32, E1-36, E1-39, E1-41, E1-43, E1-44 |
| 0 | 0 | — |

#### Re-check

Final build. Demo data was reset in the app ("How the demo works" → "Reset demo data…" → "Yes, reset and reload") and the same steps were redone. Viewports 1440×900 and 1280×800 where relevant. The original matrix and list above are unchanged.

E1-01 · partly fixed · sev 2 · The button now reads "Verify anyway and go to next", and a note reads "Verifying approves this text and the mark and feedback shown for this question. Change the mark or feedback first if they need it." But one click still approves the uncertain text "Es rcgnet." with mark 0/4 and feedback, without confirmation (toast "Text verified. Mark and feedback approved."). Afterwards "Text verified" still shows next to "Unsure about rcgnet."
E1-02 · still present · sev 2 · "Save correction & verify" still leaves the answer "Not verified yet" and the count at "7 things to do before sharing". The warning "The scan is only 68% sure of this text. … correct the text, then verify it" stays after the correction.
E1-03 · still present · sev 1 · With an unsaved edit in "Extracted text", the badge still says "Text verified".
E1-04 · partly fixed · sev 1 · Toasts now sit bottom-centre and no longer cover "Verify and go to next" or the right-hand buttons. On Summary, "Learning gap dismissed: Weather patterns. It won’t be shared." still covers the red-flag title "Low overall score needs a teacher check" (1440).
E1-05 · fixed · sev 0 · At 1280×800, Q2 shows answer and "Mark and feedback" side by side; the "Mark and feedback" heading is at 302 px from the top, in the right column, above the fold.
E1-06 · still present · sev 2 · "Suggest wording" for German-language Hamza still gives "Well done, Hamza! Thank you for working so carefully. Next, let’s practise water cycle and weather patterns together." ("weather patterns" was dismissed). The flag page still prefills "Hi Hamza! Let’s practise reading data. Try the practice ideas in Get help, then tell me how it went."
E1-07 · fixed · sev 0 · The share dialog warns "You typed a personal message that isn’t saved, so it won’t be shared. Choose “Cancel”, then “Save message”…". Back shows "Leave without saving? You started a personal message for Hamza that is not saved yet."
E1-08 · fixed · sev 0 · The header and bottom buttons are both "Review and share", and the bottom text is "Before anything is shared, you’ll see a summary of what Hamza will see." The dialog confirms with "Share results".
E1-09 · partly fixed · sev 2 · Summary now says "This is separate from the student’s case in Flagged students, which is your private support record." plus "Parents see a confirmed flag in plain language as an area to keep practising." The flag page says "You confirmed this flag on Dec 3. It stays in your support records; only you see it." There are still two "confirm" steps for one child, but they are now explained.
E1-10 · still present · sev 2 · The dialog still has "Hamza will see:" and "Notification: Hamza is notified that the result is ready.", and the toast says "Results shared with Hamza Fouad. Hamza has been notified." The parent is not mentioned.
E1-12 · fixed · sev 0 · Badge "Notifications, 10 waiting", panel "Needs your attention (10)" and "Showing 6 of 10. Open Review submissions or Help requests for all of them." The count fell to 9 after sharing.
E1-13 · partly fixed · sev 1 · Rows now show "Sent Nov 12", "Draft mark 50%", "Shared Dec 3" and "Mark 33%", newest first. At 1280 the Omar row is cut off: "Fractions check · Math · Fractions in Everyday Life · Shared N…".
E1-14 · fixed · sev 0 · No student is preselected ("Choose a student"). Choosing Kareem shows "Kareem already has Science: Weather & Water work waiting for review (sent Nov 7). Uploading adds a second one."
E1-15 · fixed · sev 0 · Names are alphabetical (Adam Samir … Ziad Mostafa), with the note "Only students with an assessment they haven’t sent yet are listed."
E1-16 · fixed · sev 0 · The "Cancel this correction?" buttons are now "Keep correcting" / "Put back the shared version".
E1-18 · fixed · sev 0 · Insights Students now shows neutral "Not flagged" badges, explained by "“Not flagged” means no repeated weakness in shared results. It is not a judgement of the average…". The profile reads "No open gap · Weather patterns (0%)".
E1-19 · fixed · sev 0 · The summary is a plain line ("3 high priority · 0 need attention · 0 monitoring · 0 getting better"), distinct from the "Improving" filter chip.
E1-20 · still present · sev 2 · The support record "Targeted practice · Reading data · Dec 3" and saved notes still have no edit or delete. "Confirm flag" disappears after use and has no undo.
E1-21 · fixed · sev 0 · The Home card "Learning insights · 17 topics to look at" matches the Insights tab "Topics 17".
E1-22 · fixed · sev 0 · The description is now "The 5 topics with the most students below 60% in that topic or flagged for it, most students first.", which matches the list.
E1-23 · fixed · sev 0 · Next to the greyed button: "Choose at least one student to assign it."
E1-24 · still present · sev 1 · Difficulty is still a dropdown styled as a badge on each bank question (combobox "Easy/Medium/Difficult"). In screenshots at both widths it showed as a solid coloured pill with no readable label, although computed style is legible (green 15 px text on a pale green background). I list this as an unconfirmed rendering issue only.
E1-25 · still present · sev 1 · Several counters still show at once: "7 things to do before sharing", "0/3 answers verified · 1 to check", "1 changed mark to choose", "Learning gaps 0/3 decided", "3 gap or flag decisions left", "7 left before sharing".
E1-26 · fixed · sev 0 · Shared rows now read "✓ Shared" plus "Mark 33%", with the date in the subtitle. The placeholder "Search student or assessment" fits at both widths.
E1-27 · still present · sev 1 · During "No matches for “zzqx” here." the tabs still read "To review 7 · Ready to share 0 · Shared 39" (1280).
E1-28 · fixed · sev 0 · Leaving Create with a title and one question shows "Leave without saving? You started a new assessment that is not saved yet. If you leave now, it will be lost." with "Keep writing" / "Leave anyway".
E1-30 · partly fixed · sev 2 · Drafts now have "Edit" and "Delete". Assigned rows (e.g. "Plant check December · Assigned · assigned to 18 students") still offer only "Preview as student / Reuse / Assign", with no way to withdraw or correct.
E1-31 · partly fixed · sev 1 · There are now "Draft"/"Assigned" badges, "Everyone already has this assessment.", "1 question", "1 mark", "in 1 saved assessment" and Home "4 draft or saved assessments". My questions still says "Ready questions can be added to any template…" and "Questions used in a template … can’t be deleted".
E1-32 · fixed · sev 0 · Criterion placeholders are now generic ("e.g. Names the main idea", "one accepted word per line / same idea / other wording"), and the list says "1 mark".
E1-33 · still present · sev 2 · The dialog still opens with "Synthetic classroom records with simulated OCR and grading…" and "the question’s rubric". It now also shows a storage key ("brightpath-ms4-design-b-v1-before-restore-reset-2026-12-02T15-35-48-703Z") and a "Restore…" button. It is the same text in every role, with no task steps.
E1-11 · fixed · sev 0 · Escape now closes the panel for the teacher ("Needs your attention (10)") and the student ("Your notifications"). Clicking an empty part of the top bar also closes the teacher panel.
E1-44 · fixed · sev 0 · The send dialog now says "This is a practice version: the app doesn’t read your photo. It uses sample answers instead…" and "A photo or a PDF of your work · you can add more than one page".
E1-34 · partly fixed · sev 2 · Headings are softer: Home now says "Watch out for" and "Your teacher will help with"; the result page says "Help from your teacher". The text 9-year-old Omar sees is still flag wording: "Requires additional support in fractions" (Home and result page), "Incorrect comparison of fractions", and the bell category "Additional Support".
E1-37 · partly fixed · sev 1 · The newest result now shows its title: "Fractions check · Math: Fractions in Everyday Life · Shared Nov 10". Older results are still listed by unit only and repeat ("Science: Plants & Life Cycles · Shared Oct 19" / "… · Shared Sep 23"). My work still has an item with no title ("Math: Fractions in Everyday Life · Due Wed, Dec 9, 2026 · 6 questions").
E1-38 · fixed · sev 0 · The field is now labelled "What feels confusing? (needed)", with the status "Write what feels confusing, then you can send it." next to the greyed "Send to my teacher". The placeholder is now "I read the hint and tried…".
E1-39 · fixed · sev 0 · The teacher's reply is now a separate box, "Ms. Raghda replied · Nov 6: Stell dir dieselbe Pizza vor…", styled differently from hints ("Example … Opened").
E1-17 · partly fixed · sev 1 · Most dates now use one format and are labelled: "Uploaded Nov 11", "Reopened Dec 3", "Sent Oct 15" vs "Shared Oct 18", student "Shared Nov 10", parent "You marked this as read on Dec 4". Still mixed: the due-date field shows "mm/dd/yyyy", and the demo dialog shows "Saved 12/2/2026, 5:35:48 PM".
E1-29 · fixed · sev 0 · Create/Assign now says "If you leave it empty, students see the unit’s date: Mon, Dec 7, 2026.", and Omar's My work shows "Plant check December … Due Mon, Dec 7, 2026". This default date moves forward with the calendar (it was "Sun, Dec 6, 2026" the day before), but teacher and student always match.
E1-35 · partly fixed · sev 2 · The parent bell now says "No new results. Feedback you haven’t marked as read is on Teacher feedback." The student bell ("Notifications, 3 new") still lists only the four "A sample notification that comes with the demo" items and nothing for the newly assigned "Plant check December".
E1-36 · partly fixed · sev 1 · The teacher badge now counts tasks ("Notifications, 10 waiting" / "Needs your attention (10)"); the student badge counts unread items ("3 new", with "Mark all as read"); the parent panel is text only ("Updates about Omar"). The difference is clearer now, but the three roles still use three different panel models.
E1-40 · still present · sev 2 · Two clicks on "We practised this" the same day give "Practised 2× · last on Dec 4" (toast "Nice! Practice noted."). There is no undo, and the button does not change after a click.
E1-41 · still present · sev 1 · With "Deutsch", only the activity text is translated. Headings, "Ms. Raghda is following up in class", "Came up in 2 checked assessments" and "We practised this" stay English. The German still mixes "Falten Sie / Fragen Sie" with "Sucht gemeinsam / Sprecht / lest es ab".
E1-42 · partly fixed · sev 1 · Parent Home now separates "Topics to practise from this result" (Comparing fractions, Adding fractions) from "Working on (all results)". But Home still says "Plant vocabulary — Ms. Raghda is following up in class" and "Weather observations — A practice topic", while Results lists both as "Practising — Ms. Raghda chose this topic to practise."
E1-43 · still present · sev 1 · After "Mark as read and send note" the card shows "You marked this as read on Dec 4. Your note: “Thanks, we will practise.”", with no undo or edit (toast "Marked as read. Your note was sent to Ms. Raghda.").

**Re-check totals (44 IDs):**
- **Fixed (20):** E1-05, 07, 08, 11, 12, 14, 15, 16, 18, 19, 21, 22, 23, 26, 28, 29, 32, 38, 39, 44.
- **Partly fixed (12):** E1-01, 04, 09, 13, 17, 30, 31, 34, 35, 36, 37, 42.
- **Still present (12):** E1-02, 03, 06, 10, 20, 24, 25, 27, 33, 40, 41, 43.
- **Severity now:**
  - Before: three 3s (E1-01, E1-09, E1-34) and twenty-two 2s.
  - Now: no 3s or 4s, eleven 2s (E1-01, 02, 06, 09, 10, 20, 30, 33, 34, 35, 40) and thirteen 1s.
  - In detail: E1-28 and E1-14 are fixed. E1-01, E1-09 and E1-34 dropped to 2. E1-42 dropped to 1.


---

## Appendix E2: full report as written by the evaluator

### Heuristic evaluation of Brightpath by evaluator E2

**Coverage note.** Every screen in the matrix was evaluated through the running app at http://localhost:8462 in tab-4. I did the flows for real:
- **Teacher:** reviewed, corrected, shared and reopened a submission; uploaded work; messaged a student; confirmed a flag; recorded support; added a note; created and assigned an assessment; replied to a help request.
- **Student:** sent work, used every hint step, asked the teacher, and checked the leave warning.
- **Parent:** marked feedback as read with a note, recorded "We practised this" and switched the language.

**Viewports.**
- **1440x900:** all screens.
- **1280x800:** all Teacher pages (Home, Review list, Review question view, Students, profile, Flagged list, Flag case, Insights, Create, question editor, Help requests) and all Student and Parent screens.
- **Only at 1440x900:** the teacher dialogs (share, reopen, upload) and the "How the demo works" dialog.
- **Overflow:** none at either width (document scrollWidth equalled innerWidth).

At the end the viewport was reset to "desktop".

#### Matrix

| Screen | H1 | H2 | H3 | H4 | H5 | H6 | H7 | H8 | H9 | H10 |
|---|---|---|---|---|---|---|---|---|---|---|
| G1 Sidebar, top bar, role switch | OK — active nav item highlighted and breadcrumb in all three roles ("Home › My results › Math: Fractions…"); live badges update ("8 waiting" → "7") | OK — each role gets its own words: teacher "Review submissions", student "My work / Get help", parent "Teacher feedback / Practise at home" | OK — breadcrumb links and back buttons in every role | V2 — E2-15, E2-16 | N/A — no data entry in the shell | OK — every section is visible in the sidebar; "Viewing as" role control is always visible at the bottom | OK — URLs keep search (?q=); deep links from cards | OK — short sidebars (4 items for student and parent); no overflow at 1280 or 1440 | N/A — no error states in the shell | V2 — E2-39 |
| G2 Notifications panel (teacher, student, parent) | V2 — E2-02, E2-48 | OK — teacher "Needs your attention"; student "Your notifications"; parent "Updates about Omar · You’re all caught up." | V2 — E2-01 | V2 — E2-47 | N/A — read-only lists | OK — each item shows who, what and date ("Fractions · Nov 13") | OK — items deep-link; student has "Mark all as read" | OK — compact; unread dots and "New" tags | N/A — no errors | N/A — self-explanatory lists |
| G3 "How the demo works" | OK — "Saved-data backup: No backup exists in this browser" shows state | OK — plain sections "Student work", "AI suggestions", "Teacher decisions", "Sharing" | OK — × close, "Got it", Escape closes | OK — same dialog pattern as other dialogs | OK — reset sits behind an expander and a "Reset demo data…" button with an explanation of what is lost | OK — explains what is simulated in one place | N/A — rarely used dialog | OK — short collapsible sections | N/A — no errors | V2 — E2-39 |
| T1 Home | OK — "Next up · Omar Hassan · Check scanned text"; Recent activity updates ("Corrected result shared Dec 1") | OK — "Continue review", "1 waiting for a reply" | OK — every card links into its section | V2 — E2-31 | N/A — no input | OK — counts on each shortcut card | OK — "Continue review" jumps to the next item | OK — clear card grid at both widths | N/A | N/A — dashboard needs no help |
| T2 Review submissions list | OK — tab counts (To review 7, Ready to share 0, Shared 39) and sidebar badge update after each share | V2 — E2-20 | OK — "Clear search", tabs, breadcrumb | V2 — E2-22 | N/A — list only | V2 — E2-17 | OK — search kept in URL; "Also matching: 3 in Shared" jump; "Show" filter | V1 — E2-21 | OK — "No matches for “qqq” here." + "Clear search" | OK — empty Ready tab: "A result moves here once every answer is checked and every gap and flag is decided." |
| T3 Review — question view | OK — "5 things to do before sharing" counter; toasts such as "Mark saved: 1 / 4 for Question 3." | V1 — E2-07 | OK — "Use AI mark (0)" undo; Previous/Next; Save draft | V2 — E2-04 | V3 — E2-03; V2 — E2-05 | OK — original work shown beside extracted text; uncertain word highlighted "Unsure about h0urs" | OK — J/K/S shortcuts with "?" list | V2 — E2-06 (also E2-40, E2-41) | V2 — E2-08 | OK — "Keyboard shortcuts" dialog; "Why the AI suggests 2" with credited and missing criteria |
| T4 Review — Summary | V1 — E2-12 | OK — "What this means: confirm a gap to share it with Farida as a topic to practise; dismiss it if the low mark was a one-off." | OK — Dismiss, Save draft; Items to do link back to questions | V1 — E2-11 | V2 — E2-09 | OK — "Items to do (3)" lists each remaining step with a link | OK — "Suggest wording" for the personal message | OK — numbered sections 1–5 | OK — precise items: "Question 2: check the scanned text against the original and verify it." | OK — inline explanation in each section |
| T5 Share confirmation and after | OK — toast "Results shared with Farida Mansour. Farida has been notified."; Recent activity shows "Result shared Dec 1" | OK — "Topics to practise", "Personal message" | OK — Cancel; "You can reopen and correct this result later." | V2 — E2-10 | OK — confirmation lists score, marks, topics and message before sharing | OK — summary shows which parts are shared | N/A — one-time confirmation | OK — short list dialog | N/A — no error state | N/A — dialog is self-explanatory |
| T6 Reopen / correct shared result | V2 — E2-13 | OK — "Hidden from Farida until you share it again." | OK — "Cancel correction" puts back the shared version | V2 — E2-14 | OK — reopen asks for confirmation and an optional reason | OK — corrected-share dialog shows "previously shared: 9 / 12" | N/A — rare task | OK — banner and read-only state are clear ("Shared · read-only") | N/A — no errors met | OK — dialog explains the consequences ("“Cancel correction” puts back exactly what they saw") |
| T7 Upload student work dialog | V2 — E2-19 | OK — "Choose scans or photos", "Language of the answers" | V1 — E2-42 | OK — same dialog and button layout as other dialogs | V3 — E2-18 | OK — formats and limits stated: "PDF, JPG or PNG · up to 20 MB each · up to 10 pages" | OK — "Use a sample (demo)" shortcut | OK — compact form | OK — "Choose the scanned pages first, or use a sample (demo)." | OK — demo note explains what happens to the file |
| T8 Students list | OK — status chip on each row ("Check scanned text", "Up to date") | OK — "Age 9 · practised at home 1×" | OK — "Clear search" | OK — Review and View latest buttons are consistent | N/A — read-only | OK — status and next action visible on each row | OK — search with ?q= in URL; direct Review button | OK — readable table at both widths | OK — "No students match “zzz”." + "Clear search" | OK — "Select a name to open the profile." |
| T9 Student profile + Send a message | OK — toast "Feedback sent to Omar Hassan." and "Not read yet" status | OK — "Send Omar a message", "Keep it short and kind." | OK — "Leave without sending?" dialog with Cancel | V1 — E2-24 | OK — empty send blocked; warning before leaving with a draft | OK — waiting work and support history on one page | OK — "Open in Flagged students", Review button | V1 — E2-25 | OK — "Write a message for Omar first." | N/A — no help needed |
| T10 Flagged students list | OK — count on every filter chip ("Open 2", "New 0") | OK — "A flag is not a diagnosis, and you decide every step." | OK — filters reversible; "All" | V2 — E2-26 | N/A — list only | OK — "Waiting for your review … Could become High priority" | OK — filter chips, Review buttons | OK — clear grouping at both widths | OK — "No students in this group. Choose another filter above." | OK — header explains what counts |
| T11 Flag case page | V2 — E2-27 | OK — "Why Omar is flagged", "Suggested actions" | V1 — E2-28 | V2 — E2-23 | OK — dismissing requires a reason; recording support requires a description | OK — "Show the answers" evidence next to each reason | OK — "Assign practice" / "Record as support" in one click from suggestions | V2 — E2-43 | OK — "Give a reason for dismissing the flag.", "Describe the support you gave." | OK — "Later shared results in this topic are compared with the ones before this date." |
| T12 Learning insights (all tabs) | OK — tab counts (Topics 17, Students 18, Confidence 2, Help asked 5) | V3 — E2-29 | OK — tabs; links to Profile and Evidence | V2 — E2-30 | N/A — read-only | OK — student names listed next to each gap | OK — "Assign practice" from recommendations | OK — tables and bars readable at both widths | N/A — no errors | OK — footnotes ("Trend compares the earlier half of those answers with the more recent half") |
| T13 Create assessment — Create tab | V1 — E2-33 | OK — "Learning objectives (topics)", "Help students can ask for" | OK — × remove in "Your assessment"; Cancel on the assign confirmation | V2 — E2-35 | V3 — E2-32; V2 — E2-34 | OK — "Your assessment" side panel shows chosen questions and marks | OK — "Select everyone not assigned"; filters by topic and level | OK — numbered steps 1–3; fits at 1280 | OK — "Add a title in step 1 to continue." | OK — step intros and inline assign summary |
| T14 Drafts and saved tab | OK — toast "Plant quiz Dec assigned to 2 students." and list updated (5) | OK — "Preview as student", "Reuse" | OK — Reuse lets the teacher start again from a saved item | V2 — E2-35 | N/A — no destructive actions offered | V2 — E2-36 | OK — Reuse / Assign on each row | OK — cards readable | N/A — no errors | N/A — self-explanatory |
| T15 My questions + Add a question | OK — live "6 to fix" / "7 to fix" counter | V2 — E2-37 | V3 — E2-32 | V2 — E2-35 | OK — Save disabled until checks pass; "The criteria add up to 7 marks, but the question is worth 4." | OK — checklist of what is missing | OK — Duplicate; "Test the marking" box | OK — numbered sections | OK — each problem named precisely ("Criterion 1: add at least one accepted word or phrase.") | OK — inline instructions on the criteria format |
| T16 Help requests | OK — toast "Reply sent to Hamza Fouad. They have been notified."; counts 2→1, bell 6→5 | V1 — E2-38 | OK — reply editable before sending | OK — same card pattern as other lists | OK — Send reply disabled until there is text | OK — question, "Already tried" and hints seen are shown with the request | OK — reply starters | OK — card layout at both widths | N/A — no error states | OK — "Hamza sees this on their Get help page and in their bell." |
| S1 Student Home | OK — "Your teacher shared a new result · See it"; "NEXT … Due Mon, Dec 7, 2026" | V3 — E2-44 | OK — every card and button leads to its page; breadcrumb | OK — same card pattern as the other roles | N/A — no input | OK — next due work shown with its button | OK — "Send my work" straight from Home | OK — large heading, 4 nav items, readable at both widths | N/A — no errors | OK — "Practise with hints" leads to the help steps |
| S2 My work (to send / sent) | OK — right after sending: "Sent ✓ · getting it ready for your teacher", later "Sent ✓ · waiting for your teacher"; toast "Your work was sent to your teacher." | OK — "To send (3)", "Sent (2)", "Results are ready" | OK — "Everything I sent (8)" history | OK — same row pattern for each item | OK — sent work leaves "To send", so it cannot be sent twice | OK — due date and number of questions on every row | OK — "Send my work" on each row | OK — clear two-group layout | N/A — no errors | OK — intro: "Send a photo or scan of each finished assessment. Your teacher checks it before you see your marks." |
| S3 Send-work dialog step 1 | OK — live checklist "Choose your photo or scan · How sure: 0 of 1 questions" turns to ticks | V1 — E2-57 | OK — × close; assessment and language can be changed | OK — stepper "1 Your work — 2 Check and send" | OK — Next stays disabled until a file is chosen and every question is rated | OK — question text shown next to each confidence choice | OK — "Use a sample exam (demo)" shortcut | OK — 17px text and emoji ratings at both widths | OK — "To go on, choose your photo or scan, and choose how sure you felt for every question." (no wrong-file error could be triggered: choosing nothing keeps Next disabled) | OK — demo note explains the file is not read |
| S4 Send-work step 2 + success | OK — toast "Your work was sent to your teacher." and the new Sent row | OK — "What happens next: Ms. Raghda checks your work, then shares your marks with you." | OK — "Change" links on each line, "Go back and change", Cancel | OK — same stepper as step 1 | OK — warns "After you send it, you can’t change it or send it again." | OK — summary of all choices before sending | N/A — one-time step | OK — tidy summary table | N/A — no errors | OK — next steps explained |
| S5 My results list | OK — "Only results your teacher has checked and shared." | OK — "How you’re doing" | OK — breadcrumb, each row opens the result | OK — share dates in "Nov 10" format, matching Home | N/A — read-only | OK — subject and date under every bar and row | OK — rows open directly | OK — simple bar chart with value labels | N/A — no errors | N/A — self-explanatory |
| S6 One result page | OK — "Checked by your teacher"; "Demo example" note | V2 — E2-46 (also E2-44) | OK — "Back to my results" and breadcrumb | V2 — E2-45 (also E2-22, E2-58) | N/A — read-only | OK — "Your answer" shown with the comment for each question | OK — "Practise fractions" button | OK — friendly sections ("Something to work on", "Watch out for") | N/A — no errors | OK — child-level tip: "if the bottom numbers are different, draw both fractions first" |
| S7 Get help | V1 — E2-49 | V1 — E2-50 | OK — Cancel; "Ask another question" | OK — same 4-step pattern for every question | OK — hints unlock in order ("Try the step above first."); never gives the answer | OK — question text repeated at the top; history under "Help on other questions (5)" | OK — "Ask my teacher" is reachable at any time | OK — clear stepper with "You are here" | N/A — no error messages | OK — "Start with a small hint. Each step helps a bit more, but never gives you the answer." |
| S8 Leaving with unsent typed text | OK — dialog "Leave without sending?" appeared when clicking My work | OK — "If you leave now, your writing will be lost." | OK — "Cancel" keeps the text; the question was then sent | OK — same dialog as the teacher’s message box | OK — prevents silent loss in Get help | OK — states what is lost | N/A — one-off dialog | OK — short dialog | OK — explains the consequence and how to stay | N/A — no help needed |
| P1 Parent Home | V2 — E2-48 | OK — "Omar’s learning", "Topics to practise", "Doing well / Working on" | OK — every card links; "Read all feedback" | V2 — E2-51 | N/A — no input | OK — latest result, teacher message and topics on one card | OK — "Practise at home →", "Progress by subject →" | OK — readable at both widths | N/A — no errors | OK — "Only results Ms. Raghda has checked and shared appear here." |
| P2 Parent Results | OK — "Latest 83% · was 88% on Sep 23" | OK — "Practising / Doing well" with explanations ("Ms. Raghda chose this topic to practise.") | OK — breadcrumb; Feedback link on each result | OK — one consistent block per subject | N/A — read-only | OK — topics listed under each subject chart | OK — Feedback link per result | OK — one simple line chart per subject | N/A — no errors | OK — subtitle "Teacher-checked progress for Omar, one subject at a time." |
| P3 Teacher feedback (read + note) | OK — "You marked this as read on 12/2/2026. Your note: …"; toast "Marked as read. Your note was sent to Ms. Raghda." | V2 — E2-46 | V1 — E2-56 | V1 — E2-53 (also E2-22, E2-45) | OK — note is optional and has Cancel | V2 — E2-52 | OK — mark as read and add a note in one step | OK — latest result expanded, older ones collapsed | N/A — no errors | OK — "Optional. Ms. Raghda can see that you read it." |
| P4 Practise at home | OK — "Practised 1× · last on Dec 2"; toast "Nice! Practice noted." | OK — materials and steps in plain words ("Two paper circles of the same size, scissors"; "about 10 minutes") | V2 — E2-54 (no undo) | V1 — E2-55 | V2 — E2-54 | OK — "Came up in 2 checked assessments" and teacher follow-up badge on each topic | OK — activity language switch (English / Deutsch) | OK — collapsible activities, readable at both widths | N/A — no errors | OK — numbered steps for each activity |

#### Violations

### Teacher screens and global shell (E2-01 to E2-43)

**E2-01 — Notifications panel does not close on Escape or outside click (sev 2)**
- **Screen / heuristic:** G2 Notifications panel (teacher), H3.
- **Element:** the "Needs your attention" panel opened from the bell.
- **What happens:** Escape does not close it, and neither does clicking outside it (on the page heading or the empty sidebar). It closes only when you click the bell again or go to another page. (The student panel did close after "Mark all as read".)
- **Why it violates:** users expect a popover to have a standard way out (Escape or clicking elsewhere). Here it stays over the page.
- **Viewport:** 1440x900.

**E2-02 — Teacher bell badge does not reflect what is waiting (sev 2)**
- **Screen / heuristic:** G2 (teacher), H1.
- **Element:** bell badge "Notifications, 6 new".
- **What happens:** the badge showed 6 while 8 submissions and 2 help requests were waiting. It stayed at 6 after I opened a notification and after sharing Farida's result, because the list refilled with the next item (Lina Adel). It dropped to 5 only after I answered a help request. Nothing is ever marked read, and there is no "see all".
- **Why it violates:** "6 new" is neither the real number of waiting items nor a count of unseen items.
- **Viewport:** 1440x900.

**E2-03 — Verifying the scanned text also approves the AI mark and feedback (sev 3)**
- **Screen / heuristic:** T3 Review question view (Farida, Question 1), H5.
- **Element:** "Text is correct · verify".
- **What happens:** after I verified only the scanned text, the mark changed from "AI draft · not approved yet" to "Approved by you", and "Feedback for Farida" also showed "Approved by you". I never touched the mark or the feedback.
- **Why it violates:** one click labelled as a text check also approves the AI mark and the AI feedback. A teacher can share AI marks believing she only checked the OCR text.
- **Viewport:** 1440x900.

**E2-04 — "Save correction & verify" does not verify (sev 2)**
- **Screen / heuristic:** T3, H4.
- **Element:** "Save correction & verify" (shown after editing the extracted text).
- **What happens:** the toast says "Text saved. The AI suggestion was updated…", but the answer stays "Not verified yet" and the counter stays at "0/3 answers verified". A second click on "Text is correct · verify" is needed.
- **Why it violates:** the label promises "verify", but the action does not verify.
- **Viewport:** 1440x900.

**E2-05 — OCR corrections can add content and raise the mark without warning (sev 2)**
- **Screen / heuristic:** T3, H5.
- **Element:** "Extracted text" box.
- **What happens:** the original work reads "A hundred.". I typed "A hundred. 1 meter and 100 cm are the same length." The AI suggestion rose from 2/4 to 4/4 with no warning that the text now goes beyond the scan, and "Mark changes (0)" stayed at 0.
- **Why it violates:** a text correction can silently add content and inflate a mark.
- **Viewport:** 1440x900.

**E2-06 — Sticky bar and toasts cover key buttons (sev 2)**
- **Screen / heuristic:** T3 (also T16), H8.
- **Element:** sticky bottom bar and toasts.
- **What happens:**
  - On Question 3 at 1440x900, "Text is correct · verify" is hidden behind the sticky "Previous / Question 3 of 3 / Verify and go to Summary" bar.
  - Toasts (for example "Mark saved: 1 / 4 for Question 3.", "Reply sent to Hamza Fouad…") sit on top of "Verify and go to next" and "Send reply" for several seconds.
  - At 1280x800 the bar covers the "Unsure about Leave5" line.
- **Why it violates:** overlays cover the controls the teacher needs next.
- **Viewports:** 1440x900 and 1280x800.

**E2-07 — Unclear wording in the mark panel (sev 1)**
- **Screen / heuristic:** T3, H2.
- **Elements:** "Farida felt [Not sure] [Partly right] context only"; button "Verified · verify again".
- **What happens:** it is unclear whether "Partly right" is the student's feeling or the mark verdict, and what "context only" means. "Verified · verify again" mixes a status and an action.
- **Why it violates:** internal wording rather than teacher language.
- **Viewport:** 1440x900.

**E2-08 — Wrong explanation after a typo fix (sev 2)**
- **Screen / heuristic:** T3 / T4, H9.
- **Element:** Question 3 warning.
- **What happens:** I set the mark to 1, then fixed only the typo "h0urs" → "hours". The app then said "Choose a mark: The text changed after you approved the mark…", and the Summary said "the answer text changed after you approved 1/4".
- **Why it violates:** I never approved the mark (I changed it), and a typo fix does not change the meaning. The message gives the wrong cause and adds a step.
- **Viewport:** 1440x900.

**E2-09 — Unsaved personal message is silently dropped at sharing (sev 2)**
- **Screen / heuristic:** T4 Summary → T5, H5.
- **Element:** "Personal message for Farida" with a separate "Save message" button.
- **What happens:** I clicked "Suggest wording" (which filled the box), then "Review and share" without saving. The share dialog showed "Personal message: none", with no warning.
- **Why it violates:** visible text the teacher expects to send is ignored at the moment of sharing.
- **Viewport:** 1440x900.

**E2-10 — Share dialog contradicts itself about AI content (sev 2)**
- **Screen / heuristic:** T5 Share confirmation, H4.
- **Element:** dialog text.
- **What happens:**
  - The dialog lists "Feedback: 3 comments, all as suggested by the AI" and then states "AI suggestions are never shown to them."
  - The bottom bar promised "You’ll see exactly what Farida will see", but the dialog is a text summary.
- **Why it violates:** the statements contradict each other.
- **Viewport:** 1440x900.

**E2-11 — One action, three names (sev 1)**
- **Screen / heuristic:** T4, H4.
- **Elements:** "Approve & share" (header), "Review and share" (bottom), "Share corrected result" (after reopening).
- **What happens:** all three open the same confirmation.
- **Why it violates:** different labels for the same action.
- **Viewport:** 1440x900.

**E2-12 — Learning-gap decision is hard to see (sev 1)**
- **Screen / heuristic:** T4, H1.
- **Element:** Learning gaps "Confirm gap" / "Dismiss".
- **What happens:** after "Confirm gap" both buttons stay. The only signs of the decision are a slightly darker outline, a "Decided" chip and a toast.
- **Why it violates:** the chosen option is not clearly shown.
- **Viewport:** 1440x900.

**E2-13 — Changing a mark silently resets an earlier gap decision (sev 2)**
- **Screen / heuristic:** T6 Reopened result, H1.
- **Element:** "Learning gaps 0/1 decided" and a disabled "Share corrected result".
- **What happens:** I changed the Question 3 mark from 1 to 2. My earlier "Confirm gap" for "Time conversion" was reset without notice, and sharing became disabled.
- **Why it violates:** an earlier decision is undone with no explanation.
- **Viewport:** 1440x900.

**E2-14 — Ambiguous "Cancel" in the cancel-correction dialog (sev 2)**
- **Screen / heuristic:** T6, H4.
- **Element:** dialog "Cancel this correction?" with buttons "Cancel" and "Put back the shared version".
- **What happens:** "Cancel" here means "keep correcting".
- **Why it violates:** an ambiguous "Cancel" inside a cancel dialog.
- **Viewport:** 1440x900.

**E2-15 — Sharing lands on different pages (sev 1)**
- **Screen / heuristic:** G1 / T5 / T6, H4.
- **Element:** the page shown after sharing.
- **What happens:** after "Share results" the app went to Home. After "Share corrected result" it went to Review submissions, with the old search "Farida" still applied ("No matches for “Farida” here.").
- **Why it violates:** the same action ends in different places.
- **Viewport:** 1440x900.

**E2-16 — New pages open at the previous page's scroll position (sev 2)**
- **Screen / heuristic:** G1 navigation (all roles), H4.
- **Element:** page scroll position.
- **What happens:**
  - Teacher: Home after sharing opened scrolled past "Next up"; Learning insights opened at the bottom with its tabs off-screen.
  - Parent: Home opened scrolled past "Latest result", and Practise at home opened at the "Plant vocabulary" card.
- **Why it violates:** a new page normally starts at the top, so users miss headings and tabs.
- **Viewports:** 1440x900 and 1280x800.

**E2-17 — Submission rows cannot be told apart (sev 2)**
- **Screen / heuristic:** T2 Review submissions, H6.
- **Element:** list rows.
- **What happens:** rows have no upload or share date. After an upload there were two identical rows "Omar Hassan · Science · Plants & Life Cycles" (Draft 75% and Draft 56%). The Shared tab shows no dates either.
- **Why it violates:** the teacher has to remember or open items to tell them apart.
- **Viewports:** 1440x900 and 1280x800.

**E2-18 — Duplicate and wrong-student uploads are not prevented (sev 3)**
- **Screen / heuristic:** T7 Upload student work, H5.
- **Elements:** "Student" select (pre-filled "Omar Hassan") and "Assessment" select.
- **What happens:** Omar already had "Science: Plants & Life Cycles" waiting. A second upload of the same assessment was accepted with no warning, and a duplicate entry appeared. The Student field defaults to the first name instead of requiring a choice.
- **Why it violates:** wrong-student and duplicate uploads are easy and unchecked.
- **Viewport:** 1440x900.

**E2-19 — Some students missing from the upload list with no reason given (sev 2)**
- **Screen / heuristic:** T7, H1.
- **Element:** "Student" dropdown.
- **What happens:** it lists 16 names. Farida Mansour and Hamza Fouad are missing, with no explanation.
- **Why it violates:** the system does not say why some students cannot receive uploads.
- **Viewport:** 1440x900.

**E2-20 — "Draft 17%" is ambiguous (sev 2)**
- **Screen / heuristic:** T2, H2.
- **Element:** "Draft 17%", "Draft 75%" on each row.
- **What happens:** it is unclear whether this is review progress or a provisional score. The only explanation, "Includes marks that still follow the AI suggestion", is in non-visible text.
- **Why it violates:** a key list value is unclear.
- **Viewports:** 1440x900 and 1280x800.

**E2-21 — Search placeholder cut off (sev 1)**
- **Screen / heuristic:** T2, H8.
- **Element:** search field.
- **What happens:** the placeholder reads "Search by student or assessme" at both widths.
- **Why it violates:** cosmetic layout flaw.
- **Viewports:** 1440x900 and 1280x800.

**E2-22 — Two date formats in use (sev 2)**
- **Screens / heuristic:** T3 / T6 headers, S6, P3 versus T1, T2, G2, S5, P1; H4.
- **Element:** dates.
- **What happens:** "Uploaded 11/12/2026", "Shared 12/1/2026", the student result header "Shared 11/10/2026" and the parent note "You marked this as read on 12/2/2026" use US numeric dates. Home, notifications, lists and the parent Home use "Nov 12", "Dec 2".
- **Why it violates:** the formats are inconsistent, and "12/1/2026" is ambiguous (1 Dec or 12 Jan) for many teachers and parents.
- **Viewports:** 1440x900 and 1280x800.

**E2-23 — The same results show different dates on two pages (sev 2)**
- **Screens / heuristic:** T11 Flag case versus T9 Student profile, H4.
- **Element:** result dates for Omar.
- **What happens:** the profile lists Sep 23, Oct 19, Oct 29, Nov 6, Nov 10. "Results over time" on the flag page lists the same five as Sep 21, Oct 16, Oct 27, Nov 4, Nov 8. Neither page says which date is shown.
- **Why it violates:** the same results with different, unlabelled dates.
- **Viewport:** 1440x900.

**E2-24 — Teacher sees her own message labelled from the student's view (sev 1)**
- **Screen / heuristic:** T9 (also T11), H4.
- **Element:** sent message row.
- **What happens:** the teacher's own message is labelled "Message from your teacher · Dec 1".
- **Why it violates:** it shows the student's point of view to the teacher.
- **Viewport:** 1440x900.

**E2-25 — Unordered and repeated statistics in the Support box (sev 1)**
- **Screen / heuristic:** T9, H8.
- **Element:** Support box.
- **What happens:** "Weakest topics" reads "Comparing fractions 33%, Plant vocabulary 75%, Adding fractions 25%" (not in order). The same "33% across 3 answers…" sentence appears in several places.
- **Why it violates:** dense, repeated statistics in no clear order.
- **Viewports:** 1440x900 and 1280x800.

**E2-26 — Two overlapping classifications on Flagged students (sev 2)**
- **Screen / heuristic:** T10 Flagged students, H4.
- **Elements:** summary cards "High priority / Needs attention / Monitoring / Improving" and chips "Open / New / Reviewed / Support given / Improving / Resolved / Dismissed / All".
- **What happens:** "Improving" appears in both systems. The cards look like Home's clickable cards but do nothing when clicked.
- **Why it violates:** two overlapping systems, and the cards look clickable but are not.
- **Viewports:** 1440x900 and 1280x800.

**E2-27 — Confirming a flag shows no new state (sev 2)**
- **Screen / heuristic:** T11 Flag case (Omar), H1.
- **Element:** "Confirm flag".
- **What happens:** it is offered as the main button although the case already shows "Support given". After clicking, the button disappears but the chips stay "High priority · Support given". The confirmation is visible only in the toast and under "Decision history (1)". There is no undo.
- **Why it violates:** the new state is not shown.
- **Viewport:** 1440x900.

**E2-28 — Saved notes cannot be edited or deleted (sev 1)**
- **Screen / heuristic:** T11, H3.
- **Element:** saved note "Talked with parent. Dec 1".
- **What happens:** there is no edit or delete control.
- **Why it violates:** a mistaken note cannot be corrected.
- **Viewport:** 1440x900.

**E2-29 — Very low averages labelled "No concern" (sev 3)**
- **Screen / heuristic:** T12 Insights → Students tab, H2.
- **Element:** status for each student.
- **What happens:** Hamza Fouad (17% average) and Youssef Ali (25%) are labelled "No concern", while Flagged students says they "Could become High priority".
- **Why it violates:** "No concern" next to 17% may make the teacher overlook struggling children.
- **Viewport:** 1440x900.

**E2-30 — "Common learning gaps" does not follow its own rule (sev 2)**
- **Screen / heuristic:** T12 Overview, H4.
- **Element:** "Common learning gaps — Topics where most students are below 60% or flagged, most common first."
- **What happens:** the list includes "Fraction models" (83%, 4 students) and leaves out "Adding fractions" (44%, Falling), the weakest topic on the Topics tab. Also, "7 (Omar, Youssef, …)" out of 18 is not "most".
- **Why it violates:** the overview contradicts its own rule and the Topics tab.
- **Viewport:** 1440x900.

**E2-31 — Home count has no matching count on Insights (sev 2)**
- **Screens / heuristic:** T1 Home versus T12, H4.
- **Element:** Home card "Learning insights — 23 decisions pending" (21 at one point).
- **What happens:** the Insights page shows no such count, only "5 flags on individual results still need your decision".
- **Why it violates:** a number on Home has no counterpart at its destination.
- **Viewport:** 1440x900.

**E2-32 — Unsaved assessments and questions are lost without warning (sev 3)**
- **Screens / heuristic:** T13 Create tab and T15 Add a question, H5 (also H3).
- **Element:** unsaved work.
- **What happens:**
  - Create: I typed the title "Test draft" and added a question, then clicked "Students"; when I came back the form was empty.
  - Add a question: typed question text was discarded with no prompt when clicking a sidebar item or "Cancel".
  - In contrast, the message box and the student's Get help form warn "Leave without sending?".
- **Why it violates:** work is lost silently, and protection is inconsistent across forms.
- **Viewport:** 1440x900.

**E2-33 — Difficulty balance gives false reassurance (sev 1)**
- **Screen / heuristic:** T13, H1.
- **Element:** "Difficulty balance".
- **What happens:** with target "Balanced" and 1 easy, 0 medium and 0 difficult questions, it says "The chosen questions match the target mix."
- **Why it violates:** misleading feedback.
- **Viewport:** 1440x900.

**E2-34 — Past due date accepted without warning (sev 2)**
- **Screen / heuristic:** T13 Review and assign, H5.
- **Element:** "Due date (optional)".
- **What happens:** 01/01/2020 was accepted, and the confirmation read "due 1/1/2020" with no warning. (I set the value through the field's form input, because typed digits did not register.)
- **Why it violates:** an obviously wrong due date is not caught.
- **Viewport:** 1440x900.

**E2-35 — Mixed terms for assessments, templates and units (sev 2)**
- **Screens / heuristic:** T13 / T14 / T15 (and T1), H4.
- **Elements:** terms.
- **What happens:**
  - Home says "5 saved templates", the tab is "Drafts and saved", and My questions says "in 1 template".
  - The Add-a-question field labelled "Assessment" lists units, while the Create tab calls the same list "Unit".
- **Why it violates:** the teacher cannot tell whether these words mean the same thing.
- **Viewports:** 1440x900 and 1280x800.

**E2-36 — Drafts and saved list hides status and dates (sev 2)**
- **Screen / heuristic:** T14, H6.
- **Element:** list cards.
- **What happens:** cards show no draft or assigned status (apart from "assigned to 2 students" in the meta line), and no due or creation date. One card reads "1 questions".
- **Why it violates:** the teacher has to remember which items are drafts and when they are due.
- **Viewport:** 1440x900.

**E2-37 — Marking-criteria syntax is programmer-style (sev 2)**
- **Screen / heuristic:** T15 Add a question, H2.
- **Element:** "Marking criteria".
- **What happens:** the instructions say to put alternatives "on one line with “ / ” (spaces around the slash)". The placeholders come from another subject ("Names the tool", "thermometer / temperature / degrees") on a plants question.
- **Why it violates:** programmer-style syntax, and examples that do not match the context.
- **Viewports:** 1440x900 and 1280x800.

**E2-38 — Help requests shown only in German; parent notes mixed in (sev 1)**
- **Screen / heuristic:** T16 Help requests, H2.
- **Element:** request cards.
- **What happens:** student questions appear only in German ("Wohin geht das Wasser aus der Pfütze?") with no translation in an English interface. "Notes from parents" sit inside "Help requests".
- **Why it violates:** the teacher may not read German, and parent notes are not help requests.
- **Viewport:** 1440x900.

**E2-39 — No task-focused help (sev 2)**
- **Screens / heuristic:** G3 / G1, H10.
- **Element:** "How the demo works", the only help entry.
- **What happens:** it explains the simulation, but there is no task help (for example how to review and share, or what "Draft 75%", "Flag to decide" and "context only" mean). The only other help is the review's keyboard-shortcut list.
- **Why it violates:** help is not focused on the user's tasks.
- **Viewport:** 1440x900.

**E2-40 — Repeated labels in the mark panel (sev 1)**
- **Screen / heuristic:** T3, H8.
- **Element:** Mark and feedback panel.
- **What happens:** "AI draft · not approved yet" appears twice, and "Shared mark" appears three times on the read-only view. Many chips compete for attention.
- **Why it violates:** redundant labels add visual noise.
- **Viewport:** 1440x900.

**E2-41 — Left column jumps while working (sev 1)**
- **Screen / heuristic:** T3, H8.
- **Element:** "Before you can share" cards in the left column.
- **What happens:** warning cards appear and disappear, which shifts the question list. One of my clicks on "Question 2" landed in the wrong place.
- **Why it violates:** an unstable layout causes misclicks.
- **Viewport:** 1440x900.

**E2-42 — Chosen file cannot be removed (sev 1)**
- **Screen / heuristic:** T7, H3.
- **Element:** chosen file area "Sample English scan (demo) · 1 file · 1 KB".
- **What happens:** there is no control to remove or replace the file except cancelling the whole dialog.
- **Why it violates:** no simple undo for a wrong file choice.
- **Viewport:** 1440x900.

**E2-43 — Suggested actions column too narrow at 1280 (sev 2)**
- **Screen / heuristic:** T11 Flag case, H8.
- **Element:** "Suggested actions" column.
- **What happens:** at 1280x800 the column is squeezed beside the "Assign practice" and "Record as support" buttons. Text wraps every 1–3 words ("Targeted / practice in / comparing / fractions", "Because: / 33% across / 3 answers in / 2 / assessments; / gap…").
- **Why it violates:** the text becomes a tall, hard-to-read column.
- **Viewport:** 1280x800 (fine at 1440x900).

### Student and parent screens (E2-44 to E2-58)

**E2-44 — Clinical labels shown to a 9-year-old (sev 3)**
- **Screens / heuristic:** S1 Student Home (also S6, G2 student), H2.
- **Elements:** "How you’re doing" box and notifications.
- **What happens:**
  - The child sees "A mistake to watch: Incorrect comparison of fractions" and "Extra help: Requires additional support in fractions".
  - The result page repeats "Requires additional support in fractions."
  - A notification is categorised "Additional Support".
  - Meanwhile the teacher is told "Flags, notes and analysis stay with you."
- **Why it violates:** this is clinical, labelling language from teacher reports, not words for a 9-year-old. It may discourage or stigmatise the child.
- **Viewports:** 1440x900 and 1280x800.

**E2-45 — Mixed maths vocabulary in what children and parents read (sev 2)**
- **Screens / heuristic:** S6 One result (also P1, P3, G2 student), H4.
- **Elements:** maths terms and spelling.
- **What happens:**
  - The teacher message reads "Practice comparing fractions with different denominators".
  - A notification says "Think about whether the fractions have the same denominator".
  - The app's own tips say "if the bottom numbers are different…" and "Add the top numbers only".
  - "Practise" and "Practice" are both used.
- **Why it violates:** the same idea uses different words, and "denominator" is unexplained to a Grade 4 child and parent.
- **Viewports:** 1440x900 and 1280x800.

**E2-46 — Feedback that reads like the wrong advice (sev 2)**
- **Screens / heuristic:** P3 Teacher feedback (and S6 question list), H2.
- **Element:** feedback for "Which fraction is larger: 2/3 or 2/5?".
- **What happens:** the feedback reads "Check this part of your answer again: the fraction with the bigger bottom number is chosen."
- **Why it violates:** a parent or child can read this as advice to choose the bigger bottom number, which is the opposite of the intended correction. It is internal misconception wording, not plain language.
- **Viewports:** 1280x800 and 1440x900.

**E2-47 — Notification panels behave differently per role (sev 2)**
- **Screen / heuristic:** G2 across roles, H4.
- **Element:** notification panels.
- **What happens:**
  - The student panel has "Mark all as read" and a per-item "Mark … as read"; the teacher panel has neither.
  - The student panel adds category labels ("Grade", "Learning Recommendation", "Teacher Feedback") and "Demo example" tags.
  - A student notification says the teacher "has published your assessment results", while everywhere else results are "shared".
  - "Mark all as read" also removed the "Your teacher shared a new result · See it" banner from the student Home.
- **Why it violates:** the same component behaves and is worded differently by role, and it has a side effect on another page.
- **Viewport:** 1280x800.

**E2-48 — Parent bell says "all caught up" while feedback is unread (sev 2)**
- **Screens / heuristic:** G2 parent / P1 Parent Home, H1.
- **Element:** parent bell.
- **What happens:** the parent bell said "Updates about Omar · You’re all caught up." with no badge, while Parent Home showed the latest teacher feedback as "Not marked as read yet". This was observed after I had used "Mark all as read" in the student role.
- **Why it violates:** the parent gets no signal that new feedback is waiting. The student's action appears to have cleared the parent's updates.
- **Viewport:** 1280x800.

**E2-49 — Disabled "Send to my teacher" with no explanation (sev 1)**
- **Screen / heuristic:** S7 Get help → Ask my teacher, H1.
- **Element:** disabled "Send to my teacher".
- **What happens:** with both boxes empty the button is greyed out, with no text saying which field is needed. "What I already tried" is marked "(optional)", and "What feels confusing?" is not marked as required. The send-work dialog does explain what is missing.
- **Why it violates:** a child cannot see why the button does not work.
- **Viewport:** 1280x800.

**E2-50 — Help history wording and placeholders do not fit (sev 1)**
- **Screen / heuristic:** S7, H2.
- **Element:** "Help on other questions (5)" history and the ask-teacher form.
- **What happens:**
  - Hint entries carry a "Ready" chip that is never explained, and they have no dates.
  - German and English entries are mixed.
  - The placeholder "I drew two pizzas…" appears on a plant question.
- **Why it violates:** unclear status words and out-of-context examples for a child.
- **Viewports:** 1280x800 and 1440x900.

**E2-51 — Parent Home disagrees with itself about what Omar is working on (sev 2)**
- **Screen / heuristic:** P1 Parent Home, H4.
- **Element:** "At a glance → Working on".
- **What happens:** it lists Plant vocabulary, Weather observations and Adding fractions. The same page's "Topics to practise" and the Results page list Comparing fractions as the first practice topic, but Comparing fractions is missing from "Working on".
- **Why it violates:** two parts of the same page disagree.
- **Viewports:** 1280x800 and 1440x900.

**E2-52 — Parent sees comments without the child's answers (sev 2)**
- **Screen / heuristic:** P3 Teacher feedback, H6.
- **Element:** per-question feedback.
- **What happens:** the parent sees the teacher's comment for each question ("Check this part of your answer again…", "The pieces are still fifths…") but not what Omar wrote. The student's result page does show "Your answer".
- **Why it violates:** the parent must ask the child or guess what the comment refers to.
- **Viewports:** 1280x800 and 1440x900.

**E2-53 — Mixed labels and score formats on parent feedback (sev 1)**
- **Screen / heuristic:** P3, H4.
- **Elements:** read controls and scores.
- **What happens:**
  - The same action is called "We’ve read this" and, after opening the note box, "Mark as read".
  - The hint "Optional. Ms. Raghda can see that you read it." sits next to "Add a short note", so it is unclear which control it describes.
  - The score is shown as "18 / 25" here but "72%" on Parent Home.
- **Why it violates:** inconsistent labels and number formats.
- **Viewport:** 1280x800.

**E2-54 — "We practised this" double-counts with no undo (sev 2)**
- **Screen / heuristic:** P4 Practise at home, H5 (also H3).
- **Element:** "We practised this".
- **What happens:** two clicks on the same activity changed the status to "Practised 2× · last on Dec 2", with no undo. The teacher sees these counts on the profile ("practised at home 1×").
- **Why it violates:** a double click records false practice data, and there is no way to correct it.
- **Viewport:** 1280x800.

**E2-55 — Language switch translates only part of the page (sev 1)**
- **Screen / heuristic:** P4, H4.
- **Element:** "Activity language: Deutsch".
- **What happens:** only the activity text changes ("Welches Stück ist größer?"). Topic names, badges ("Ms. Raghda is following up in class") and buttons ("We practised this") stay in English.
- **Why it violates:** the page is left half-translated.
- **Viewport:** 1280x800.

**E2-56 — Read status and parent note cannot be undone or edited (sev 1)**
- **Screen / heuristic:** P3, H3.
- **Element:** "Mark as read" with a note.
- **What happens:** the note is sent to the teacher at once ("Your note was sent to Ms. Raghda."). There is no undo, and no way to edit or delete the note or the read status.
- **Why it violates:** a mistaken note or read mark cannot be taken back.
- **Viewport:** 1280x800.

**E2-57 — Technical text in the child's send-work dialog (sev 1)**
- **Screen / heuristic:** S3 Send-work step 1, H2.
- **Element:** upload area.
- **What happens:** a 9-year-old reads "PDF, JPG or PNG · up to 20 MB each · several pages are fine".
- **Why it violates:** file formats and sizes are adult technical language.
- **Viewports:** 1280x800 and 1440x900.

**E2-58 — Encouragement contradicts the child's own ratings (sev 1)**
- **Screen / heuristic:** S6 One result, H4.
- **Element:** confidence summary.
- **What happens:** the summary says "You weren’t sure, but you got 4 questions fully right", while the first of those questions shows "You felt: a bit sure".
- **Why it violates:** the summary does not match the per-question data.
- **Viewports:** 1280x800 and 1440x900.

#### Counts

Per heuristic (58 violations; each is counted once, under its main heuristic):

| Heuristic | Count | IDs |
|---|---|---|
| H1 Visibility of system status | 8 | E2-02, 12, 13, 19, 27, 33, 48, 49 |
| H2 Match with real world | 9 | E2-07, 20, 29, 37, 38, 44, 46, 50, 57 |
| H3 User control and freedom | 4 | E2-01, 28, 42, 56 |
| H4 Consistency and standards | 19 | E2-04, 10, 11, 14, 15, 16, 22, 23, 24, 26, 30, 31, 35, 45, 47, 51, 53, 55, 58 |
| H5 Error prevention | 7 | E2-03, 05, 09, 18, 32, 34, 54 |
| H6 Recognition rather than recall | 3 | E2-17, 36, 52 |
| H7 Flexibility and efficiency | 0 | — |
| H8 Aesthetic and minimalist design | 6 | E2-06, 21, 25, 40, 41, 43 |
| H9 Error recovery | 1 | E2-08 |
| H10 Help and documentation | 1 | E2-39 |

Per severity:

| Severity | Count | IDs |
|---|---|---|
| 4 Catastrophe | 0 | — |
| 3 Major | 5 | E2-03, 18, 29, 32, 44 |
| 2 Minor | 33 | E2-01, 02, 04, 05, 06, 08, 09, 10, 13, 14, 16, 17, 19, 20, 22, 23, 26, 27, 30, 31, 34, 35, 36, 37, 39, 43, 45, 46, 47, 48, 51, 52, 54 |
| 1 Cosmetic | 20 | E2-07, 11, 12, 15, 21, 24, 25, 28, 33, 38, 40, 41, 42, 49, 50, 53, 55, 56, 57, 58 |
| 0 | 0 | — |

#### Re-check

Final build. I reset the data in the app with "How the demo works" → "Reset demo data" → "Yes, reset and reload", then repeated each original step at 1440x900 and 1280x800. Format: ID · status · severity now · evidence.

### Teacher screens and global shell (E2-01 to E2-43)

- **E2-01** · fixed · 0
  - Escape closes "Needs your attention (10)", and so does a click on the empty sidebar.
- **E2-02** · fixed · 0
  - The bell reads "Notifications, 10 waiting", matching 8 to review + 2 help requests.
  - The panel says "Showing 6 of 10. Open Review submissions or Help requests for all of them."
- **E2-03** · partly fixed · 2
  - A notice was added: "Verifying approves this text and the mark and feedback shown for this question. Change the mark or feedback first if they need it."
  - The toast now says "Text verified. Mark and feedback approved."
  - One click still approves the AI mark and the AI feedback together with the text.
- **E2-04** · fixed · 0
  - "Save correction & verify" now verifies: "Verified · verify again", "1/3 answers verified", toast "Text verified. Mark and feedback approved."
- **E2-05** · still present · 2
  - The original reads "A hundred."; after I added "1 meter and 100 cm are the same length." the AI went from 2/4 to 4/4.
  - There is no warning, and "Mark changes (0)" stays at 0.
  - Because "Save correction & verify" now also approves, the inflated 4/4 is approved in the same click.
- **E2-06** · partly fixed · 2
  - Toasts moved to bottom centre but still cover controls ("Text verified. Mark and feedback approved." sits over "Previous").
  - At 1440, Question 3's "Text is correct · verify" is still under the sticky bar ("Verify anyway and go to Summary").
  - At 1280, on Hamza Question 1 the sticky bar covers the 0–4 mark buttons.
- **E2-07** · partly fixed · 1
  - Improved: "Farida felt Not sure · current mark: Partly right — For context only; it doesn’t change the mark."
  - The button "Verified · verify again" is unchanged.
- **E2-08** · partly fixed · 2
  - The question panel now says "The answer text changed after you set this mark, even if only a typo was fixed."
  - The Summary still says "Question 3: the answer text changed after you approved 1/4" (I set the mark, I did not approve it), and a typo fix still forces a choice.
- **E2-09** · fixed · 0
  - The share dialog now warns: "You typed a personal message that isn’t saved, so it won’t be shared. Choose “Cancel”, then “Save message” to include it."
- **E2-10** · fixed · 0
  - The dialog now reads "Feedback: 3 comments, all as the AI suggested and you approved" and "They see only the marks and comments you approved, not the AI’s explanations or any AI suggestion you changed."
  - The bottom bar says "Before anything is shared, you’ll see a summary of what Farida will see."
- **E2-11** · fixed · 0
  - Labels are consistent: header and bottom both say "Review and share"; after reopening it is "Review and share corrected result".
- **E2-12** · fixed · 0
  - After the click, "Confirm gap" is filled with a tick and the section is chipped "Decided".
- **E2-13** · partly fixed · 2
  - The Summary now explains: "If you change a mark later, the gaps are worked out again and may need a new decision."
  - At the moment of the change, the toast says only "Mark saved: 2 / 4 for Question 3." while the sidebar flips to "Learning gaps 0/1 decided" and sharing is disabled.
  - **Different problem, seen once:** steps were Reopen → "Cancel correction" → "Keep correcting" → J, J. Question 2's extracted text was replaced by Question 1's text ("A hundred. 1 meter and 100 cm are the same length."), which changed it to "AI suggests 0 / 4" and "Choose a mark". Two repeat attempts did not reproduce it; "Put back the shared version" restored the result.
- **E2-14** · fixed · 0
  - The dialog buttons are now "Keep correcting" and "Put back the shared version".
- **E2-15** · fixed · 0
  - First share and corrected share both land on Review submissions, with toasts "Results shared with Farida Mansour…" and "Corrected result shared with Farida Mansour…".
- **E2-17** · fixed · 0
  - Rows show dates: "Science · Weather & Water · Sent Nov 11"; the Shared tab shows "Math · Measurement & Data · Shared Dec 2".
- **E2-18** · fixed · 0
  - The Student field starts as "Choose a student".
  - Choosing Omar shows: "Omar already has Science: Plants & Life Cycles work waiting for review (sent Nov 10). Uploading adds a second one."
- **E2-19** · fixed · 0
  - The dialog explains: "Only students with an assessment they haven’t sent yet are listed."
- **E2-20** · partly fixed · 1
  - Rows now say "Draft mark 17%". This is clearer, but what "draft" means is still not explained.
- **E2-21** · fixed · 0
  - The placeholder "Search student or assessment" fits at both widths.
- **E2-23** · fixed · 0
  - Dates are now labelled: the flag page says "Sent Sep 21", the profile says "Shared Sep 23".
- **E2-24** · fixed · 0
  - The teacher's own message reads "You sent: Feedback or comment · Dec 3".
- **E2-25** · partly fixed · 1
  - Topics are now in order: "Adding fractions 25%, Comparing fractions 33%, Plant vocabulary 75%".
  - The same "33% across 3 answers in 2 assessments…" sentences are still repeated.
- **E2-26** · partly fixed · 1
  - The summary is now a plain, non-clickable strip: "2 high priority · 0 need attention · 0 monitoring · 0 getting better".
  - It is still a second classification beside the "Open / New / Reviewed / Support given / Improving…" chips.
- **E2-27** · partly fixed · 1
  - A confirmation line now appears: "You confirmed this flag on Dec 3. It stays in your support records; only you see it."
  - The chips still read "High priority · Support given", and there is no undo.
- **E2-28** · still present · 1
  - The saved note "Talked with parent. Dec 3" still has no edit or delete control.
- **E2-29** · partly fixed · 1
  - The label "No concern" became "Not flagged", with the note "“Not flagged” means no repeated weakness in shared results. It is not a judgement of the average…".
  - Hamza (17%) still shows no hint of his pending work.
- **E2-30** · fixed · 0
  - The rule is restated as "The 5 topics with the most students below 60% in that topic or flagged for it, most students first", and the list follows it.
- **E2-31** · fixed · 0
  - Home "17 topics to look at" matches the Insights tab "Topics 17".
- **E2-32** · fixed · 0
  - Leaving Create shows "Leave without saving? You started a new assessment that is not saved yet…".
  - Leaving Add a question shows "…a new question…", with the buttons "Keep writing" and "Leave anyway".
- **E2-33** · still present · 1
  - With 1 easy question and target "Balanced": "The chosen questions match the target mix."
- **E2-34** · fixed · 0
  - Setting 2020-01-01 shows "This date is in the past. Students will see the work as overdue."
- **E2-35** · partly fixed · 1
  - Fixed wording: Home "4 draft or saved assessments" and "in 1 saved assessment".
  - Still mixed: "added to any template for their assessment" and "Questions used in a template".
  - The Add-a-question field is still labelled "Assessment" while it lists units.
- **E2-36** · partly fixed · 1
  - Cards now show an "Assigned" chip and "1 question", but still no due or created date.
- **E2-37** · partly fixed · 1
  - Placeholders are generic now ("e.g. Names the main idea"), and the instruction is reworded.
  - The " / " syntax is still required.
- **E2-38** · still present · 1
  - Student questions are still shown only in German ("Wohin geht das Wasser aus der Pfütze?"), and "Notes from parents" are still inside Help requests.
- **E2-39** · still present · 2
  - "How the demo works" still only explains the simulation; there is no task help.
- **E2-40** · still present · 1
  - "AI draft · not approved yet" appears twice; "Shared mark" appears three times on the read-only view.
- **E2-41** · still present · 1
  - Left-column cards still appear and disappear ("1 changed mark to choose").
  - The header buttons wrap onto a second row during a correction at 1280.
- **E2-42** · fixed · 0
  - The dialog now has a "Remove the chosen file" button.
- **E2-43** · fixed · 0
  - At 1280 the "Assign practice" and "Record as support" buttons sit under each suggestion, and the text wraps normally.

### Student screens

- **E2-44** · partly fixed · 2
  - Home labels are softer: "Watch out for" and "Your teacher will help with"; the result page says "Help from your teacher".
  - The child still reads "Requires additional support in fractions", and a notification is still categorised "Additional Support".
- **E2-45** · still present · 2
  - Mixed terms remain:
    - Result page: "Practice comparing fractions with different denominators" and "You explained the numerator and denominator".
    - Notification: "Think about whether the fractions have the same denominator".
    - The tip on the same page: "if the bottom numbers are different".
- **E2-46** · still present · 2
  - The question 7 feedback still reads "Check this part of your answer again: the fraction with the bigger bottom number is chosen."
- **E2-47** · still present · 2
  - The student panel still has "Mark all as read", category labels ("Grade", "Learning Recommendation") and "Your teacher has published your assessment results".
  - "Mark all as read" still removed the Home banner "Your teacher shared a new result".
  - The teacher panel has no read controls.
- **E2-49** · fixed · 0
  - The label is now "What feels confusing? (needed)", with the status line "Write what feels confusing, then you can send it."
- **E2-50** · partly fixed · 1
  - Improved:
    - The "Ready" chip became "Opened".
    - The teacher reply is dated ("Ms. Raghda replied · Nov 6").
    - The placeholder is now "I read the hint and tried…".
  - Hint entries still have no dates, and German and English entries are mixed.
- **E2-57** · fixed · 0
  - The upload area now reads "A photo or a PDF of your work · you can add more than one page".
- **E2-58** · still present · 1
  - The summary still says "You weren’t sure, but you got 4 questions fully right" next to Q1 "You felt: a bit sure".
- **E2-22** (student and parent part) · see the E2-22 entry below.

### Parent screens and items checked across roles

- **E2-16** · fixed · 0
  - New pages now open at the top: Learning insights (entered from a scrolled flag page), Parent Home (entered from a scrolled student page) and Practise at home all start at their heading.
- **E2-22** · fixed · 0
  - Dates are now consistent everywhere I looked:
    - Teacher: "Uploaded Nov 12", "Shared Dec 3", "Reopened Dec 3".
    - Student result: "Shared Nov 10".
    - Parent: "You marked this as read on Dec 4".
- **E2-48** · partly fixed · 1
  - The parent bell now says "No new results. Feedback you haven’t marked as read is on Teacher feedback."
  - There is still no badge while Home shows "Not marked as read yet". This was again after the student used "Mark all as read".
- **E2-51** · partly fixed · 1
  - The headings now state their scope: "Topics to practise from this result" and "Working on (all results)".
  - "Working on (all results)" still leaves out Comparing fractions, although Practise at home and Results list it.
- **E2-52** · still present · 2
  - Parent feedback still shows comments only, for example "Check this part of your answer again…", with no child answer.
- **E2-53** · fixed · 0
  - Buttons are now "Mark as read", "Mark as read with a note" and "Mark as read and send note", with the hint "Ms. Raghda can see that you read it. The note is optional."
  - Scores read "18 / 25 · 72%".
- **E2-54** · still present · 2
  - Two clicks on "We practised this" gave "Practised 2× · last on Dec 4" (toast "Nice! Practice noted."), with no undo.
- **E2-55** · still present · 1
  - With "Deutsch" selected, the activity text is German ("Welches Stück ist größer? · etwa 10 Minuten").
  - Topic names, "Ms. Raghda is following up in class", "We practised this" and "Practised 2×" stay in English.
- **E2-56** · still present · 1
  - After "Mark as read and send note" the page shows "You marked this as read on Dec 4. Your note: “Thanks, we will practise fractions.”" with no undo or edit.

### Re-check counts (58 IDs)

| Status | Count | IDs |
|---|---|---|
| Fixed | 26 | E2-01, 02, 04, 09, 10, 11, 12, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24, 30, 31, 32, 34, 42, 43, 49, 53, 57 |
| Partly fixed | 17 | E2-03, 06, 07, 08, 13, 20, 25, 26, 27, 29, 35, 36, 37, 44, 48, 50, 51 |
| Still present | 15 | E2-05, 28, 33, 38, 39, 40, 41, 45, 46, 47, 52, 54, 55, 56, 58 |

- **Severity now, across the 32 items not fixed:** 0 × sev 3, 12 × sev 2, 20 × sev 1.
- **Different problem inside a re-checked cell (E2-13), seen once and not reproduced:** Question 2's scanned text was overwritten with Question 1's text during a reopened correction.


---

## Appendix E3: full report as written by the evaluator

### E3: Heuristic evaluation of Brightpath

**Coverage:** All rows were evaluated in browser tab-5 (localhost:8463).

- **Roles:** Teacher, Student (Omar) and Parent (Nadia).
- **1440x900:** Every screen.
- **1280x800:** Spot checks on Review list, Review question view, Create assessment, Learning insights, Practise at home, Parent Home, Student Home and the Send-work dialog. None of these pages scrolls sideways at 1280 (scrollWidth = innerWidth = 1280). Font size of the small labels in the review panel is 15px.
- **Data changed during the evaluation:**
  - As teacher: shared and corrected Farida's result, uploaded work for Omar, assigned "E3 plant quiz", recorded support and a note for Tarek, replied to Hamza.
  - As student: sent work and asked for help.
  - As parent: marked feedback read with a note, logged practice.

#### Matrix

| Screen | H1 | H2 | H3 | H4 | H5 | H6 | H7 | H8 | H9 | H10 |
|---|---|---|---|---|---|---|---|---|---|---|
| G1 Sidebar, top bar, role switch (all roles) | V2 — E3-35 | OK — role-appropriate nav labels: teacher "Review submissions…", student "My work / My results / Get help", parent "Results / Teacher feedback / Practise at home" | OK — breadcrumbs and "Back to …" buttons; role switch always visible | OK — same shell and top bar for all three roles | OK — role switch is non-destructive | OK — all sections visible with counts ("8 waiting", "3 to send") | OK — one click to any section | V1 — E3-30 | N/A — no error states | OK — "How the demo works" in every role |
| G2 Notifications (teacher, student, parent) | OK — badge "6 new" / "3 new"; items show status and date; parent "You're all caught up." | OK — "Hamza Fouad asked for help · Waiting for your reply"; student "Your teacher is here to help!" | V2 — E3-06 | V2 — E3-07; V2 — E3-36 | N/A — read-only list | OK — each item names student, assessment and task | OK — items link straight to the task; student "Mark all as read" | OK — compact list | N/A — no errors | N/A — self-explanatory list |
| G3 How the demo works | OK — states simulation; "No backup exists in this browser" | OK — "A chosen file is recorded by name only" | OK — Close, Escape, "Got it", Cancel on reset | OK — dialog pattern matches others | OK — reset needs "Yes, reset and reload"; a "Before reset" backup is kept | OK — collapsible sections show topics | N/A — rarely used info dialog | OK — rarely needed parts (backup, reset) collapsed | N/A — no error states | OK — concise sections: Student work / AI suggestions / Teacher decisions / Sharing |
| T1 Home | OK — "Next up: … Check scanned text" with "Continue review" | OK — teacher wording | OK — every card links to its section | V2 — E3-07; V1 — E3-26 | N/A — no committing actions | OK — counts on all cards; recent activity | OK — "Continue review" jumps to the next task | OK — clear card grid (both widths) | N/A — no errors | N/A — help is in G3 |
| T2 Review submissions list | V2 — E3-12 | V2 — E3-11 | OK — "Clear search" (x) and tabs | OK — row layout consistent across tabs | N/A — list only | V2 — E3-38 | OK — search plus "Show" filter (Needs a decision / Scanned text to check) | V1 — E3-27 | OK — "No matches for “zzzq” here." + "Clear search"; "Also matching: 1 in To review" | OK — empty tab explains "A result moves here once every answer is checked and every gap and flag is decided." |
| T3 Review, question view | V2 — E3-02 | OK — "Possibly incomplete … Check the original work for anything the scan missed." | OK — "Use AI mark (0)" restores; "Mark changes" history | V2 — E3-08 | V3 — E3-01 | OK — original beside extracted text (1440); uncertain word "h0urs" highlighted | OK — J/K/S shortcuts, "Verify and go to next" | V2 — E3-09; V2 — E3-46; V1 — E3-10 | OK — "Uncertain text … Compare with the original work, correct the text, then verify it." | OK — "Keyboard shortcuts" dialog; "Why the AI suggests 2" |
| T4 Review, Summary | OK — "Items to do (2)" with named items; "Ready to share / All done" | V1 — E3-28 | OK — gap Confirm/Dismiss stay available; nothing shared before confirm | OK — numbered steps mirror the left checklist | V2 — E3-03 | OK — each to-do names its question or topic | OK — "Suggest wording" | OK — numbered sections 1–5 | OK — "Finish the items in step 1 to share." | OK — "What this means: confirm a gap to share it with Farida as a topic to practise…" |
| T5 Share confirmation and after | V2 — E3-12 | OK — "Farida will see: Score / Marks / Feedback / Topics to practise" | OK — Cancel; "You can reopen and correct this result later." | V2 — E3-04 | OK — confirmation lists exactly what is shared | OK — repeats the personal message text | N/A — one-off confirmation | OK — short list | N/A — no errors | OK — "Farida is notified that the result is ready." |
| T6 Reopen / correct | OK — banner "Reopened … Hidden from Farida until you share it again." | OK — "Reopen this result to correct it?" | OK — "Cancel correction" restores the shared version | V2 — E3-13; V2 — E3-08 | V1 — E3-29 | OK — "previously shared: 9 / 12" | N/A — infrequent action | OK — single banner | N/A — no errors | OK — dialog explains the student won't see it meanwhile |
| T7 Upload student work | OK — "Sample English scan (demo) · 1 file · 1 KB"; toast | OK — "Choose scans or photos" | OK — Cancel | OK — standard dialog | V2 — E3-14 | OK — "PDF, JPG or PNG · up to 20 MB each · up to 10 pages" | OK — "Use a sample (demo)" | V1 — E3-27 | OK — "Choose the scanned pages first, or use a sample (demo)." | OK — demo note |
| T8 Students list | OK — Status column | OK — plain columns | OK — "Clear search" | OK — Review / View latest consistent | N/A — no committing actions | OK — status and action per row | V1 — E3-31 | OK — clean table | OK — "No students match “Xavier”." + "Clear search" | OK — "Select a name to open the profile." |
| T9 Student profile + message | OK — sent item "Not read yet"; toast "Feedback sent to Youssef Ali." | V2 — E3-16 | V2 — E3-15 | OK — same message form as flag page | OK — empty message blocked | OK — waiting work and gaps on profile | OK — message type presets | OK — form collapsed by default | OK — "Write a message for Youssef first." | OK — "Youssef sees this in their notifications. Keep it short and kind." |
| T10 Flagged students | OK — counts on every chip | V2 — E3-18 | OK — "Open" / "All" return the list | V2 — E3-17 | N/A — list only | OK — "Waiting for your review … Could become High priority" | OK — status filters | OK — grouped sections | OK — "No students in this group. Choose another filter above." | OK — "A flag is not a diagnosis, and you decide every step." |
| T11 Flag case page | OK — "Support recorded for Tarek Saleh…"; "Note saved. Only you can see it." | OK — "Why Tarek is flagged" in plain terms | V2 — E3-19 | OK — Cancel/primary pairs consistent | V1 — E3-20 | OK — evidence with "Show the answers"; support history | OK — "Record as support" from suggestions | OK — sections separated | OK — "Give a reason for dismissing the flag." / "Describe the support you gave." | OK — "Suggestions are only offers. You decide what fits Tarek." |
| T12 Learning insights | OK — tab counts (Topics 17…) | V2 — E3-21 | OK — tabs switch freely | V2 — E3-07 | N/A — read-only | OK — evidence names students | OK — "Assign practice" from recommendations | OK — overview cards then tables (both widths) | N/A — no errors | OK — "Trend compares the earlier half of those answers with the more recent half" |
| T13 Create assessment — Create | OK — "Not saved yet." → "Draft saved. You'll find it under Drafts and saved." | OK — "Learning objectives (topics)", Easy/Medium/Difficult | V3 — E3-05 | OK — numbered steps 1–3 | V3 — E3-05 | OK — "Add a title in step 1 to continue."; live "Your assessment" summary | OK — "Select everyone not assigned"; swap suggestion "Accept" | V1 — E3-23 | V1 — E3-22 | OK — "Compare the mix you chose with a target. Suggestions are only offers." |
| T14 Drafts and saved | OK — "assigned to N students" | OK — Preview as student / Reuse / Assign | V2 — E3-25 | OK — same card layout | OK — "Delete “E3 draft quiz”?" explains no student work is affected | V2 — E3-24 | OK — "Reuse" | V1 — E3-23 | N/A — no error states seen | OK — delete dialog explains consequences |
| T15 My questions + Add a question | OK — "Check and save · 6 to fix" updates live (→ "5 to fix") | V1 — E3-33 | OK — Cancel returns to the list | OK — numbered sections like Create | V2 — E3-32 | OK — fix list names each missing item | OK — "Duplicate"; "Test the marking" box | OK — numbered sections; optional "Wrong ideas" collapsed | OK — "Criterion 1: add at least one accepted word or phrase." | OK — "A question can only be used in assessments when every check passes. You can keep it as a draft until then." |
| T16 Help requests | OK — "Reply sent to Hamza Fouad. They have been notified."; "1 waiting" updates | OK — "Already tried" / "Hamza asks" / "Help seen first: Small hint · didn't help" | V2 — E3-34 | OK — identical request cards | OK — Send disabled until text; "Write a reply or pick a starter to send." | OK — question, attempt and help used shown with the request | OK — one-click reply starters | OK — answered requests and parent notes collapsed | OK — disabled state explained | OK — "Hamza sees this on their Get help page and in their bell." |
| S1 Student Home | OK — "Your teacher shared a new result · See it"; "Next … Due Sat, Dec 5" | V3 — E3-37 | OK — breadcrumbs and nav | OK — same card style as other roles | N/A — no committing actions | OK — shortcuts "3 to send", "Latest 72%" | OK — "Send my work" straight from Home | OK — few large cards | N/A — no errors | N/A — help is the Get help page (S7) |
| S2 My work | OK — "Sent ✓ · getting it ready for your teacher" → "Sent ✓ · waiting for your teacher" | OK — "Send a photo or scan of each finished assessment." | OK — nothing destructive on page | OK — To send / Sent sections consistent | N/A — list only | V2 — E3-38 | OK — "Send my work" per row | V2 — E3-09 | N/A — no errors | OK — page intro explains the teacher checks first |
| S3 Send work, step 1 | V2 — E3-39 | V1 — E3-47 | OK — Close (x); assessment and language changeable | OK — same dialog pattern | OK — Next disabled until a file and every rating are given | OK — footer checklist "Choose your photo or scan · How sure: 0 of 1 questions" | OK — "Use a sample exam (demo)" | OK — emoji ratings; at 1280x800 ratings scroll inside the dialog with a sticky footer | OK — "To go on, choose your photo or scan, and choose how sure you felt for every question." (choosing nothing cannot produce a wrong-file error) | OK — demo note explains the file isn't read |
| S4 Send work, step 2 + success | OK — "Send this to Ms. Raghda?" summary; toast "Your work was sent to your teacher." | OK — "What happens next: Ms. Raghda checks your work, then shares your marks with you." | OK — "Go back and change", per-row "Change", Cancel | OK — "Step 2 of 2" indicator | OK — warns "After you send it, you can't change it or send it again." | OK — every choice summarised | OK — per-row "Change" | OK — clean summary | N/A — no errors | OK — "What happens next" |
| S5 My results list | OK — "New" badge; trend chart | OK — "Only results your teacher has checked and shared." | OK — breadcrumbs | OK — same score ring as result page | N/A — read-only | V2 — E3-38 | OK — chart plus list | OK — simple list | N/A — no errors | N/A — self-explanatory |
| S6 One result page | OK — "Checked by your teacher"; "Demo example" note | V3 — E3-37; V2 — E3-43 | OK — "Back to my results" | V2 — E3-08 | N/A — read-only | OK — each question with answer, feedback and "You felt" | OK — "Practise fractions" link | OK — sections and per-question cards | N/A — no errors | OK — "A tip: if the bottom numbers are different, draw both fractions first." |
| S7 Get help | OK — "You are here"; "Your question was sent… Waiting for your teacher"; "Your teacher replied" | V1 — E3-40 | OK — Cancel; earlier steps stay open | OK — numbered help ladder | OK — Send disabled when empty; leave warning (S8) | OK — question text shown; earlier help under "Help on other questions (5)" | OK — step ladder small hint → example → teacher | OK — one step highlighted at a time | V1 — E3-48 | OK — "Start with a small hint. Each step helps a bit more, but never gives you the answer." |
| S8 Leaving with unsent text | OK — dialog "Leave without sending?" says "your writing will be lost" | OK — child-friendly wording | OK — Cancel keeps the text | OK — same dialog style | V1 — E3-41 | OK — names what is unsent | N/A — single decision | OK — short dialog | N/A — no errors | OK — "Choose “Cancel” to stay and finish it." |
| P1 Parent Home | V2 — E3-35 | OK — "Omar's learning", "Doing well / Working on" | OK — breadcrumbs and links | V2 — E3-42 | N/A — no committing actions | OK — latest result, message and topics on one card | OK — "Read all feedback", "Practise at home" | OK — clear hierarchy (both widths) | N/A — no errors | OK — "Only results Ms. Raghda has checked and shared appear here." |
| P2 Results | OK — "Latest 83% · was 88% on Sep 23" | OK — "Practising / Doing well" | OK — breadcrumbs | V2 — E3-42 | N/A — read-only | V2 — E3-38 | OK — "Feedback" link per result | OK — one chart per subject | N/A — no errors | OK — "Teacher-checked progress for Omar, one subject at a time." |
| P3 Teacher feedback | OK — "Marked as read. Your note was sent to Ms. Raghda."; "· read" | V2 — E3-43 | OK — Cancel on the note | V2 — E3-08 | OK — button relabels to "Mark as read and send note" once a note is typed | OK — per-question feedback inline | OK — one-click "We've read this" | OK — older results collapsed | N/A — no errors | OK — "Optional. Ms. Raghda can see that you read it." |
| P4 Practise at home | V2 — E3-35 | OK — "You need: Two paper circles of the same size, scissors" | V2 — E3-44 | V1 — E3-45 | N/A — no destructive actions (double count is E3-44) | OK — materials and steps listed per activity | OK — one language switch for all activities | OK — collapsible activities | N/A — no errors | OK — "Chosen by Ms. Raghda after checking Omar's work." |

#### Violations

1. **E3-01**
   - **Screen and heuristic:** T3, H5. **Severity:** 3. **Seen at:** 1440x900.
   - **Element:** "Save correction & verify" / "Text is correct · verify".
   - **What happens:** Verifying the scanned text also approved the mark and the AI feedback.
     - Farida Q1: after I corrected only the text, the mark jumped from 2/4 to 4/4 and showed "Approved by you". The AI-written "Feedback for Farida" also became "Approved by you".
     - Q2: plain verify did the same.
   - **Why it violates H5:** A scan-check button silently signs off marks and feedback the student will see. Unreviewed AI text gets shared ("Feedback: 3 comments, all as suggested by the AI").

2. **E3-02**
   - **Screen and heuristic:** T3, H1. **Severity:** 2. **Seen at:** 1440x900.
   - **Element:** toast "Text saved and verified."
   - **What happens:** The same action re-graded the answer (2/4 → 4/4) and removed a gap suggestion ("Learning gaps 0/2" → "0/1"). The toast mentions neither.
   - **Why it violates H1:** Side effects happen without any notice.

3. **E3-03**
   - **Screen and heuristic:** T4, H5. **Severity:** 2. **Seen at:** 1440x900.
   - **Element:** "Personal message for Farida" with a separate "Save message" button.
   - **What happens:** I typed a message without saving it and opened "Review and share". The dialog said "Personal message: none". There is no autosave and no warning.
   - **Why it violates H5:** The design invites the teacher to share without the message.

4. **E3-04**
   - **Screen and heuristic:** T5, H4. **Severity:** 2. **Seen at:** 1440x900.
   - **Element:** the share dialog.
   - **What happens:** It says "Feedback: 3 comments, all as suggested by the AI" and then "AI suggestions are never shown to them."
   - **Why it violates H4:** The two statements contradict each other.

5. **E3-05**
   - **Screen and heuristic:** T13, H5/H3. **Severity:** 3. **Seen at:** 1440x900.
   - **Element:** the Create tab.
   - **What happens:** I gave a title ("E3 draft quiz") and added a question, then clicked sidebar "Home". When I came back, the form read "No questions yet. Add them from the bank, or write your own." There was no warning and no auto-draft. The student help form, by contrast, does warn (S8).
   - **Why it violates H5/H3:** Multi-step work is lost with no safeguard and no way to recover it.

6. **E3-06**
   - **Screen and heuristic:** G2, H3. **Severity:** 2. **Seen at:** 1440x900 (teacher and student).
   - **Element:** notifications panel.
   - **What happens:** Escape and clicks outside the panel do not close it. It even stayed open behind the "How the demo works" dialog. Only the bell closes it, and there is no close control.
   - **Why it violates H3:** The usual exits don't work.

7. **E3-07**
   - **Screen and heuristic:** T1/T12/G2, H4. **Severity:** 2. **Seen at:** both viewports.
   - **Element:** counts that disagree between screens.
   - **What happens:**
     - Home says "Learning insights · 23 decisions pending" and never changed after my decisions. Insights says "5 flags on individual results still need your decision".
     - The bell says "6 new" and lists 4 scan items, while "To review" says 8, all "Check scanned text".
   - **Why it violates H4:** The same concept shows different numbers.

8. **E3-08**
   - **Screen and heuristic:** T3/T6/S6/P3, H4 (also H2). **Severity:** 2. **Seen at:** 1440x900 and 1280x800.
   - **Element:** numeric dates.
   - **What happens:** "Uploaded 11/12/2026", "Shared 12/1/2026", student "Shared 11/10/2026", parent "You marked this as read on 12/2/2026". Everywhere else the app writes "Nov 12", "Dec 1".
   - **Why it violates H4/H2:** The formats are inconsistent, and M/D is ambiguous for DD/MM readers (Egypt/Germany context).

9. **E3-09**
   - **Screen and heuristic:** T3/S2, H8. **Severity:** 2. **Seen at:** 1440x900.
   - **Element:** bottom-right toasts.
   - **What happens:** "Text saved and verified." and "Mark saved…" cover the primary "Verify and go to next" / "Next question" button for a few seconds. On S2, "Your work was sent to your teacher." covers "See my results". On Q3 at 900px height, "Text is correct · verify" is half hidden by the sticky bar.
   - **Why it violates H8:** Feedback covers the main next action.

10. **E3-10**
    - **Screen and heuristic:** T3, H8. **Severity:** 1. **Seen at:** both viewports.
    - **Element:** the "Mark and feedback" card.
    - **What happens:** "AI draft · not approved yet" appears twice, next to both "AI suggests 2/4" and "Your mark 2/4", plus "Accept 2/4". The line "Farida felt [Not sure] [✕ Not yet right] context only" reads as if Farida felt "Not yet right".
    - **Why it violates H8:** Redundant, confusing labels in a dense panel.

11. **E3-11**
    - **Screen and heuristic:** T2, H2. **Severity:** 2. **Seen at:** both viewports.
    - **Element:** the right-hand column.
    - **What happens:** "Draft 50%" doesn't say whether it is progress or score. Shared rows show "Shared" twice (badge plus "Shared 100%").
    - **Why it violates H2:** The percentage has no clear meaning.

12. **E3-12**
    - **Screen and heuristic:** T2/T5, H1. **Severity:** 2. **Seen at:** 1440x900.
    - **Element:** a search query that persists across visits.
    - **What happens:** After "Share results", the list showed "No matches for “Farida” here.". The uploaded work for Omar, which the toast said "appears under To review", was hidden by that stale filter.
    - **Why it violates H1:** The screen state suggests the work vanished.

13. **E3-13**
    - **Screen and heuristic:** T6, H4. **Severity:** 2. **Seen at:** 1440x900.
    - **Element:** dialog "Cancel this correction?"
    - **What happens:** The buttons are "Cancel" and "Put back the shared version". Here "Cancel" means "don't cancel".
    - **Why it violates H4:** One word carries opposite meanings.

14. **E3-14**
    - **Screen and heuristic:** T7, H5. **Severity:** 2. **Seen at:** 1440x900.
    - **Element:** the Student and Assessment selects.
    - **What happens:** Both are preselected ("Omar Hassan", "Plant life quick check"). The list is not alphabetical, and Farida and Hamza are missing without explanation.
    - **Why it violates H5:** Work can easily be filed under the wrong child.

15. **E3-15**
    - **Screen and heuristic:** T9, H3. **Severity:** 2. **Seen at:** 1440x900.
    - **Element:** "Send to Youssef".
    - **What happens:** The message is sent at once ("Not read yet"). There is no undo, edit or delete.
    - **Why it violates H3:** A mistaken message to a child cannot be withdrawn.

16. **E3-16**
    - **Screen and heuristic:** T9, H2. **Severity:** 2. **Seen at:** 1440x900.
    - **Element:** profile tiles and the Support panel.
    - **What happens:** The tile "1 · not sent yet" is unexplained. Support says "No current concern" next to "Confirmed gap … (0%)". Insights lists Hamza "17% average · No concern".
    - **Why it violates H2:** The status reads as contradictory, and the rule behind it is hidden.

17. **E3-17**
    - **Screen and heuristic:** T10, H4. **Severity:** 2. **Seen at:** 1440x900.
    - **Element:** summary cards and filter chips.
    - **What happens:** "Improving" is both a priority card and a status chip. The cards look like the clickable Home cards but do nothing.
    - **Why it violates H4:** One word names two dimensions, and look-alike controls aren't interactive.

18. **E3-18**
    - **Screen and heuristic:** T10, H2. **Severity:** 2. **Seen at:** 1440x900.
    - **Element:** "Omar Hassan · Serious weakness … 84% average · High priority".
    - **What happens:** The top flag goes to a student averaging 84%, while 17% and 25% students are not flagged. The reason only shows after opening the case.
    - **Why it violates H2:** It goes against how a teacher reads the numbers shown.

19. **E3-19**
    - **Screen and heuristic:** T11, H3. **Severity:** 2. **Seen at:** 1440x900.
    - **Element:** saved support record "Targeted practice · Comparing fractions · Dec 1" and saved notes.
    - **What happens:** There is no Edit, Delete or Undo.
    - **Why it violates H3:** A wrong record stays and affects the "what changed" analysis.

20. **E3-20**
    - **Screen and heuristic:** T11, H5. **Severity:** 1. **Seen at:** 1440x900.
    - **Element:** the decision buttons.
    - **What happens:** "Dismiss with reason" is first and leftmost. This is mitigated because a reason is required.
    - **Why it violates H5:** The ordering invites the most consequential pick.

21. **E3-21**
    - **Screen and heuristic:** T12, H2. **Severity:** 2. **Seen at:** both viewports.
    - **Element:** "Common learning gaps: Topics where most students are below 60% or flagged".
    - **What happens:** The list includes "Fraction models" (83%) and omits "Adding fractions" (44%, Falling). No topic has "most" students struggling; the maximum is 7 of 18.
    - **Why it violates H2:** The heading misdescribes the list.

22. **E3-22**
    - **Screen and heuristic:** T13, H9. **Severity:** 1. **Seen at:** 1440x900.
    - **Element:** "Assign to students".
    - **What happens:** With 0 students chosen, the button is disabled with no message. A missing title, by contrast, gets "Add a title in step 1 to continue."
    - **Why it violates H9:** The user isn't told why the button is disabled.

23. **E3-23**
    - **Screen and heuristic:** T13/T14/T15, H8. **Severity:** 1. **Seen at:** both viewports.
    - **Element:** summaries.
    - **What happens:** "1 questions · 4 marks", "1 marks · in 1 template", and question text cut to "describe what on…".
    - **Why it violates H8:** Grammar slips and truncation.

24. **E3-24**
    - **Screen and heuristic:** T14, H6. **Severity:** 2. **Seen at:** 1440x900.
    - **Element:** the list items.
    - **What happens:** Drafts have no "Draft" label. They can only be told apart by "assigned to 0 students" and the extra Edit/Delete buttons.
    - **Why it violates H6:** The status has to be inferred.

25. **E3-25**
    - **Screen and heuristic:** T14, H3. **Severity:** 2. **Seen at:** 1440x900.
    - **Element:** assigned assessments.
    - **What happens:** Only "Preview as student / Reuse / Assign" are offered. There is no unassign, edit or withdraw.
    - **Why it violates H3:** A mistaken assignment has no exit.

26. **E3-26**
    - **Screen and heuristic:** T1, H4. **Severity:** 1. **Seen at:** both viewports.
    - **Element:** "Create assessment · 6 saved templates".
    - **What happens:** The destination tab is called "Drafts and saved", and the count includes assigned assessments.
    - **Why it violates H4:** Different words are used for the same thing.

27. **E3-27**
    - **Screen and heuristic:** T2/T7, H8. **Severity:** 1. **Seen at:** 1440x900 and 1280x800.
    - **Element:** truncated labels.
    - **What happens:** The search placeholder reads "Search by student or assessme". The upload select reads "Science: Plants & Life Cycl".
    - **Why it violates H8:** Labels are truncated.

28. **E3-28**
    - **Screen and heuristic:** T4, H2. **Severity:** 1. **Seen at:** 1440x900.
    - **Element:** "Choose changed marks · 0 left".
    - **What happens:** The meaning of the item is unclear.
    - **Why it violates H2:** Jargon-like wording.

29. **E3-29**
    - **Screen and heuristic:** T6, H5. **Severity:** 1. **Seen at:** 1440x900.
    - **Element:** "Share corrected result".
    - **What happens:** A reopened result with no changes ("previously shared: 9 / 12") can be re-shared, and the student is notified again.
    - **Why it violates H5:** An unneeded notification is not prevented.

30. **E3-30**
    - **Screen and heuristic:** G1, H8. **Severity:** 1. **Seen at:** both viewports, all roles.
    - **Element:** "Version M" in the sidebar.
    - **What happens:** The label means nothing to teachers, children or parents.
    - **Why it violates H8:** Irrelevant information in the main navigation.

31. **E3-31**
    - **Screen and heuristic:** T8, H7. **Severity:** 1. **Seen at:** 1440x900.
    - **Element:** column headers "Shared / Average / Status".
    - **What happens:** The columns cannot be sorted.
    - **Why it violates H7:** There is no accelerator for finding the weakest students.

32. **E3-32**
    - **Screen and heuristic:** T15, H5. **Severity:** 2. **Seen at:** 1440x900.
    - **Element:** "Cancel" in the "Add a question" editor.
    - **What happens:** I typed the question text "Why do leaves turn toward the light?" and clicked Cancel. The editor closed and the text was discarded without confirmation. The student help form does ask ("Leave without sending?").
    - **Why it violates H5:** Typed work is lost with one click.

33. **E3-33**
    - **Screen and heuristic:** T15, H2. **Severity:** 1. **Seen at:** 1440x900.
    - **Element:** editor placeholders.
    - **What happens:** With the unit set to "Science: Plants & Life Cycles", the criterion examples read "Names the tool" and "thermometer / temperature / degrees". The marks placeholder "2" looks like a filled value.
    - **Why it violates H2:** The examples don't match the user's context.

34. **E3-34**
    - **Screen and heuristic:** T16, H3. **Severity:** 2. **Seen at:** 1440x900.
    - **Element:** "Send reply".
    - **What happens:** After I picked the starter "Du warst nah dran!" and sent, the request moved to "Answered (2)". There is no edit, undo or follow-up.
    - **Why it violates H3:** A wrong or unhelpful reply to a child cannot be corrected.

35. **E3-35**
    - **Screen and heuristic:** G1/P1/P4/S1, H1. **Severity:** 2. **Seen at:** 1440x900 and 1280x800.
    - **Element:** page scroll position after navigation or role switch.
    - **What happens:** Pages open already scrolled down, so the page heading is hidden:
      - Parent Home opened mid-page, with "Omar's learning" hidden.
      - "Practise at home" opened at the "Plant vocabulary" card, with the title and language selector off screen.
      - Student Home opened with "Hi Omar" and the "new result" banner cut off.
    - **Why it violates H1:** Users lose orientation and can miss the top content, such as the newest result.

36. **E3-36**
    - **Screen and heuristic:** G2, H4. **Severity:** 2. **Seen at:** 1440x900.
    - **Element:** notification panels across roles.
    - **What happens:** The student panel has "Mark all as read" and per-item "Mark as read"; the teacher panel has neither. The parent panel says "You're all caught up." while parent Home shows "Not marked as read yet" for the latest feedback.
    - **Why it violates H4:** The same component behaves differently per role and disagrees with the page.

37. **E3-37**
    - **Screen and heuristic:** S1/S6/G2 (student), H2. **Severity:** 3. **Seen at:** both viewports.
    - **Element:** child-facing labels.
    - **What happens:**
      - Home shows "Extra help: Requires additional support in fractions" and "A mistake to watch: Incorrect comparison of fractions".
      - The result page repeats "Requires additional support in fractions."
      - Notification categories read "Additional Support" and "Learning Recommendation".
    - **Why it violates H2:** This is clinical adult language on a 9-year-old's home screen, every visit. It is hard to understand and can feel like a label. The rest of the page is written warmly ("everyone has something to practise!").

38. **E3-38**
    - **Screen and heuristic:** T2/S2/S5/P2, H6. **Severity:** 2. **Seen at:** 1440x900 and 1280x800.
    - **Element:** assessment identity in lists.
    - **What happens:**
      - The teacher To-review list shows three identical rows "Omar Hassan · Science · Plants & Life Cycles", with no assessment title or date.
      - The student "To send" item is titled "Math: Fractions in Everyday Life".
      - Student My results and parent Results list "Math: Fractions in Everyday Life" / "Fractions in Everyday Life" twice. Only My work uses titles such as "Fractions check".
    - **Why it violates H6:** Users must remember which entry is which.

39. **E3-39**
    - **Screen and heuristic:** S3, H1. **Severity:** 2. **Seen at:** 1440x900.
    - **Element:** "I wrote my answers in".
    - **What happens:** After a scan was chosen ("Sample English exam scan (demo)"), switching to German silently removed it. The only sign was the footer message "To go on, choose your photo or scan."
    - **Why it violates H1:** The child's chosen file disappears without an explanation.

40. **E3-40**
    - **Screen and heuristic:** S7, H2. **Severity:** 1. **Seen at:** 1440x900.
    - **Element:** Get help for already sent work.
    - **What happens:** "E3 plant quiz" (already "Sent ✓") and "Fractions check" (results ready) still offer hints and "Check your answer before you send it". The plant question's help form uses the placeholder "I drew two pizzas…".
    - **Why it violates H2:** The guidance doesn't match the child's situation.

41. **E3-41**
    - **Screen and heuristic:** S8, H5. **Severity:** 1. **Seen at:** 1440x900.
    - **Element:** "Leave without sending?" dialog.
    - **What happens:** "Leave anyway" is the dark primary button, and "Cancel" (keep writing) is secondary.
    - **Why it violates H5:** The destructive option is emphasised for a child.

42. **E3-42**
    - **Screen and heuristic:** P1/P2, H4. **Severity:** 2. **Seen at:** 1440x900 and 1280x800.
    - **Element:** topic status wording.
    - **What happens:**
      - Home "Working on" lists Plant vocabulary, Weather observations and Adding fractions, but not Comparing fractions. The same card lists Comparing fractions under "Topics to practise", and Practise at home marks it "Ms. Raghda is following up in class".
      - Plant vocabulary is "Ms. Raghda is following up in class" on Home but "Practising — Ms. Raghda chose this topic to practise" on Results.
    - **Why it violates H4:** A parent gets different answers to "what is Omar working on?".

43. **E3-43**
    - **Screen and heuristic:** P3/S6, H2. **Severity:** 2. **Seen at:** 1440x900.
    - **Element:** feedback on "Which fraction is larger: 2/3 or 2/5?"
    - **What happens:** It reads "Check this part of your answer again: the fraction with the bigger bottom number is chosen."
    - **Why it violates H2:** The misconception label is inserted word for word, so the sentence reads like a rule to follow. That could reinforce the very mistake for parent and child.

44. **E3-44**
    - **Screen and heuristic:** P4, H3. **Severity:** 2. **Seen at:** 1440x900.
    - **Element:** "We practised this".
    - **What happens:** The first click gave "Practised 1×"; a second click gave "Practised 2× · last on Dec 2". There is no undo.
    - **Why it violates H3:** An accidental double click inflates the practice count the teacher sees ("practised at home 1×" in Students).

45. **E3-45**
    - **Screen and heuristic:** P4, H4. **Severity:** 1. **Seen at:** 1440x900 and 1280x800.
    - **Element:** Activity language "Deutsch".
    - **What happens:**
      - The German text mixes formal "Falten Sie…" / "Fragen Sie…" with informal "Sucht gemeinsam…" / "Sprecht darüber…".
      - Topic headings, buttons and status stay English ("Comparing fractions", "We practised this", "Not practised yet").
    - **Why it violates H4:** The register and language are inconsistent.

46. **E3-46**
    - **Screen and heuristic:** T3, H8. **Severity:** 2. **Seen at:** 1280x800 only.
    - **Element:** review layout.
    - **What happens:** At 1280x800 the answer card and "Mark and feedback" stack vertically. The mark buttons sit below the fold under the extracted text, and a one-question review page is 2018px tall. At 1440 the two sit side by side.
    - **Why it violates H8:** The teacher scrolls back and forth between the text and the mark on every question.

47. **E3-47**
    - **Screen and heuristic:** S3, H2. **Severity:** 1. **Seen at:** 1440x900 and 1280x800.
    - **Element:** child upload text.
    - **What happens:** The upload area reads "PDF, JPG or PNG · up to 20 MB each · several pages are fine". The demo note is in small grey text.
    - **Why it violates H2:** These are technical terms for a 9-year-old.

48. **E3-48**
    - **Screen and heuristic:** S7, H9. **Severity:** 1. **Seen at:** 1440x900.
    - **Element:** "Send to my teacher" in Ask my teacher.
    - **What happens:** The button is disabled while "What feels confusing?" is empty, with no message. The Send-work dialog, by contrast, explains what is missing.
    - **Why it violates H9:** The child isn't told why sending doesn't work.

#### Counts

By heuristic:

| Heuristic | Count | Violations |
|---|---|---|
| H1 | 4 | E3-02, 12, 35, 39 |
| H2 | 10 | E3-11, 16, 18, 21, 28, 33, 37, 40, 43, 47 |
| H3 | 6 | E3-06, 15, 19, 25, 34, 44 |
| H4 | 9 | E3-04, 07, 08, 13, 17, 26, 36, 42, 45 |
| H5 | 8 | E3-01, 03, 05, 14, 20, 29, 32, 41 |
| H6 | 2 | E3-24, 38 |
| H7 | 1 | E3-31 |
| H8 | 6 | E3-09, 10, 23, 27, 30, 46 |
| H9 | 2 | E3-22, 48 |
| H10 | 0 | — |
| **Total** | **48** | |

By severity:

| Severity | Count | Violations |
|---|---|---|
| 4 | 0 | — |
| 3 | 3 | E3-01, E3-05, E3-37 |
| 2 | 29 | |
| 1 | 16 | |
| 0 | 0 | |

#### Re-check

**How I re-checked:**
- **Build and data:** Final build in tab-4, after "How the demo works → Reset demo data" (Dec 3). I redid the original steps at 1440x900, and at 1280x800 where layout mattered.
- **Items re-tested only on the previous build (Dec 2):** E3-12, 13, 15, 19, 28 and 29. Each of these was re-tested on the build delivered on Dec 2, again after a reset. Every item I re-tested on both builds behaved identically.
- **Scope:** Only the original violation cells.

E3-01 · partly fixed · sev 2 · A new note says "Verifying approves this text and the mark and feedback shown for this question. Change the mark or feedback first if they need it." However, on Farida Q1, "Save correction & verify" still re-graded the answer from 2/4 to 4/4 and approved it in the same click ("Approved by you" ×3). So the teacher approves a mark they never saw.
E3-02 · partly fixed · sev 1 · The toast now reads "Text verified. Mark and feedback approved." It still doesn't say the mark changed from 2/4 to 4/4, or that the gap count dropped from "0/2" to "0/1".
E3-03 · partly fixed · sev 1 · The share dialog now warns: "You typed a personal message that isn't saved, so it won't be shared. Choose “Cancel”, then “Save message”…". The message is still not autosaved.
E3-04 · fixed · sev 0 · The dialog now says "Feedback: 3 comments, all as the AI suggested and you approved" and "They see only the marks and comments you approved, not the AI's explanations or any AI suggestion you didn't approve".
E3-05 · fixed · sev 0 · Leaving a started assessment opens "Leave without saving? You started a new assessment that is not saved yet…" with "Keep writing" as the primary button and "Leave anyway".
E3-06 · fixed · sev 0 · Escape and a click outside now close the panel, for both the teacher ("Needs your attention (10)") and the student ("Your notifications").
E3-07 · fixed · sev 0 · The bell reads "Notifications, 10 waiting", matching 8 to review + 2 help requests, and the panel says "Showing 6 of 10. Open Review submissions or Help requests for all of them." The Home card now says "17 topics to look at", matching the "Topics 17" tab, instead of "23 decisions pending".
E3-08 · fixed · sev 0 · All checked dates now use the month-name format: "Uploaded Nov 12", "Reopened Dec 2. Hidden from Farida…", student "Shared Nov 10", parent "You marked this as read on Dec 3." and "Sep 24".
E3-09 · partly fixed · sev 1 · Toasts now sit at the bottom centre above the sticky bar ("Text verified. Mark and feedback approved." no longer covers "Next question"; on S2, "Your work was sent to your teacher." no longer covers "See my results"). On Q3 at 1440x900, though, "Text is correct · verify" is still hidden under the sticky bar, and the bar offers "Verify anyway and go to Summary".
E3-10 · partly fixed · sev 1 · The confidence line is now clear: "Farida felt Not sure · current mark: Partly right — For context only; it doesn't change the mark." But "AI draft · not approved yet" still appears twice in the same card.
E3-11 · fixed · sev 0 · List rows now read "Draft mark 50%" (To review) and "Mark 100%" (Shared).
E3-12 · still present · sev 2 · With the search "Farida" active, I uploaded work for Omar. The toast said "…it appears under To review in a moment", but the list kept showing "No matches for “Farida” here." until I cleared the search.
E3-13 · fixed · sev 0 · The "Cancel this correction?" dialog buttons are now "Keep correcting" and "Put back the shared version".
E3-14 · fixed · sev 0 · The student select starts at "Choose a student" and lists students alphabetically, with "Only students with an assessment they haven't sent yet are listed." Choosing a student with pending work warns "Omar already has Science: Plants & Life Cycles work waiting for review (sent Dec 3). Uploading adds a second one."
E3-15 · still present · sev 2 · The sent message is listed as "You sent: Feedback or comment · Dec 2 · “Nice try on fractions!” · Not read yet" with no undo, edit or delete.
E3-16 · partly fixed · sev 1 · The Support panel now says "Not flagged" instead of "No current concern". The tile "1 · not sent yet" is still unexplained.
E3-17 · fixed · sev 0 · The cards became a plain text line, "2 high priority · 0 need attention · 0 monitoring · 0 getting better", with no card styling. "getting better" no longer repeats the "Improving" chip label.
E3-18 · still present · sev 2 · The row still reads "Omar Hassan · Serious weakness in comparing fractions … 84% average · High priority", with no reason shown in the list.
E3-19 · still present · sev 2 · The new record "Targeted practice · Comparing fractions · Dec 2 · Ten minutes with fraction strips." has no edit, delete or undo.
E3-20 · fixed · sev 0 · The button order is now "Record support | Resolve | Dismiss with reason | Assign practice".
E3-21 · fixed · sev 0 · The heading now reads "The 5 topics with the most students below 60% in that topic or flagged for it, most students first… see All topics for every topic." (both viewports).
E3-22 · fixed · sev 0 · With 0 students chosen, the page shows "Choose at least one student to assign it."
E3-23 · fixed · sev 0 · Summaries now read "1 question · 4 marks" and "1 mark · in 1 saved assessment". The review summary showed the full question text.
E3-24 · fixed · sev 0 · Each saved item now carries a status badge ("Assigned"). I did not re-create a draft on the final build to see a "Draft" badge.
E3-25 · still present · sev 2 · Assigned items still offer only "Preview as student · Reuse · Assign": no unassign, edit or withdraw.
E3-26 · fixed · sev 0 · The Home card now says "4 draft or saved assessments", matching the "Drafts and saved" tab.
E3-27 · partly fixed · sev 1 · The search placeholder now fits at both widths ("Search student or assessment"). At 1280x800 the upload dialog's Assessment select is still cut to "Science: Plants & Life Cycl".
E3-28 · fixed · sev 0 · The checklist item now reads "Marks to re-check after a text fix · 0 left".
E3-29 · still present · sev 1 · After reopening with no changes, the dialog still offers "Share corrected result" and shows "9 / 12 (75%) · previously shared: 9 / 12" and "Farida is notified that the result is ready."
E3-30 · still present · sev 1 · "Version M" is still shown in the sidebar for all roles.
E3-31 · still present · sev 1 · Clicking the "Average" column header does nothing; no column is sortable.
E3-32 · fixed · sev 0 · Cancel with typed text now asks "Discard this question? What you typed will be lost." with "Keep editing" / "Discard".
E3-33 · partly fixed · sev 1 · The criterion placeholders are now generic ("e.g. Names the main idea", "one accepted word per line / same idea / other wording"). The marks fields still show a placeholder "2" that looks like a value.
E3-34 · still present · sev 2 · After "Send reply", Hamza's card shows "Answered · Your reply: Du warst nah dran!" with no edit or undo.
E3-35 · fixed · sev 0 · After scrolling down and switching role, Parent Home and Student Home open at the top: "Omar's learning" and "Hi Omar" are visible, and scrollY = 0 at 1280x800.
E3-36 · partly fixed · sev 1 · The parent panel now agrees with the page: "No new results. Feedback you haven't marked as read is on Teacher feedback." The teacher panel still has no mark-as-read, while the student panel has "Mark all as read".
E3-37 · partly fixed · sev 2 · The labels were softened: "Watch out for", "Your teacher will help with", "Help from your teacher". But the child still reads "Requires additional support in fractions" and "Incorrect comparison of fractions" on Home and on the result page, and notification categories are still "Additional Support" and "Learning Recommendation".
E3-38 · partly fixed · sev 1 · Assessment titles and dates now appear in many lists:
  - Teacher list: "E3 plant quiz · Science · Plants & Life Cycles · Sent Dec 3".
  - Student My results and Parent Home/Results: "Fractions check · Math: Fractions in Everyday Life · Shared Nov 10".

  Untitled items remain:
  - The student "To send" item "Math: Fractions in Everyday Life".
  - Parent Results lists "Plants & Life Cycles" twice.
E3-39 · fixed · sev 0 · Switching language now explains: "You changed the language, so the sample scan was taken away. Use the sample again to get one in the …"
E3-40 · partly fixed · sev 1 · The placeholder now fits ("I read the hint and tried…"). Get help still offers "Check your answer before you send it" for "E3 plant quiz", which was already sent.
E3-41 · fixed · sev 0 · "Leave without sending?" now makes "Keep writing" the dark primary button and "Leave anyway" the secondary one.
E3-42 · partly fixed · sev 1 · Parent Home headings are now scoped: "Topics to practise from this result", "Doing well (all results)", "Working on (all results)". But "Working on (all results)" still omits Comparing fractions, which Results lists under "Practising". Plant vocabulary is also still "Ms. Raghda is following up in class" on Home versus "Ms. Raghda chose this topic to practise" on Results.
E3-43 · still present · sev 2 · Q7 feedback still reads "Check this part of your answer again: the fraction with the bigger bottom number is chosen." Seen on student S6, next to the answer "2/5 is larger because 5 is bigger.", and on parent P3.
E3-44 · still present · sev 2 · A second click on "We practised this" changed "Practised 1× · last on Dec 3" to "Practised 2× · last on Dec 3", with no undo.
E3-45 · still present · sev 1 · The Deutsch text still mixes "Falten Sie…" with "Sucht gemeinsam…" / "Sprecht darüber…", and the headings and buttons stay English ("Comparing fractions", "We practised this").
E3-46 · fixed · sev 0 · At 1280x800 the review shows the answer card and "Mark and feedback" side by side, with the mark buttons 0–4 visible above the fold.
E3-47 · fixed · sev 0 · The upload text now reads "A photo or a PDF of your work · you can add more than one page" and "This is a practice version: the app doesn't read your photo…".
E3-48 · fixed · sev 0 · The form now marks "What feels confusing? (needed)" and shows "Write what feels confusing, then you can send it." until text is entered.

### Re-check counts

| Status | Count | Violations |
|---|---|---|
| Fixed | 23 | E3-04, 05, 06, 07, 08, 11, 13, 14, 17, 20, 21, 22, 23, 24, 26, 28, 32, 35, 39, 41, 46, 47, 48 |
| Partly fixed | 13 | E3-01, 02, 03, 09, 10, 16, 27, 33, 36, 37, 38, 40, 42 |
| Still present | 12 | E3-12, 15, 18, 19, 25, 29, 30, 31, 34, 43, 44, 45 |
| **Total** | **48** | |

Severity of the 25 open items (partly fixed or still present): 0 at sev 3 or 4, 10 at sev 2 (E3-01, 12, 15, 18, 19, 25, 34, 37, 43, 44) and 15 at sev 1.
