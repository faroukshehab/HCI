# Independent heuristic audit of Design A (three evaluators)

**What:** a blind Nielsen heuristic evaluation of `study/design-a` (commit `3d20527`, the Milestone 3 prototype, labelled Version K in the study), run exactly like the independent audit of Design B so the two can be compared.  
**Evaluators:** three new, separate AI-assistant subagents (EA1, EA2, EA3), none of whom took part in the Design B audit. None saw the others' results, the Design B changelog, the Design B audit or the Phase 2 evaluation of A. Each worked only through its own copy of A in its own browser origin and data (ports 8471–8473, one production build of `3d20527` copied three times), using Nielsen's ten heuristics with definitions and the same fixed list of 31 screens and states as for B. They are not human experts and share one underlying model; treat agreement between them as weaker evidence than agreement between independent people.  
**Viewports:** 1440×900 and 1280×800.  
**Date:** 12 December 2026.  
**Design A was not changed.** It is the baseline of the study, so nothing found here was fixed.

## Method for merging

- Each evaluator filled a matrix of 31 screens × H1–H10 with "OK" (with evidence), "violation" (element, description, severity 0–4) or "N/A" (with reason). No cell was left empty.
- **Matrix merge** (same rule as for B): a cell is a violation if any evaluator marked it so (severity = the highest); otherwise OK if any evaluator found it applied; otherwise N/A.
- The individual findings were not merged into a list of distinct problems (as was done for B, M01–M74), because nothing in A is fixed. The comparison with B therefore uses the merged matrix cells.

## Findings per evaluator

| Evaluator | Findings | Sev 4 | Sev 3 | Sev 2 | Sev 1 | H1 | H2 | H3 | H4 | H5 | H6 | H7 | H8 | H9 | H10 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| EA1 | 46 | 0 | 5 | 25 | 16 | 3 | 10 | 3 | 13 | 7 | 3 | 2 | 3 | 1 | 1 |
| EA2 | 54 | 0 | 5 | 30 | 19 | 7 | 9 | 5 | 13 | 9 | 4 | 1 | 4 | 1 | 1 |
| EA3 | 51 | 0 | 5 | 33 | 13 | 8 | 6 | 5 | 12 | 9 | 2 | 1 | 6 | 1 | 1 |
| **All** | 151 | 0 | 15 | 88 | 48 | | | | | | | | | | |

(Per-heuristic counts are each evaluator's own, with each finding under its main heuristic.)

## Merged matrix summary: Design A vs Design B (31 screens per heuristic)

Violation cells are counted by the highest severity in the cell. Design B figures are from its independent audit (`heuristic-audit-design-b-independent.md`): before its fixes M01–M74 and after the evaluators' re-check.

| Heuristic | A: OK / violation / N/A | A violation cells, sev 3 / 2 / 1 | B before fixes: OK / violation / N/A | B after fixes: OK / violation / N/A | B after fixes, sev 3 / 2 / 1 |
|---|---|---|---|---|---|
| H1 | 17 / 14 / 0 | 1 / 9 / 4 | 16 / 15 / 0 | 23 / 8 / 0 | 0 / 5 / 3 |
| H2 | 13 / 17 / 1 | 2 / 4 / 11 | 17 / 14 / 0 | 18 / 13 / 0 | 0 / 6 / 7 |
| H3 | 21 / 10 / 0 | 2 / 8 / 0 | 21 / 10 / 0 | 25 / 6 / 0 | 0 / 5 / 1 |
| H4 | 9 / 22 / 0 | 1 / 21 / 0 | 8 / 23 / 0 | 14 / 17 / 0 | 0 / 6 / 11 |
| H5 | 13 / 9 / 9 | 5 / 3 / 1 | 11 / 9 / 11 | 16 / 4 / 11 | 0 / 2 / 2 |
| H6 | 21 / 9 / 1 | 6 / 3 / 0 | 24 / 7 / 0 | 25 / 6 / 0 | 0 / 1 / 5 |
| H7 | 24 / 2 / 5 | 0 / 0 / 2 | 26 / 1 / 4 | 26 / 1 / 4 | 0 / 0 / 1 |
| H8 | 21 / 9 / 1 | 0 / 2 / 7 | 21 / 10 / 0 | 24 / 7 / 0 | 0 / 1 / 6 |
| H9 | 12 / 1 / 18 | 0 / 1 / 0 | 12 / 3 / 16 | 14 / 1 / 16 | 0 / 1 / 0 |
| H10 | 24 / 5 / 2 | 0 / 5 / 0 | 26 / 2 / 3 | 26 / 2 / 3 | 0 / 2 / 0 |
| **All 310 cells** | 175 / 98 / 37 | 17 / 56 / 25 | 182 / 94 / 34 | 211 / 65 / 34 | 0 / 29 / 36 |

No cell in A or B has a severity-4 violation.

## Merged matrix

Each cell: OK, N/A, or the highest severity with the IDs of every evaluator finding in that cell.

| Screen | H1 | H2 | H3 | H4 | H5 | H6 | H7 | H8 | H9 | H10 |
|---|---|---|---|---|---|---|---|---|---|---|
| G1 Sidebar, top bar, role switch | V2 (EA1-01, EA3-04) | OK | OK | V2 (EA1-02, EA2-23) | OK | OK | OK | V1 (EA1-45) | N/A | V2 (EA1-32, EA2-45) |
| G2 Notifications panel | V2 (EA3-02) | OK | V2 (EA1-03, EA3-01) | V2 (EA1-04, EA2-21, EA3-02) | OK | V2 (EA3-03) | OK | OK | N/A | N/A |
| G3 "How the demo works" | OK | OK | OK | OK | OK | OK | N/A | OK | N/A | V2 (EA1-32, EA2-45, EA3-50) |
| T1 Teacher Home | V2 (EA2-22) | OK | OK | V2 (EA1-02, EA3-05) | N/A | OK | OK | V1 (EA1-05, EA3-51) | N/A | V2 (EA1-32, EA2-45) |
| T2 Review submissions | V1 (EA2-14) | V1 (EA1-08, EA2-13, EA3-07) | OK | V2 (EA2-08) | OK | V3 (EA1-06, EA2-12, EA3-03) | OK | V1 (EA3-08) | OK | OK |
| T3 Review question view | V3 (EA1-09, EA2-03, EA3-09, EA3-11) | V2 (EA2-05, EA3-13) | OK | V2 (EA1-13, EA2-11, EA3-06, EA3-14) | V3 (EA1-10, EA1-11, EA1-12, EA2-01, EA2-02, EA3-10, EA3-12) | V3 (EA1-06) | OK | V2 (EA1-46, EA2-04, EA3-13) | OK | OK |
| T4 Review Summary | OK | V1 (EA1-15) | V2 (EA2-07) | V2 (EA1-13, EA2-08, EA3-14, EA3-16) | V3 (EA1-14, EA2-06, EA3-15) | OK | OK | V1 (EA1-45, EA3-17) | OK | OK |
| T5 Share dialog and after | V2 (EA2-09) | OK | OK | V2 (EA1-13, EA2-08, EA3-14) | OK | OK | N/A | OK | N/A | OK |
| T6 Reopen / correct | V1 (EA3-19) | OK | OK | V2 (EA1-16, EA2-10, EA2-11, EA3-18) | OK | OK | N/A | OK | N/A | OK |
| T7 Teacher upload dialog | V2 (EA2-17, EA3-20) | OK | V2 (EA2-16) | OK | V3 (EA2-15) | OK | V1 (EA1-17) | OK | OK | OK |
| T8 Students | OK | OK | OK | OK | N/A | OK | V1 (EA1-18, EA2-50, EA3-21) | OK | OK | OK |
| T9 Student profile | OK | V1 (EA2-51) | OK | V2 (EA1-19) | V1 (EA3-22) | OK | OK | OK | OK | OK |
| T10 Flagged students | OK | V1 (EA2-25) | OK | V2 (EA1-20, EA2-24, EA3-23) | N/A | OK | OK | OK | OK | OK |
| T11 Flag case | OK | V1 (EA2-53) | V2 (EA1-21, EA3-24) | V3 (EA1-22, EA2-26, EA2-27, EA3-23) | OK | OK | OK | V1 (EA2-52) | OK | OK |
| T12 Learning insights | OK | V2 (EA1-23, EA1-24, EA2-25) | OK | V2 (EA1-02, EA2-23, EA3-25) | N/A | OK | OK | OK | N/A | OK |
| T13 Create assessment | V2 (EA1-25, EA2-30) | V1 (EA2-36) | V3 (EA3-26) | V2 (EA2-31, EA2-54) | V3 (EA2-29, EA3-26, EA3-27) | OK | OK | OK | OK | OK |
| T14 Drafts and saved | OK | V1 (EA2-36) | V2 (EA1-26, EA2-32, EA3-28) | V2 (EA1-27, EA2-31, EA3-29) | OK | OK | OK | V1 (EA2-33, EA3-29) | N/A | OK |
| T15 My questions / Add a question | OK | V1 (EA1-29, EA3-31) | OK | V2 (EA1-30, EA2-31, EA3-30) | V2 (EA1-28, EA2-34, EA2-35, EA3-32) | OK | OK | V1 (EA2-33) | OK | OK |
| T16 Help requests | V2 (EA3-35) | V2 (EA1-31, EA2-20, EA3-33) | OK | OK | V2 (EA2-18, EA3-34) | V3 (EA1-06, EA2-19) | OK | OK | OK | OK |
| S1 Student Home | V1 (EA2-44) | V3 (EA1-33, EA2-28, EA3-36) | OK | OK | N/A | OK | OK | OK | N/A | V2 (EA1-32, EA2-45) |
| S2 My work | OK | OK | OK | OK | OK | V3 (EA1-07, EA2-37, EA3-37) | OK | OK | N/A | OK |
| S3 Send dialog step 1 | OK | V1 (EA1-35, EA2-40) | V2 (EA2-39) | V2 (EA3-38) | OK | V3 (EA1-07) | OK | V2 (EA2-41, EA3-39) | V2 (EA1-34, EA2-38, EA3-38) | OK |
| S4 Send dialog step 2 | OK | OK | OK | OK | OK | V3 (EA1-07) | N/A | OK | N/A | OK |
| S5 My results | V1 (EA2-44, EA3-43) | V1 (EA1-39) | OK | OK | N/A | OK | OK | OK | N/A | OK |
| S6 Result page | OK | V3 (EA1-33, EA1-38, EA2-28, EA3-36) | OK | V2 (EA2-11, EA3-06) | N/A | OK | OK | OK | OK | OK |
| S7 Get help | OK | V1 (EA3-42) | OK | V2 (EA1-36, EA3-41) | OK | V2 (EA2-37, EA2-43) | OK | OK | N/A | OK |
| S8 Leaving with unsent text | V2 (EA3-40) | N/A | V3 (EA1-37, EA3-40) | OK | V3 (EA1-37, EA2-42, EA3-40) | N/A | N/A | N/A | N/A | N/A |
| P1 Parent Home | V2 (EA3-44) | OK | OK | V2 (EA1-40, EA2-46, EA2-11, EA3-06, EA3-44) | N/A | OK | OK | OK | N/A | V2 (EA1-32) |
| P2 Parent Results | OK | OK | OK | V2 (EA1-41, EA2-47, EA3-45) | N/A | OK | OK | OK | N/A | OK |
| P3 Teacher feedback | OK | V2 (EA3-47) | V2 (EA1-43, EA3-46) | V2 (EA1-43, EA2-48, EA2-11) | OK | V2 (EA1-42) | OK | OK | N/A | OK |
| P4 Practise at home | OK | OK | V2 (EA1-44, EA2-49, EA3-48) | V2 (EA2-23, EA3-49) | V2 (EA1-44, EA3-48) | OK | OK | OK | N/A | OK |

## Appendix EA1: full report as written by the evaluator

### Evaluator EA1


Method: I worked only through the running app (tab "seed", http://localhost:8471). I used it at 1440x900 and at 1280x800, then reset the viewport to desktop. At 1280 I checked layout with document.documentElement.scrollWidth against innerWidth on 23 routes. No route overflowed horizontally. The smallest text was 12 px.

Flows I carried out:
- Teacher: replied to a help request; searched every review tab; reopened a shared result and cancelled the correction; corrected OCR text, verified it, changed a mark, confirmed a gap and shared Farida's result; uploaded work, including the empty-upload error; messaged a student; confirmed a flag, tried to dismiss it with no reason, recorded support and saved a note; went through every Learning insights tab; created, saved and assigned an assessment, using the duplicate warning; added, edited and cancelled a question.
- Student (Omar): sent the work and watched its status; used hints in English and German; left the help page with typed text; asked the teacher and saw the reply; opened a result.
- Parent: marked a result as read with a note; switched the activity language; clicked "We practised this".

#### Matrix

| Screen | H1 | H2 | H3 | H4 | H5 | H6 | H7 | H8 | H9 | H10 |
|---|---|---|---|---|---|---|---|---|---|---|
| G1 Sidebar, top bar, role switch | V2 — EA1-01 | OK — plain nav labels per role ("Review submissions", "My work", "Practise at home") | OK — role switch is one click and always visible; breadcrumbs "Home › …" | V2 — EA1-02 | N/A — no risky actions in the shell | OK — active page highlighted; breadcrumb trail; badge counts on nav items | OK — role switch and badges give direct entry points | V1 — EA1-45 | N/A — no errors produced by the shell | V2 — EA1-32 |
| G2 Notifications panel (all roles) | OK — bell shows "6 new" / "4 new"; unread dots; parent sees "You're all caught up." | OK — "Needs your attention", "Updates about Omar", "Your notifications" suit each role | V2 — EA1-03 | V1 — EA1-04 | N/A — read-state only | OK — every item names student · assessment · date | OK — clicking an item jumps straight to it (help request opened /teacher/help) | OK — short items, compact list | N/A — no error states | N/A — panel is self-explanatory |
| G3 "How the demo works" dialog | OK — states "simulated OCR and grading. No work is sent to an AI service." | OK — four short plain sections (Student work, AI suggestions, Teacher decisions, Sharing) | OK — close X and "Got it" | OK — same modal pattern as other dialogs | OK — reset hidden in a collapsed section behind a separate "Reset demo data…" button | OK — explains what the simulated parts are | N/A — informational | OK — short, collapsible extras | N/A | V2 — EA1-32 |
| T1 Teacher home | OK — "Next up: Farida Mansour · Check scanned text" plus Recent activity | OK — teacher wording ("8 to review", "2 waiting for a reply") | OK — every card navigates and the sidebar is always there | V2 — EA1-02 | N/A | OK — summary cards show counts for every area | OK — "Continue review" goes directly to the next item | V1 — EA1-05 | N/A | V2 — EA1-32 |
| T2 Review submissions list | OK — status chips "Check scanned text", "Flag to decide", "Reading scan" | V1 — EA1-08 | OK — "Clear search" and X in the search box; tabs switch freely | OK — tab pattern consistent | N/A — list only | V3 — EA1-06 | OK — search, "Show" filter, tab counts | OK — clean rows; no overflow at either width | OK — "No matches for "Farida" here. … Also matching: 1 in To review, 2 in Shared"; empty tab "Nothing is ready to share yet." | OK — inline hint "Shared results are read-only. Open one to reopen it for a correction." |
| T3 Review — question view | V2 — EA1-09 | OK — "Text is correct · verify", "Why the AI suggests 4" (Credited / Missing / Incorrect) | OK — "Re-run simulated AI grade", "Use AI mark (4)", "Verified · verify again", "Mark changes" log | V2 — EA1-13 | V3 — EA1-10, EA1-11, EA1-12 | V3 — EA1-06 | OK — J/K/S shortcuts, with a "?" panel that lists them | V1 — EA1-46 | OK — "Uncertain text The scan is unsure about: h0urs. Compare with the original work, correct the text, then verify it." | OK — Keyboard shortcuts panel; marking guide expandable |
| T4 Review — Summary | OK — "Before you can share: 1 to do" checklist; "Nothing is visible to Farida until you confirm sharing." | V1 — EA1-15 | OK — Confirm gap / Dismiss can be changed until sharing | V2 — EA1-13 | V2 — EA1-14 | OK — table of Q1–Q3 with marks "3 / 4 (AI 4)" | OK — "Suggest wording" for the personal message | V1 — EA1-45 | OK — "Finish the items in step 1 to share." | OK — "Suggest wording uses your marks, not AI; edit it before saving." |
| T5 Share dialog and state after sharing | OK — toast "Results published for Farida Mansour. Farida has been notified."; row moves to Shared (38→39) | OK — "Farida will see: Score, Marks, Feedback, Topics to practise…" | OK — Cancel; "You can reopen and correct this result later." | V2 — EA1-13 | OK — preview lists exactly what is shared, incl. "Personal message: none" | OK — full summary inside dialog | N/A — single deliberate action | OK — compact list | N/A | OK — explains that AI suggestions are never shown to them |
| T6 Reopen / correct shared result | OK — banner "Reopened 12/12/2026 — "Q2 feedback typo". Hidden from Nour until you share it again." | OK — "Put back the shared version" | OK — "Cancel correction" restores what Nour saw | V2 — EA1-16 | OK — both reopening and cancelling ask for confirmation | OK — reason shown in banner | N/A | OK | N/A | OK — dialog explains consequences |
| T7 Upload student work dialog | OK — toast "Work uploaded… The simulated scan is reading it"; row shows "Reading scan" | OK — "Choose scans or photos · PDF, JPG or PNG" (fine for teachers) | OK — Cancel | OK — same dialog pattern as student send-work | OK — upload blocked until a file is chosen | OK — student/assessment/language visible together | V1 — EA1-17 | OK — compact dialog | OK — "Choose the scanned pages first, or use a sample (demo)." | OK — demo note explains what happens |
| T8 Students list | OK — Status column "Check scanned text" / "Up to date" | OK — Shared / Average / Status | OK — "Clear search" | OK | N/A | OK — action button per row ("Review" / "View latest") | V1 — EA1-18 | OK — readable table at both widths | OK — "No students match "Xavier"." + Clear search | N/A — self-explanatory |
| T9 Student profile incl. Send a message | OK — "Sending…", toast "Feedback sent to Omar Hassan.", history "Not read yet" | OK — "Omar sees this in their notifications. Keep it short and kind." | OK — "Back to students"; message panel collapsible | V2 — EA1-19 | OK — empty message blocked | OK — waiting work, results per subject, help history all on one page | OK — "Review" button for waiting work; "Open in Flagged students" | OK | OK — "Write a message for Omar first." | N/A |
| T10 Flagged students list | OK — summary tiles (2 High priority, 1 Needs attention…) | OK — "A flag is not a diagnosis, and you decide every step." | OK — "All" chip resets the filter | V2 — EA1-20 | N/A | OK — each row says why ("Low marks in 2 of the last 3 results") | OK — filter chips; "Waiting for your review" with Review buttons | OK | OK — empty filter "No students in this group." | OK — "These results aren't shared yet, so they don't count…" |
| T11 Flag case page | OK — toasts "Flag confirmed…", "Support recorded…", "Note saved. Only you can see it." | OK — "Why Farida is flagged", "Support given and what changed" | V2 — EA1-21 | V1 — EA1-22 | OK — dismissing requires a reason | OK — reasons, topics, results and wrong ideas on one page | OK — "Record as support" from Suggested actions pre-fills | OK | OK — "Give a reason for dismissing the flag." / "Describe the support you gave." | OK — "Later shared results in this topic are compared with the ones before this date." |
| T12 Learning insights (all tabs) | OK — "18 of 18 students have shared results · class average 75%" | V2 — EA1-23, EA1-24 | OK — tabs freely switchable | V2 — EA1-02 | N/A | OK — names listed with each gap ("7 (Omar, Youssef, …)") | OK — "Assign practice" links, Profile/Evidence links | OK — tables readable at 1280 | N/A | OK — footnotes explain rules ("Trend compares the earlier half…") |
| T13 Create assessment — Create tab | V2 — EA1-25 | OK — Details / Questions / Review and assign | OK — ✕ remove, ↑↓ reorder in "Your assessment" | OK | OK — duplicate warning then "Save anyway"; "Assign "Plant quiz Dec" to 2 students?" confirmation | OK — live side panel "2 questions · 8 marks" | OK — "Select everyone not assigned"; difficulty balance target | OK | OK — "Add a title in step 1 to continue." | OK — "Build it, check the balance if you like, then save a draft or assign it." |
| T14 Drafts and saved tab | OK — toast "Draft saved. You'll find it under Drafts and saved." | OK | V2 — EA1-26 | V1 — EA1-27 | N/A | OK — each row lists unit, questions, marks, students assigned | OK — "Reuse" opens a copy | OK | N/A | N/A |
| T15 My questions and "Add a question" editor | OK — live "6 to fix" / "3 to fix" checklist | V1 — EA1-29 | OK — Cancel; Save as draft | V1 — EA1-30 | V2 — EA1-28 | OK — checklist lists every missing piece | OK — Duplicate; "Test the marking" box | OK | OK — "The criteria add up to 7 marks, but the question is worth 4." | OK — rules explained under Marking criteria |
| T16 Help requests | OK — "2 waiting for your reply", toast "Reply sent to Hamza Fouad. They have been notified.", Answered (2) | V2 — EA1-31 | OK — quick replies only fill the box and can be edited before sending | OK | OK — "Send reply" disabled until text exists | V3 — EA1-06 | OK — quick-reply chips | OK | N/A | N/A |
| S1 Student home | OK — "Your teacher shared a new result · See it" | V3 — EA1-33 | OK | OK | N/A | OK — latest grade, work to send, help in cards | OK — "Practise with hints" shortcut | OK — few large cards | N/A | V2 — EA1-32 |
| S2 My work (to send / sent) | OK — "Sent ✓ · reading your work" then "Sent ✓ · waiting for your teacher" | OK — "Send my work", "Results are ready" | N/A — nothing to undo on the list itself | OK | OK — sent items lose the Send button | V3 — EA1-07 | OK — "See my results" straight from the list | OK | N/A | OK — "Your teacher checks it before you see your marks." |
| S3 Send-work step 1 | OK — "Step 1 of 2", "How sure were you? 0 of 2" | V1 — EA1-35 | OK — close X (Escape also closes) | OK — emoji rating buttons consistent | OK — Next disabled until complete | V3 — EA1-07 | OK — "Use a sample exam (demo)" | OK — fits at 1280x800 | V2 — EA1-34 | OK — demo note at the bottom |
| S4 Send-work step 2 and success | OK — toast "Your work was sent to your teacher." and new status card | OK — "Send this to Ms. Raghda?", "What happens next" | OK — "Go back and change" and "Cancel" | OK | OK — warns "After you send it, you can't change it or send it again." | V3 — EA1-07 | N/A | OK | N/A | OK — "What happens next" box |
| S5 My results list | OK — "New" chip on latest result | V1 — EA1-39 | OK | OK | N/A | OK — score ring, unit, shared date on each row | OK | OK | N/A | N/A |
| S6 One result page | OK — "Checked by your teacher", "18 / 25 marks" | V3 — EA1-33, EA1-38 | OK — "Back to my results" | OK | N/A | OK — own answer, mark and "Next step" per question | OK — "Get help with this question" | OK | OK — "Next step: Careful: a bigger bottom number means more pieces…" | OK — "Something to work on" explained kindly |
| S7 Get help | OK — "Waiting for your teacher" then "Your teacher replied" | OK — "A tiny clue to get you started", "Opens after the step before." | OK — Cancel in Ask my teacher; "Ask another question" | V2 — EA1-36 | OK — "Send to my teacher" disabled until "What feels confusing?" filled | OK — earlier hints stay visible; history under "Help on other questions" | OK — stepwise hints | OK | N/A | OK — steps listed 1–4 with what each gives |
| S8 Leaving a page with unsent typed text | N/A — no state shown | N/A | V3 — EA1-37 | N/A | V3 — EA1-37 | N/A | N/A | N/A | N/A — no message at all (see EA1-37) | N/A |
| P1 Parent home | OK — "Latest result · Shared 11/10/2026" | OK — "Doing well" / "Working on" | OK | V2 — EA1-40 | N/A | OK — glance panel | OK — "View feedback", "Progress by subject" | OK | N/A | V2 — EA1-32 |
| P2 Parent results | OK — per-subject trend chip and chart | OK — "Practising", "Doing well" | OK | V1 — EA1-41 | N/A | OK — topics and results per subject | OK — "Feedback" link per result | OK | N/A | N/A |
| P3 Teacher feedback (read, note) | OK — "You marked this as read on 12/12/2026. Your note: …" + toast | OK — "We've read this", "Add a short note" | V1 — EA1-43 | V1 — EA1-43 | N/A | V2 — EA1-42 | OK — one card per result | OK | N/A | OK — "Optional. Ms. Raghda can see that you read it." |
| P4 Practise at home | OK — "Practised 1× · last on Dec 12", toast "Nice! Practice noted." | OK — language switch to Deutsch translates the activity steps | V2 — EA1-44 | OK | V2 — EA1-44 | OK — "You need:" + numbered steps | OK — activities pre-chosen | OK | N/A | OK — concrete numbered steps |

#### Violations

1. **EA1-01**
   - Screen: G1 (seen on T10, T12, S5, P4).
   - Heuristic: H1.
   - Element: the page scroll position when you move between sidebar pages.
   - What happens: a new page opens at the scroll position of the previous page. Flagged students opened with its title and intro cut off at the top; Learning insights opened at "Students requiring attention"; My results opened mid-chart; Practise at home opened mid-activity.
   - Why it violates: after navigating, users cannot see which page they are on or where it starts.
   - Severity: 2.
   - Viewport: 1440.

2. **EA1-02**
   - Screen: G1, T1, T12.
   - Heuristic: H4.
   - Element: counts and badges for the same area.
   - What happens: at the start, the Home card said "Flagged students 2 high priority", the sidebar had no badge, and the page said "Open 3". Later the sidebar badge showed "1". The Home card says "Learning insights 23 decisions pending" (later "25"), but the page only says "4 flags on individual results still need your decision".
   - Why it violates: the numbers disagree, so the teacher cannot trust them.
   - Severity: 2.
   - Viewport: 1440, 1280.

3. **EA1-03**
   - Screen: G2 (teacher).
   - Heuristic: H3.
   - Element: the "Needs your attention" panel.
   - What happens: Escape does not close the panel, and neither does clicking elsewhere on the page. Only clicking the bell again closes it. While open, it covers the "Continue review" button and the Help requests and Learning insights cards.
   - Why it violates: there is no easy exit.
   - Severity: 2.
   - Viewport: 1440.

4. **EA1-04**
   - Screen: G2.
   - Heuristic: H4.
   - Element: the controls in the notification panel.
   - What happens: the student panel has "Mark all as read" and a "Mark as read" button on each item. The teacher panel has neither. The teacher's badge only drops once the underlying task is done.
   - Why it violates: the same component behaves differently from role to role.
   - Severity: 1.
   - Viewport: 1440.

5. **EA1-05**
   - Screen: T1.
   - Heuristic: H8.
   - Element: the six quick cards on the teacher home.
   - What happens: at 1280 the cards wrap into five plus one, leaving "Learning insights" alone on a second row. This pushes "Recent activity" below the fold.
   - Why it violates: an unbalanced layout with less useful content visible.
   - Severity: 1.
   - Viewport: 1280.

6. **EA1-06**
   - Screen: T2, T3, T16.
   - Heuristic: H6.
   - Element: how a submission is identified.
   - What happens: rows, the review header and help cards show only the unit ("Omar Hassan · Science · Plants & Life Cycles"). They never show the assessment title. After I assigned "Plant quiz Dec", the To review list had two identical "Omar Hassan · Science · Plants & Life Cycles" rows. The help card "Name two parts of a plant…" does not say which assessment it belongs to.
   - Why it violates: the teacher has to remember or guess which piece of work is which.
   - Severity: 3.
   - Viewport: 1440, 1280.

7. **EA1-07**
   - Screen: S2, S3, S4.
   - Heuristic: H6.
   - Element: assessment cards and the Assessment dropdown.
   - What happens: My work showed two identical cards, "Science: Plants & Life Cycles · Due Tue, Dec 15, 2026 · 2 questions". In the dialog the dropdown is cut off ("Science: Plants & Life Cycles (I…"). Step 2 says only "Assessment: Science: Plants & Life Cycles".
   - Why it violates: a 9-year-old cannot tell which test they are sending, and sending is irreversible.
   - Severity: 3.
   - Viewport: 1440, 1280.

8. **EA1-08**
   - Screen: T2.
   - Heuristic: H2.
   - Element: the right-hand column, "Draft 50%" / "Shared 38%".
   - What happens: "Draft 17%" does not make clear whether it is progress or a provisional score. Shared rows also repeat a "Shared" chip next to "Shared 38%".
   - Why it violates: unclear wording and redundant labels.
   - Severity: 1.
   - Viewport: 1440.

9. **EA1-09**
   - Screen: T3.
   - Heuristic: H1.
   - Element: the "Save correction & verify" button, which appears after you edit the extracted text.
   - What happens: after clicking it, the toast says "Text saved and the AI suggestion re-run". The answer still reads "Not verified yet" and "0 of 3 answers checked", and the button changes back to "Text is correct · verify", so a second click is needed.
   - Why it violates: the label promises an action that does not happen.
   - Severity: 2.
   - Viewport: 1440.

10. **EA1-10**
    - Screen: T3 (consequence seen in T5).
    - Heuristic: H5.
    - Element: the "Text is correct · verify" button.
    - What happens: verifying the scanned text also sets the mark to "Approved by you" and the feedback to "Approved by you". The "Agree with the AI suggestion? Accept 4 / 4" prompt disappears. The share dialog later reports "Marks: all 3 approved by you … Feedback: 3 comments, all as suggested by the AI", although I never chose a mark on Q1 or Q3.
    - Why it violates: one click about the text silently approves the AI grade. This encourages rubber-stamping.
    - Severity: 3.
    - Viewport: 1440.

11. **EA1-11**
    - Screen: T3.
    - Heuristic: H5.
    - Element: verifying with an uncertain word still in the text.
    - What happens: Q3 showed "Unsure about h0urs. Compare with the original." I clicked "Text is correct · verify" without fixing it. The text was accepted ("Text saved and verified.") and the warning stayed on screen.
    - Why it violates: there is no check or confirmation for a known likely OCR error.
    - Severity: 2.
    - Viewport: 1440.

12. **EA1-12**
    - Screen: T3.
    - Heuristic: H5.
    - Element: the feedback box after a mark change.
    - What happens: I changed Q2 from the AI's 4/4 to 3/4. The feedback still says "You explained how bars make category comparisons visible." Nothing prompts the teacher to revisit it, and it is shared as is.
    - Why it violates: the mark and the comment can contradict each other.
    - Severity: 2.
    - Viewport: 1440.

13. **EA1-13**
    - Screen: T3, T4, T5.
    - Heuristic: H4.
    - Element: words for the same actions.
    - What happens: the header button says "Approve & publish", the summary button "Review and publish", the dialog "Share results", the reopened state "Share corrected result", and the toast "Results published". Progress uses "0 of 3 answers checked", "0 of 3 answers verified", "Not checked" and "1 to check" side by side.
    - Why it violates: the user has to wonder whether these words mean the same thing.
    - Severity: 2.
    - Viewport: 1440.

14. **EA1-14**
    - Screen: T4.
    - Heuristic: H5.
    - Element: "Personal message for Farida".
    - What happens: I used "Suggest wording", left the text in the box without clicking "Save message", and pressed "Review and publish". The dialog listed "Personal message: none". There was no warning about the unsaved text.
    - Why it violates: typed work is silently dropped. Only a careful reader of the dialog notices.
    - Severity: 2.
    - Viewport: 1440.

15. **EA1-15**
    - Screen: T4.
    - Heuristic: H2.
    - Element: the checklist item "Choose changed marks · 0 left".
    - What happens: the item is internal jargon; its meaning is unclear.
    - Severity: 1.
    - Viewport: 1440.

16. **EA1-16**
    - Screen: T6.
    - Heuristic: H4.
    - Element: the dialog "Cancel this correction?".
    - What happens: the buttons are "Cancel" and "Put back the shared version". "Cancel" here means "keep correcting", which is the opposite of the title's "Cancel".
    - Why it violates: an ambiguous exit label in a dialog that can discard work.
    - Severity: 2.
    - Viewport: 1440.

17. **EA1-17**
    - Screen: T7.
    - Heuristic: H7.
    - Element: the Student dropdown in "Upload a student's work".
    - What happens: the list of 16 names is not alphabetical (Omar Hassan, Lina Adel, Youssef Ali, Mariam Samir…). Once a file or sample is chosen there is no way to remove it except cancelling.
    - Why it violates: finding a name is slow.
    - Severity: 1.
    - Viewport: 1440.

18. **EA1-18**
    - Screen: T8.
    - Heuristic: H7.
    - Element: the Students table.
    - What happens: columns cannot be sorted, and the order is neither alphabetical nor by status.
    - Why it violates: expert users cannot get to students needing attention quickly.
    - Severity: 1.
    - Viewport: 1440.

19. **EA1-19**
    - Screen: T9.
    - Heuristic: H4.
    - Element: the Support panel on Omar's profile.
    - What happens: it lists "Weakest topics: Comparing fractions 33%, Plant vocabulary 75%, Adding fractions 25%", which is not in order. Comparing fractions is 33% here but "Comparing fractions (20%)" in the Math section. A 75% topic is headed "Repeated gap".
    - Why it violates: inconsistent figures and ordering.
    - Severity: 2.
    - Viewport: 1440.

20. **EA1-20**
    - Screen: T10.
    - Heuristic: H4.
    - Element: status vocabularies.
    - What happens: the tiles use High priority / Needs attention / Monitoring / Improving. The filter chips use Open / New / Reviewed / Support given / Improving / Resolved / Dismissed. "Improving" appears in both. "Confirm flag" turns the case into "Reviewed by you", and the Reviewed chip then shows 0.
    - Why it violates: two overlapping systems for the same object.
    - Severity: 2.
    - Viewport: 1440.

21. **EA1-21**
    - Screen: T11.
    - Heuristic: H3.
    - Element: confirming a flag, recorded support, and notes.
    - What happens: after "Confirm flag" there is no way to undo it. The entry "Targeted practice · Comparing fractions · Dec 12" and the note "Check in with parent next week." have no edit or delete control.
    - Why it violates: mistakes cannot be reversed.
    - Severity: 2.
    - Viewport: 1440.

22. **EA1-22**
    - Screen: T11.
    - Heuristic: H4.
    - Element: how empty fields are validated.
    - What happens: "Save note" is disabled while empty. "Dismiss flag", "Save support" and "Send to Omar" stay enabled and show an inline error instead.
    - Why it violates: two patterns for the same situation.
    - Severity: 1.
    - Viewport: 1440.

23. **EA1-23**
    - Screen: T12 (Students tab).
    - Heuristic: H2.
    - Element: the "No concern" label.
    - What happens: Hamza Fouad has a "17% average" and Youssef Ali "25% average", and Yassin Adel is "-58 points since the first". All three are labelled "No concern".
    - Why it violates: a teacher reads "No concern" literally. The rule behind it ("one low result never flags") is not shown here.
    - Severity: 2.
    - Viewport: 1440.

24. **EA1-24**
    - Screen: T12 (Overview).
    - Heuristic: H2.
    - Element: "Common learning gaps".
    - What happens: the subtitle says "Topics where most students are below 60% or flagged", but the rows show 4–7 of 18 students. One row is "Fraction models" with an 83% class average. "Adding fractions" (44%, the lowest in the Topics tab) is left out.
    - Why it violates: the description does not match the data.
    - Severity: 2.
    - Viewport: 1440.

25. **EA1-25**
    - Screen: T13.
    - Heuristic: H1.
    - Element: the assign step.
    - What happens: the confirmation "Assign "Plant quiz Dec" to 2 students? … Cancel / Yes, assign" opens inline below the fold, so you have to scroll to see it. I left "Due date (optional)" empty and the confirmation mentioned no date, yet the students then saw "Due Tue, Dec 15, 2026".
    - Why it violates: hidden feedback, and the system applied a due date the teacher was not told about.
    - Severity: 2.
    - Viewport: 1440.

26. **EA1-26**
    - Screen: T14.
    - Heuristic: H3.
    - Element: "Drafts and saved".
    - What happens: the only actions are "Preview as student", "Reuse" and "Assign". You cannot edit a saved draft in place or delete or archive one. Drafts and assigned templates look the same.
    - Why it violates: no way out of an unwanted draft; the list only grows.
    - Severity: 2.
    - Viewport: 1440.

27. **EA1-27**
    - Screen: T14, T15.
    - Heuristic: H4.
    - Element: the layout of the Create assessment tabs.
    - What happens: the Create tab is full width with the subtitle "Build it, check the balance…". The Drafts and saved and My questions tabs jump to a narrower centred column and the subtitle disappears.
    - Why it violates: the layout is inconsistent within one page.
    - Severity: 1.
    - Viewport: 1440.

28. **EA1-28**
    - Screen: T15.
    - Heuristic: H5.
    - Element: "Cancel" in "Edit question".
    - What happens: I typed an expected answer, criterion text and accepted words and changed the marks. Pressing Cancel discarded everything with no confirmation.
    - Why it violates: work is easily lost.
    - Severity: 2.
    - Viewport: 1440.

29. **EA1-29**
    - Screen: T15.
    - Heuristic: H2.
    - Element: the marking-criteria help text and placeholders.
    - What happens: the instructions are dense and technical ("put alternatives on one line with " / " (spaces around the slash)… "not …" in the answer is not credited"). A plant question shows weather placeholders ("Names the tool", "thermometer / temperature / degrees"). The list says "1 marks".
    - Why it violates: irrelevant examples and awkward wording.
    - Severity: 1.
    - Viewport: 1440.

30. **EA1-30**
    - Screen: T15.
    - Heuristic: H4.
    - Element: the "Delete this question?" dialog.
    - What happens: the destructive "Delete question" button uses the same purple primary style as harmless primary actions, even though the text says "This can't be undone."
    - Why it violates: it breaks the platform convention that destructive buttons look different.
    - Severity: 1.
    - Viewport: 1440.

31. **EA1-31**
    - Screen: T16.
    - Heuristic: H2.
    - Element: help requests from German-language students.
    - What happens: Hamza's and Salma's cards show only German ("Beschreibe, wie Wasser aus einer Pfütze…", "Ich habe den Hinweis gelesen…"), and the quick replies are German ("Du warst nah dran!"). The rest of the teacher's UI is English and there is no translation.
    - Why it violates: the teacher may not be able to read the request or check a canned reply.
    - Severity: 2.
    - Viewport: 1440, 1280.

32. **EA1-32**
    - Screen: G3 (and every role's home).
    - Heuristic: H10.
    - Element: help.
    - What happens: the only help entry is "How the demo works", which explains the simulation. There is no task help: how to review and share, what a flag means, how a child sends work, what "Practising" means for a parent.
    - Why it violates: help is not focused on the user's task.
    - Severity: 2.
    - Viewport: 1440.

33. **EA1-33**
    - Screen: S1, S6.
    - Heuristic: H2.
    - Element: "Extra help" and "A mistake to watch".
    - What happens: the 9-year-old sees "Extra help: Requires additional support in fractions" and "A mistake to watch: Incorrect comparison of fractions", and the result page repeats "Requires additional support in fractions." This is clinical adult wording. It also contradicts the teacher-side promise "Flags, notes and analysis stay with you."
    - Why it violates: it does not speak the child's language, and it can be discouraging.
    - Severity: 3.
    - Viewport: 1440.

34. **EA1-34**
    - Screen: S3.
    - Heuristic: H9.
    - Element: the disabled "Next →" button.
    - What happens: after rating both questions ("2 of 2"), Next stays disabled and nothing says that a photo is still missing. No wrong-file message could be triggered because Next is simply inert.
    - Why it violates: a child cannot tell why they are stuck.
    - Severity: 2.
    - Viewport: 1440, 1280.

35. **EA1-35**
    - Screen: S3.
    - Heuristic: H2.
    - Element: the upload hint.
    - What happens: "PDF, JPG or PNG · up to 20 MB each · several pages are fine" is technical jargon for 9-year-olds.
    - Severity: 1.
    - Viewport: 1440.

36. **EA1-36**
    - Screen: S7.
    - Heuristic: H4.
    - Element: the Language switch in Get help.
    - What happens: after switching to German, the question becomes German but the small hint already shown stays English. Later hints come in German, while labels such as "Did this help?" and "Small hint" stay English. When I came back to the page, the language had reset to English but the German hints remained.
    - Why it violates: the child sees a mixed-language page.
    - Severity: 2.
    - Viewport: 1440.

37. **EA1-37**
    - Screen: S8 (Get help → Ask my teacher).
    - Heuristic: H5 (also H3).
    - Element: leaving the page with unsent text.
    - What happens: I typed "I read the hint but I still do not get roots." in "What I already tried", then clicked "My results" in the sidebar. There was no warning. Coming back, the form was closed and the text was gone.
    - Why it violates: a child's typed message is lost silently, with no warning and no recovery.
    - Severity: 3.
    - Viewport: 1440.

38. **EA1-38**
    - Screen: S6.
    - Heuristic: H2.
    - Element: how marks are shown next to fraction questions.
    - What happens: "Which is larger, 1/2 or 1/4? Explain why." shows the mark "1 / 4" beside it, and "Which fraction is larger: 2/3 or 2/5?" shows "0 / 1".
    - Why it violates: in a fractions test, a mark written as "1 / 4" looks like an answer or a fraction.
    - Severity: 2.
    - Viewport: 1440.

39. **EA1-39**
    - Screen: S5.
    - Heuristic: H2.
    - Element: the "How you're doing" chart.
    - What happens: Science and Math results are drawn as one sequence (Science 88, Science 88, Math 88, Science 83, Math 72).
    - Why it violates: it suggests one trend across unrelated subjects. The parent view separates subjects correctly.
    - Severity: 1.
    - Viewport: 1440.

40. **EA1-40**
    - Screen: P1.
    - Heuristic: H4.
    - Element: "At a glance → Working on".
    - What happens: it lists Plant vocabulary, Weather observations and Adding fractions. It leaves out Comparing fractions, which Results lists under "Practising", Practise at home lists first with "Ms. Raghda is following up in class", and the child is shown as "A mistake to watch".
    - Why it violates: the summary contradicts the detail pages.
    - Severity: 2.
    - Viewport: 1440.

41. **EA1-41**
    - Screen: P2.
    - Heuristic: H4.
    - Element: the trend chip "-5 points since Sep 23" (and "-16 points since Oct 29").
    - What happens: a decline is shown with an up-right trending arrow icon.
    - Why it violates: the icon contradicts the text.
    - Severity: 1.
    - Viewport: 1440.

42. **EA1-42**
    - Screen: P3.
    - Heuristic: H6.
    - Element: the per-question feedback.
    - What happens: the parent sees comments such as "Check this part of your answer again: the fraction with the bigger bottom number is chosen." but never sees Omar's answer.
    - Why it violates: the parent has to guess what the comment refers to.
    - Severity: 2.
    - Viewport: 1440.

43. **EA1-43**
    - Screen: P3.
    - Heuristic: H4 (also H3).
    - Element: the note flow.
    - What happens: "Add a short note" opens a box whose only submit button is "Mark as read". It is not labelled as sending the note, although the toast says "Your note was sent to Ms. Raghda." After that there is no way to edit the note or undo the read state.
    - Severity: 1.
    - Viewport: 1440.

44. **EA1-44**
    - Screen: P4.
    - Heuristic: H5 (also H3).
    - Element: "We practised this".
    - What happens: each click adds a practice session. A second click went from "Practised 1×" to "Practised 2×". There is no undo or confirmation.
    - Why it violates: accidental double clicks inflate the data the teacher sees.
    - Severity: 2.
    - Viewport: 1440.

45. **EA1-45**
    - Screen: G1 (seen on T4 and T2).
    - Heuristic: H8.
    - Element: toasts.
    - What happens: the bottom-right toast covers controls and content. "Learning gap confirmed…" covered the "Save message" button. "Correction cancelled…" covered the last row's "Draft 75%".
    - Severity: 1.
    - Viewport: 1440.

46. **EA1-46**
    - Screen: T3.
    - Heuristic: H8.
    - Element: the AI suggestion box and page header.
    - What happens: at 1280 the box wraps "AI suggests 4 / 4" onto separate lines ("4 /" then "4"). The subtitle wraps to "Science: Plants & Life Cycles · English · / Uploaded 12/12/2026".
    - Why it violates: a cramped, harder-to-scan layout.
    - Severity: 1.
    - Viewport: 1280.

#### Counts

Each violation is counted once, under its primary heuristic.

By heuristic:

| Heuristic | Count | Violations |
|---|---|---|
| H1 | 3 | 01, 09, 25 |
| H2 | 10 | 08, 15, 23, 24, 29, 31, 33, 35, 38, 39 |
| H3 | 3 | 21, 26, 03 |
| H4 | 13 | 02, 04, 13, 16, 19, 20, 22, 27, 30, 36, 40, 41, 43 |
| H5 | 7 | 10, 11, 12, 14, 28, 37, 44 |
| H6 | 3 | 06, 07, 42 |
| H7 | 2 | 17, 18 |
| H8 | 3 | 05, 45, 46 |
| H9 | 1 | 34 |
| H10 | 1 | 32 |
| **Total** | **46** | |

By severity:

| Severity | Count | Violations |
|---|---|---|
| 4 | 0 | |
| 3 | 5 | 06, 07, 10, 33, 37 |
| 2 | 25 | 01, 02, 03, 09, 11, 12, 13, 14, 16, 19, 20, 21, 23, 24, 25, 26, 28, 31, 32, 34, 36, 38, 40, 42, 44 |
| 1 | 16 | 04, 05, 08, 15, 17, 18, 22, 27, 29, 30, 35, 39, 41, 43, 45, 46 |
| 0 | 0 | |

## Appendix EA2: full report as written by the evaluator

### Evaluator EA2


I ran every flow for real in the app copy at http://localhost:8472 (tab-1), checking each screen at 1440×900 and 1280×800. The flows:

- **Teacher:** reviewed and shared Farida's result, reopened and corrected it, uploaded work, replied to a help request, created and assigned an assessment, recorded support, added a note, confirmed a flag and sent messages.
- **Student (Omar):** sent work, asked for help and used the hint ladder.
- **Parent (Nadia):** read the feedback, added a note, practised an activity and switched the activity language.

Unless a finding names a single viewport, I saw it at both.

#### Matrix

| Screen | H1 | H2 | H3 | H4 | H5 | H6 | H7 | H8 | H9 | H10 |
|---|---|---|---|---|---|---|---|---|---|---|
| G1 Sidebar, top bar, role switch | OK — active item highlighted, breadcrumb "Home › Review submissions", count badges (8, 2) | OK — plain labels "Review submissions", "My work", "Practise at home" | OK — breadcrumbs and back arrow; role switch is one click either way | V2 — EA2-23 | OK — navigation and role switch change no data | OK — every section visible with icon and label; "View as" always visible | OK — one-click access to every section from any page | OK — short, clean sidebar, same on all roles | N/A — navigation has no error states | V2 — EA2-45 |
| G2 Notifications panel | OK — "Notifications, 6 new" badge; unread dots in student panel | OK — "Hamza Fouad asked for help · Waiting for your reply" | OK — Escape closes the panel; items open the related page | V2 — EA2-21 | N/A — panel has no destructive actions | OK — each item shows name, assessment and date | OK — item jumps straight to the request (help notification → Help requests) | OK — compact list; student panel scrolls internally | N/A — no error states | N/A — list is self-explanatory |
| G3 "How the demo works" | OK — states what is simulated ("No work is sent to an AI service") | OK — plain sentences per topic | OK — ×, "Got it", Escape | OK — standard modal | OK — reset is hidden in a collapsed section behind "Reset demo data…" | OK — four labelled sections | N/A — informational | OK — short sections, collapsed extras | N/A — no errors | V2 — EA2-45 |
| T1 Home | V2 — EA2-22 | OK — "NEXT UP Farida Mansour · Check scanned text" | OK — cards and breadcrumbs lead back | OK — card counts match sidebar badges (8 to review / 8) | N/A — no data-changing actions | OK — recent activity list with dates | OK — "Continue review" opens the next item directly | OK — six cards plus activity list, clear hierarchy | N/A — no errors | V2 — EA2-45 |
| T2 Review submissions list | V1 — EA2-14 | V1 — EA2-13 | OK — "Clear search", tabs, Show filter | V2 — EA2-08 | OK — Shared tab notes "Shared results are read-only. Open one to reopen it for a correction." | V2 — EA2-12 | OK — search by student or assessment, "Show" filter, query kept in URL | OK — one row per submission with status chip | OK — "No matches for “zzqx” here." + "Clear search"; empty tab "Nothing is ready to share yet." | OK — read-only note on Shared tab |
| T3 Review — question view | V2 — EA2-03 | V1 — EA2-05 | OK — "Use AI mark (4)" reverts a changed mark; "Save draft" | V2 — EA2-11 | V3 — EA2-01, EA2-02 | OK — original work shown beside extracted text; uncertain word highlighted ("h0urs") | OK — J/K/S shortcuts, listed in "Keyboard shortcuts ?" | V2 — EA2-04 | OK — "Uncertain text The scan is unsure about: h0urs. Compare with the original work, correct the text, then verify it." | OK — "Why the AI suggests 2" (credited / missing), marking guide, shortcuts dialog |
| T4 Review — Summary | OK — "Before you can share · 5 to do" checklist, progress ring, toasts for each decision | OK — "Only gaps you confirm are shared with the student and parent." | V2 — EA2-07 | V2 — EA2-08 | V2 — EA2-06 | OK — performance table with Q1–Q3 links, strengths / to improve | OK — "5 things to do before sharing" link jumps here; "S" shortcut | OK — numbered sections 1–5 | OK — "Finish the items in step 1 to share." | OK — inline note: "Suggest wording" uses your marks, not AI |
| T5 Share confirmation + after sharing | V2 — EA2-09 | OK — "Farida will see: Score: 7 / 12 (58%) … Notification: Farida is notified" | OK — Cancel / Escape; "You can reopen and correct this result later." | V2 — EA2-08 | OK — explicit confirm dialog; share blocked until checklist done | OK — dialog lists every element that will be shared | N/A — single confirmation step | OK — short bullet list | N/A — no error state reachable | OK — dialog explains who is notified |
| T6 Reopen / correct shared result | OK — banner "Reopened 12/12/2026. Hidden from Farida until you share it again." | OK — "Reopen to correct", optional "What needs correcting?" | OK — "Cancel correction" restores the shared version | V2 — EA2-10, EA2-11 | OK — confirm dialogs for reopen and for cancel | OK — corrected-share dialog shows "previously shared: 7 / 12" | N/A — rare action | OK — single banner and dialog | N/A — no error state | OK — dialogs explain consequences ("Farida won't see this result while you correct it") |
| T7 Upload student work dialog | V2 — EA2-17 | OK — "Choose scans or photos", "Language of the answers" | V2 — EA2-16 | OK — same pattern as the student send dialog | V3 — EA2-15 | OK — student, assessment and language pickers visible together | OK — "Use a sample (demo)" shortcut | OK — compact dialog | OK — "Choose the scanned pages first, or use a sample (demo)." | OK — demo note explains what happens to the file |
| T8 Students list | OK — status per student ("Check scanned text" / "Up to date") | OK — plain column names | OK — "Clear search" | OK — status chips styled as in review list | N/A — read-only | OK — shared count, average, status and action per row | V1 — EA2-50 | OK — single table | OK — "No students match “zzqx”." + "Clear search" | OK — "Select a name to open the profile." |
| T9 Student profile + Send a message | OK — toast "Feedback sent to Hana Nabil." and "Not read yet" status | V1 — EA2-51 | OK — "Back to students", collapsible message panel | OK — same message form as flag page | OK — empty message blocked | OK — weakest / strongest topics and wrong ideas shown | OK — "Open support page" link | OK — stat cards then details | OK — "Write a message for Hana first." | OK — "Hana sees this in their notifications. Keep it short and kind." |
| T10 Flagged students list | OK — counts on every filter chip | V1 — EA2-25 | OK — "All" / "Open" chips return to full list | V2 — EA2-24 | N/A — list only | OK — "Waiting for your review … Could become High priority" | OK — filter chips | OK — summary cards + list | OK — empty filter: "No students in this group." | OK — "A flag is not a diagnosis, and you decide every step." |
| T11 Flag case page | OK — toasts "Support recorded for Tarek Saleh…", "Flag confirmed…" | V1 — EA2-53 | OK — Cancel on dismiss, resolve and record-support forms | V3 — EA2-26, EA2-27 | OK — dismiss needs a reason; resolve warns "The current evidence still shows a concern (high priority)" | OK — "Why Tarek is flagged" with evidence and "Show the answers" | OK — "Record as support" straight from a suggestion | V1 — EA2-52 | OK — "Give a reason for dismissing the flag." / "Describe the support you gave." | OK — inline explanations ("Later shared results in this topic are compared…") |
| T12 Learning insights (all tabs) | OK — counts on tabs (Topics 17, Students 18, Confidence 2, Help asked 5) | V1 — EA2-25 | OK — tabs, nothing destructive | V2 — EA2-23 | N/A — read-only analysis | OK — student names listed next to each count | OK — "Assign practice" from recommendations; links to Flagged students | OK — dense but sectioned | N/A — no errors | OK — "Trend compares the earlier half of those answers with the more recent half" |
| T13 Create assessment — Create tab | V1 — EA2-30 | V1 — EA2-36 | OK — remove / reorder questions, Cancel in assign confirmation | V2 — EA2-31, EA2-54 | V3 — EA2-29 | OK — "Your assessment" panel always shows chosen questions | OK — "Select everyone not assigned", level / source filters | OK — numbered steps 1–3 | OK — "Add a title in step 1 to continue."; Assign disabled with "0 of 18 chosen" | OK — "Build it, check the balance if you like, then save a draft or assign it." |
| T14 Drafts and saved tab | OK — toast "EA2 fractions check assigned to 2 students." | V1 — EA2-36 | V2 — EA2-32 | V2 — EA2-31 | OK — assigning needs explicit "Yes, assign" | OK — inline "Preview as student" | OK — "Reuse", "Assign" per item | V1 — EA2-33 | N/A — no error states | OK — "Students don't see difficulty levels, topics or class averages." |
| T15 My questions + Add a question editor | OK — live "6 to fix" checklist | OK — "Expected answer", "Sample student answer (optional)" | OK — Cancel and "Save as draft" available | V2 — EA2-31 | V2 — EA2-34, EA2-35 | OK — checklist lists every missing item | OK — "Duplicate" for existing questions | V1 — EA2-33 | OK — "Write the question text." / "Criterion 1: add at least one accepted word or phrase." | OK — criteria instructions with example "root / roots / Wurzel" |
| T16 Help requests | OK — toast "Reply sent to Hamza Fouad. They have been notified."; reply moves to "Answered (2)" | V1 — EA2-20 | OK — answered requests kept, reply visible | OK — same card pattern for all requests | V2 — EA2-18 | V2 — EA2-19 | OK — one-click quick-reply chips | OK — one card per request | OK — "Send reply" disabled until text is entered | OK — "Help seen first: Small hint · didn't help" shows what the child tried |
| S1 Student Home | V1 — EA2-44 | V3 — EA2-28 | OK — cards lead to each area; sidebar always present | OK — same card style as other roles | N/A — no data-changing actions | OK — "My work 2 to send", "Latest 72%" | OK — "See it", "Practise with hints" shortcuts | OK — large type (mostly 15–32 px), few elements | N/A — no errors | V2 — EA2-45 |
| S2 My work (to send / sent, processing) | OK — "Sent ✓ · reading your work" then "Sent ✓ · waiting for your teacher" + toast | OK — "Send my work", "Results are ready" | OK — "Everything I sent" can be expanded / collapsed | OK — status chips consistent | OK — sent items lose the send button (can't send twice) | V2 — EA2-37 | N/A — short list | OK — one card per assessment | N/A — no error state | OK — subtitle "Your teacher checks it before you see your marks." |
| S3 Send-work dialog step 1 | OK — "Step 1 of 2", "How sure were you? 0 of 6" counter | V1 — EA2-40 | V2 — EA2-39 | OK — standard modal with × | OK — Next disabled until file and all ratings present | OK — every question shown with emoji choices | N/A — single linear task | V1 — EA2-41 | V2 — EA2-38 | OK — demo note and file hint present |
| S4 Send-work step 2 + success | OK — toast "Your work was sent to your teacher." and status chip | OK — "What happens next: Ms. Raghda checks your work, then shares your marks with you." | OK — "Go back and change" keeps all ratings; Cancel | OK — same modal style as step 1 | OK — warns "After you send it, you can't change it or send it again." | OK — summary of every rating before sending | N/A — linear | OK — compact summary table | N/A — no errors | OK — explains the next step |
| S5 My results list | V1 — EA2-44 | OK — "Only results your teacher has checked and shared." | OK — each card opens; breadcrumb back | OK — same ring/percent style as result page | N/A — read-only | OK — bar chart labelled with subject and date | N/A — short list | OK — chart + list | N/A — no errors | N/A — self-explanatory |
| S6 One result page | OK — "Your grade: 72% · 18 / 25 marks · Checked by your teacher" | V3 — EA2-28 | OK — "Back to my results" | V2 — EA2-11 | N/A — read-only | OK — each question shows answer, mark, comment | OK — "Practise fractions" button | OK — card per topic, readable sizes | N/A — no errors | OK — tip text ("draw both fractions first") |
| S7 Get help | OK — "Waiting for your teacher", toast "Your teacher has received your question." | OK — "Small hint", "Bigger hint", "Example", "Ask my teacher" | OK — Cancel in teacher form; "Ask another question" | OK — ladder steps styled alike | OK — "Send to my teacher" disabled until text entered | V2 — EA2-37, EA2-43 | OK — Q1 / Q2 chips to switch questions | OK — one card per step | N/A — no error message encountered | OK — step-by-step help ladder with "Did this help?" |
| S8 Leaving a page with unsent typed text | N/A — no message is shown at all (see EA2-42) | N/A — no message to judge | N/A — covered by EA2-42 under H5 | OK — behaves the same as teacher forms (no "Leave page?" warning anywhere) | V2 — EA2-42 | N/A | N/A | N/A | N/A — no error shown (covered by EA2-42) | N/A |
| P1 Parent Home | OK — "LATEST RESULT Math: Fractions in Everyday Life · 72%" | OK — "Doing well / Working on" | OK — cards and breadcrumbs | V2 — EA2-46, EA2-11 | N/A — read-only | OK — topics shown with subject | OK — "View feedback" directly from banner | OK — three short sections | N/A — no errors | OK — "Only results Ms. Raghda has checked and shared appear here." |
| P2 Parent Results | OK — line chart per subject with trend badge | OK — "Practising / Doing well" | OK — Feedback links, breadcrumb | V2 — EA2-47 | N/A — read-only | OK — topics and results listed per subject | OK — "Feedback" link per result | OK — one card per subject | N/A — no errors | OK — "Ms. Raghda chose this topic to practise." |
| P3 Teacher feedback (read + note) | OK — "You marked this as read on 12/12/2026. Your note: …" + toast | OK — "Message from Ms. Raghda", per-question comments | OK — Cancel on the note form | V2 — EA2-48, EA2-11 | OK — note is optional; nothing destructive | OK — every question with mark and comment | N/A — infrequent | OK — readable list | N/A — no errors | OK — "Optional. Ms. Raghda can see that you read it." |
| P4 Practise at home | OK — "Practised 1× · last on Dec 12", toast "Nice! Practice noted." | OK — "You need: Two paper circles of the same size, scissors" | V2 — EA2-49 | V2 — EA2-23 | OK — no destructive action (undo issue under H3) | OK — steps visible in expandable card | OK — activity language switch (English / Deutsch) | OK — one card per topic | N/A — no errors | OK — numbered step-by-step activity instructions |

#### Violations

1. **EA2-01** — T3 Review question view — **H5 Error prevention** — Element: "Text is correct · verify" button.
   - **What happens:** Clicking it marks the text verified. It also sets "Your mark" and "Feedback for Farida" to "Approved by you" with the AI's mark (Q1 4/4, Q3 0/4), even though I never pressed "Accept 4 / 4" or "Save feedback". The checklist then counts the answer as "Checked".
   - **Why:** One action silently commits a second, more important decision (the grade). A teacher who only meant to confirm the scanned text ends up approving the AI's mark and feedback without noticing.
   - **Severity:** 3. **Viewports:** 1440, 1280.
2. **EA2-02** — T3 — **H5 Error prevention** — Element: Q3 extracted text "Two h0urs is a long time." with the warning "Unsure about h0urs. Compare with the original."
   - **What happens:** "Text is correct · verify" accepts the text with the flagged OCR slip still uncorrected. There is no confirmation, and the result is "Text saved and verified."
   - **Why:** The system knows the text is suspect but still lets it be confirmed in one click.
   - **Severity:** 2. **Viewports:** 1440.
3. **EA2-03** — T3 — **H1 Visibility of system status** — Element: button "Save correction & verify", shown after editing extracted text.
   - **What happens:** After clicking, the chip still says "Not verified yet", the header says "0 of 3 answers checked", and the button reverts to "Text is correct · verify". The toast says only "Text saved and the AI suggestion re-run."
   - **Why:** The label promises verification but the state shows it did not happen, so the teacher can't tell whether the answer is done.
   - **Severity:** 2. **Viewports:** 1440.
4. **EA2-04** — T3 — **H8 Aesthetic and minimalist design** — Element: whole question view (AI suggestion box, chips, criteria, history).
   - **What happens:** On the review page 63 of 118 text elements are 12–13 px (measured at 1280). Many competing labels sit together: "AI draft · not approved yet" twice, "Simulated · only you see this", "context only", "Demo sample", the OCR percentage. At 1280 the "AI suggests 1 / 4" box wraps to "1 /" over "4".
   - **Why:** High density and small type slow scanning of the core task: check text, set mark.
   - **Severity:** 2. **Viewports:** 1440, 1280 (the wrap is 1280 only).
5. **EA2-05** — T3 — **H2 Match with real world** — Element: row "Farida felt  Not sure  ✓ Partly right  context only".
   - **What happens:** Two adjacent chips with no labels. One is the child's confidence and the other is the answer's correctness, and they look alike.
   - **Why:** It's unclear which chip is what the child felt. "context only" is jargon.
   - **Severity:** 1. **Viewports:** 1440, 1280.
6. **EA2-06** — T4 Summary — **H5 Error prevention** — Element: "Personal message for Farida" box and its "Save message" button.
   - **What happens:** I had text in the box but had not pressed "Save message". "Review and publish" opened the share dialog with "Personal message: none". The message would have been dropped, with no warning about unsaved text.
   - **Why:** Text that is visible in the box looks finished, and the extra save step is easy to miss.
   - **Severity:** 2. **Viewports:** 1440.
7. **EA2-07** — T4 — **H3 User control and freedom** — Element: "Suggest wording".
   - **What happens:** It replaced my typed "Well done Farida!" with generated text. There was no confirmation and no undo.
   - **Why:** The teacher's own words are lost with no way back.
   - **Severity:** 2. **Viewports:** 1440.
8. **EA2-08** — T2 / T4 / T5 — **H4 Consistency and standards** — Element: the share action's wording.
   - **What happens:** One action has many names: header button "Approve & publish", summary button "Review and publish", dialog "Share results", tab "Ready to share", text "until you confirm sharing", toast "Results published for Farida Mansour", tab "Shared".
   - **Why:** Users wonder whether publish, approve and share are different steps.
   - **Severity:** 2. **Viewports:** 1440, 1280.
9. **EA2-09** — T5 Share confirmation — **H1 Visibility of system status** — Element: summary bar text "You'll see exactly what Farida will see before anything is shared." and the dialog that follows.
   - **What happens:** The dialog shows counts only, for example "Feedback: 3 comments, all as suggested by the AI". It does not show the actual comments or answers the child will see.
   - **Why:** The promised preview isn't given, so the teacher shares feedback text without seeing it.
   - **Severity:** 2. **Viewports:** 1440.
10. **EA2-10** — T6 — **H4 Consistency and standards** — Element: dialog "Cancel this correction?" with buttons "Cancel" and "Put back the shared version".
    - **What happens:** "Cancel" here means "don't cancel the correction".
    - **Why:** The same word is used for opposite meanings in one dialog.
    - **Severity:** 1. **Viewports:** 1440.
11. **EA2-11** — T3, T6, S6, P1, P3 (also T13 due date) — **H4 Consistency and standards** — Element: date formats.
    - **What happens:** Some screens use numeric dates: "Uploaded 11/12/2026", "Shared 12/12/2026", student "Shared 11/10/2026", parent home "Shared 11/10/2026", "You marked this as read on 12/12/2026", due date "mm/dd/yyyy". Lists on the same screens say "Nov 12", "Shared Nov 10", "Dec 12".
    - **Why:** The formats are inconsistent, and "11/10/2026" reads as 11 October in most non-US locales (the school uses English and German).
    - **Severity:** 2. **Viewports:** 1440, 1280.
12. **EA2-12** — T2 Review list — **H6 Recognition rather than recall** — Element: rows in "To review".
    - **What happens:** Rows show no submission or upload date. After my upload there were two identical rows, "Omar Hassan · Science · Plants & Life Cycles". Later there were three Omar rows, and you could only tell them apart by "Draft 75%" vs "Draft 56%".
    - **Why:** The teacher has to open each row and remember which is which.
    - **Severity:** 2. **Viewports:** 1440, 1280.
13. **EA2-13** — T2 — **H2 Match with real world** — Element: right-hand column "Draft 17%", "Draft 88%"; Shared tab "Shared 100%".
    - **What happens:** Nothing says whether the percentage is the AI's draft score or review progress.
    - **Why:** It's an unexplained number with no unit or meaning.
    - **Severity:** 1. **Viewports:** 1440, 1280.
14. **EA2-14** — T2 — **H1 Visibility of system status** — Element: tab counters during search.
    - **What happens:** While searching "zzqx", the tabs still show "To review 8 · Ready to share 0 · Shared 38" above "No matches for “zzqx” here."
    - **Why:** The counts don't reflect the filtered state.
    - **Severity:** 1. **Viewports:** 1440.
15. **EA2-15** — T7 Upload student work — **H5 Error prevention** — Element: Student "Omar Hassan" + Assessment "Science: Plants & Life Cycles", then "Upload".
    - **What happens:** Omar already had a pending submission for that assessment in To review. The upload went through without a warning, and a second identical row appeared. The duplicate also shows in Omar's own "Everything I sent" list.
    - **Why:** Duplicate submissions lead to double grading or conflicting results.
    - **Severity:** 3. **Viewports:** 1440.
16. **EA2-16** — T7 / T3 — **H3 User control and freedom** — Element: an uploaded submission.
    - **What happens:** There is no delete, withdraw or "wrong student" option on the review page or in the list (searching for delete / remove / discard found nothing).
    - **Why:** A wrong upload, such as a wrong student or duplicate, can't be undone. The only way out is to review it.
    - **Severity:** 2. **Viewports:** 1440, 1280.
17. **EA2-17** — T7 — **H1 Visibility of system status** — Element: "Student" dropdown.
    - **What happens:** It lists 16 names, but the class has 18 ("18 students in Grade 4B"). Farida Mansour and Hamza Fouad are missing, and nothing explains why.
    - **Why:** A teacher holding Hamza's paper can't upload it and doesn't know the reason.
    - **Severity:** 2. **Viewports:** 1440.
18. **EA2-18** — T16 Help requests — **H5 Error prevention** — Element: "Reply to Hamza Fouad" box.
    - **What happens:** I typed a reply ("Du warst nah dran!") and clicked another sidebar item. There was no warning, and the text was gone when I came back.
    - **Why:** Unsent work is lost silently.
    - **Severity:** 2. **Viewports:** 1440.
19. **EA2-19** — T16 — **H6 Recognition rather than recall** — Element: help request card ("Hamza Fouad · Nov 10 · German" + question text).
    - **What happens:** The card names neither the assessment nor the question number. The child's text and the suggested replies are in German with no translation shown.
    - **Why:** The teacher has to work out which assessment it belongs to and read it in the child's language.
    - **Severity:** 2. **Viewports:** 1440, 1280.
20. **EA2-20** — T16 — **H2 Match with real world** — Element: "Notes from parents" section, placed at the bottom of the Help requests page.
    - **What happens:** A parent note ("Thank you, we will practise.", "1 new") appears under Help requests, not as its own item. The sidebar badge counts only help requests.
    - **Why:** It isn't where a teacher would look for parent messages.
    - **Severity:** 1. **Viewports:** 1280.
21. **EA2-21** — G2 Notifications — **H4 Consistency and standards** — Element: teacher panel "Needs your attention" vs student panel "Your notifications".
    - **What happens:** The student panel has "Mark all as read" and per-item "Mark as read". The teacher panel has neither. Opening Hamza's request kept the badge at "6 new" until I replied. The panel listed only 4 of the 8 submissions to review.
    - **Why:** Read-state behaviour differs between roles, and the badge doesn't reflect what was seen.
    - **Severity:** 2. **Viewports:** 1440, 1280.
22. **EA2-22** — T1 Home — **H1 Visibility of system status** — Element: card "Learning insights · 23 decisions pending".
    - **What happens:** Learning insights shows no 23 anywhere. Its only pending count is "5 flags on individual results still need your decision in Review submissions."
    - **Why:** The status number can't be traced to anything, so the teacher can't act on it.
    - **Severity:** 2. **Viewports:** 1440.
23. **EA2-23** — G1 / T12 / P4 — **H4 Consistency and standards** — Element: sidebar navigation.
    - **What happens:** A newly opened page keeps the previous page's scroll position. Learning insights opened at scrollY 411 after Hana's profile, with the title and tabs off-screen. Parent "Practise at home" opened at scrollY 409, hiding the heading and the "Activity language" switch.
    - **Why:** On the web a new page starts at the top. Users land mid-page and miss the tabs and controls.
    - **Severity:** 2. **Viewports:** 1440.
24. **EA2-24** — T10 Flagged students — **H4 Consistency and standards** — Element: summary cards and filter chips.
    - **What happens:** There are two parallel classifications. The cards are "High priority / Needs attention / Monitoring / Improving". The chips are "Open / New / Reviewed / Support given / Improving / Resolved / Dismissed". "Improving" appears in both with different meanings, and the cards are not clickable.
    - **Why:** It's unclear whether "Improving" is a severity or a status.
    - **Severity:** 2. **Viewports:** 1440, 1280.
25. **EA2-25** — T10 / T12 — **H2 Match with real world** — Element: row "Omar Hassan … 84% average · High priority".
    - **What happens:** A student with an 84% average is shown as "High priority" with "Serious weakness". The topic-level reason is only visible after opening the row.
    - **Why:** It looks contradictory at first glance.
    - **Severity:** 1. **Viewports:** 1440.
26. **EA2-26** — T11 Flag case page — **H4 Consistency and standards** — Element: action bar.
    - **What happens:** Omar's case (High priority · Support given) offers "Confirm flag". Tarek's case, with the same chips, does not. After "Confirm flag" the chips still read "High priority · Support given", with no "Confirmed" state anywhere.
    - **Why:** The same status gives different actions, and the result of the action is invisible.
    - **Severity:** 2. **Viewports:** 1280.
27. **EA2-27** — T11 (cross-role with S1 and S6) — **H4 Consistency and standards** — Element: the privacy promises "Flags, notes and analysis stay with you" and the toast "Flag confirmed for Omar Hassan. Only you see it".
    - **What happens:** Omar's student Home shows "Extra help: Requires additional support in fractions". His result page says "Requires additional support in fractions." His notifications include "Additional Support · Your teacher is here to help!".
    - **Why:** The teacher is told the flag is private, but the child sees support-needs wording.
    - **Severity:** 3. **Viewports:** 1440, 1280.
28. **EA2-28** — S1 Student Home / S6 Result — **H2 Match with real world** — Element: "Extra help: Requires additional support in fractions", "A mistake to watch: Incorrect comparison of fractions", and the teacher message "Practice comparing fractions with different denominators."
    - **What happens:** Clinical, report-style wording is shown to a 9-year-old.
    - **Why:** It isn't the language of the user group, and it labels the child.
    - **Severity:** 3. **Viewports:** 1440, 1280.
29. **EA2-29** — T13 Create tab — **H5 Error prevention** — Element: "Unit" select.
    - **What happens:** I added 2 questions, then changed Unit from "Science: Plants & Life Cycles" to "Math: Fractions in Everyday Life". "Your assessment" silently went back to "0 questions · 0 marks". There was no confirmation or undo.
    - **Why:** Work is lost through an innocent-looking field change.
    - **Severity:** 3. **Viewports:** 1440.
30. **EA2-30** — T13 — **H1 Visibility of system status** — Element: "Assign to 2 students".
    - **What happens:** The confirmation ("Assign “EA2 fractions check” to 2 students?" + "Yes, assign") appears inline at the bottom of the page, mostly below the fold. Nothing else changes in view.
    - **Why:** The response to the click is easy to miss.
    - **Severity:** 1. **Viewports:** 1440.
31. **EA2-31** — T13 / T14 / T15 — **H4 Consistency and standards** — Element: the vocabulary for the same object.
    - **What happens:** Home says "Create assessment · 4 saved templates". The tab is "Drafts and saved". My questions says "Ready questions can be added to any template for their assessment" and "in 1 template". The question editor's field "Assessment" actually lists units ("Science: Plants & Life Cycles").
    - **Why:** Assessment, template, draft, saved and unit are used interchangeably.
    - **Severity:** 2. **Viewports:** 1440, 1280.
32. **EA2-32** — T14 Drafts and saved — **H3 User control and freedom** — Element: list items ("EA2 fractions check … assigned to 2 students").
    - **What happens:** Each item has only "Preview as student", "Reuse" and "Assign". There is no edit, unassign or delete, and no draft/assigned label (all items read "assigned to N").
    - **Why:** No exit for a mistaken assignment or an unwanted draft.
    - **Severity:** 2. **Viewports:** 1440.
33. **EA2-33** — T14 / T15 — **H8 Aesthetic and minimalist design** — Element: page layout when switching tabs.
    - **What happens:** The Create tab is full-width, left-aligned (title at x≈165 in the 800-px screenshot frame). "Drafts and saved" and "My questions" switch to a narrow centred column (title at x≈232), so the heading and tabs jump sideways.
    - **Why:** The visual position isn't consistent within one page.
    - **Severity:** 1. **Viewports:** 1440.
34. **EA2-34** — T15 Add a question — **H5 Error prevention** — Element: "Cancel".
    - **What happens:** After I typed "Why do plants need sunlight?", Cancel closed the editor at once and discarded the text without asking.
    - **Why:** No check before discarding work.
    - **Severity:** 2. **Viewports:** 1440.
35. **EA2-35** — T15 — **H5 Error prevention** — Element: "Accepted words or phrases".
    - **What happens:** The teacher must follow a syntax: "put alternatives on one line with “ / ” (spaces around the slash)… “not …” in the answer is not credited".
    - **Why:** It's an error-prone format. Forgetting the spaces quietly changes what gets matched.
    - **Severity:** 1. **Viewports:** 1440.
36. **EA2-36** — T13 / T14 — **H2 Match with real world** — Element: the own question "Which fraction is larger: 2/3 or 2/5? … 1 marks · Class average 0%"; draft "1 questions".
    - **What happens:** A question with no use history shows "Class average 0%". There are grammar slips ("1 marks", "1 questions").
    - **Why:** It reads as if the class scored zero.
    - **Severity:** 1. **Viewports:** 1440.
37. **EA2-37** — S2 My work / S7 Get help — **H6 Recognition rather than recall** — Element: card titles and the assessment dropdown.
    - **What happens:** Two cards are both titled "Math: Fractions in Everyday Life", one with "Send my work" and one with "Results are ready". The Get help dropdown lists "Math: Fractions in Everyday Life" and "Math: Fractions in Everyday Life (Fractions check)". "Everything I sent" has no dates.
    - **Why:** A child can't tell which paper is which.
    - **Severity:** 2. **Viewports:** 1440, 1280.
38. **EA2-38** — S3 Send-work step 1 — **H9 Help users recover from errors** — Element: the greyed "Next →" button.
    - **What happens:** With all 6 ratings chosen but no file, Next stays disabled, clicking it does nothing, and no message appears. A hint ("Choose how sure you felt for every question to go on.") appears only after a file is chosen.
    - **Why:** A 9-year-old isn't told what is missing.
    - **Severity:** 2. **Viewports:** 1440, 1280.
39. **EA2-39** — S3 — **H3 User control and freedom** — Element: dialog × (and Escape).
    - **What happens:** After 5 ratings and a chosen file, × closed the dialog with no warning. Reopening showed "0 of 6" and no file.
    - **Why:** An accidental close throws away the child's work, with no way back.
    - **Severity:** 2. **Viewports:** 1440.
40. **EA2-40** — S3 — **H2 Match with real world** — Element: "PDF, JPG or PNG · up to 20 MB each · several pages are fine".
    - **Why:** File-format and size jargon in a dialog aimed at 9-year-olds.
    - **Severity:** 1. **Viewports:** 1440, 1280.
41. **EA2-41** — S3 — **H8 Aesthetic and minimalist design** — Element: dialog at 1280×800.
    - **What happens:** "Next" and "Use a sample exam (demo)" are cut off at the bottom edge until you scroll inside the dialog. The Assessment select is truncated ("Science: Weather & Water (Wea", and at 1440 "Math: Fractions in Everyday Lif").
    - **Why:** The primary action and the selection are not fully visible.
    - **Severity:** 1. **Viewports:** 1280 (truncation at both).
42. **EA2-42** — S8 (on S7 Get help) — **H5 Error prevention** — Element: "What feels confusing?" box under "Ask my teacher".
    - **What happens:** I typed "I don't know which part takes water." and clicked "My work". There was no "unsent message" warning. Back on Get help, the form was closed and the text was gone.
    - **Why:** A child's typed question is lost silently.
    - **Severity:** 2. **Viewports:** 1440.
43. **EA2-43** — S7 Get help — **H6 Recognition rather than recall** — Element: the teacher's reply.
    - **What happens:** The reply ("Your teacher replied … Stell dir dieselbe Pizza vor…") only appears inside the collapsed "Help on other questions (4)". It sits among hint cards, and the current question's card doesn't point to it.
    - **Why:** The child has to remember to open a collapsed section to find the answer they waited for.
    - **Severity:** 2. **Viewports:** 1440.
44. **EA2-44** — S1 / S5 — **H1 Visibility of system status** — Element: the "New" badge on the result card and the Home banner "Your teacher shared a new result · See it".
    - **What happens:** Both still show after the result was opened, at both viewports.
    - **Why:** "New" no longer means unseen.
    - **Severity:** 1. **Viewports:** 1440, 1280.
45. **EA2-45** — G3 (all roles) — **H10 Help and documentation** — Element: "How the demo works", the only help entry.
    - **What happens:** It only explains the simulation (OCR, AI, sharing, reset). There is no task help for any role, for example how to review and share, what the "Draft %" is, what the faces mean, or how to photograph work.
    - **Why:** Help isn't focused on users' tasks. Teachers have inline hints, but children and parents get nothing beyond the page text.
    - **Severity:** 2. **Viewports:** 1440, 1280.
46. **EA2-46** — P1 Parent Home — **H4 Consistency and standards** — Element: "At a glance · Working on".
    - **What happens:** It lists "Plant vocabulary, Weather observations, Adding fractions". Results ("Practising: Adding fractions, Comparing fractions") and Practise at home (first card "Comparing fractions") both lead with Comparing fractions, which is also the teacher's main concern.
    - **Why:** Different screens tell the parent different priorities.
    - **Severity:** 2. **Viewports:** 1440, 1280.
47. **EA2-47** — P2 Parent Results — **H4 Consistency and standards** — Element: trend badges "-5 points since Sep 23" and "-16 points since Oct 29".
    - **What happens:** Each badge shows an upward-trend arrow (↗) next to a negative change.
    - **Why:** The icon contradicts the text, so a parent may read a drop as progress.
    - **Severity:** 2. **Viewports:** 1440, 1280.
48. **EA2-48** — P3 Teacher feedback — **H4 Consistency and standards** — Element: the note form's submit button "Mark as read".
    - **What happens:** The same button sends the typed note ("Your note was sent to Ms. Raghda"). The label doesn't mention sending, and the note label is misaligned with the card content.
    - **Why:** The button's effect is broader than its label.
    - **Severity:** 1. **Viewports:** 1440.
49. **EA2-49** — P4 Practise at home — **H3 User control and freedom** — Element: "We practised this".
    - **What happens:** A second click immediately records "Practised 2×". There is no undo or remove.
    - **Why:** An accidental double click inflates the practice record the teacher sees.
    - **Severity:** 2. **Viewports:** 1440.
50. **EA2-50** — T8 Students — **H7 Flexibility and efficiency** — Element: students table.
    - **What happens:** Rows are in no obvious order (Omar, Lina, Youssef, Mariam…), and the column headers can't be sorted.
    - **Why:** Finding a student or the weakest averages needs scanning or search.
    - **Severity:** 1. **Viewports:** 1440, 1280.
51. **EA2-51** — T9 Student profile — **H2 Match with real world** — Element: stat card "1 not sent yet"; "Wrong ideas that came up: the bottom numbers are added too (3/10) (1×)".
    - **Why:** It's unclear what "not sent yet" refers to (the child's work or the teacher's result), and the "(3/10) (1×)" notation is cryptic.
    - **Severity:** 1. **Viewports:** 1440.
52. **EA2-52** — T11 Flag case — **H8 Aesthetic and minimalist design** — Element: "Suggested actions" column at 1280.
    - **What happens:** The text column squeezes to a few words per line. "Targeted practice in comparing fractions" takes 4 lines, with "Because: …" running 7 lines beside the buttons.
    - **Why:** Hard to read in a cramped layout.
    - **Severity:** 1. **Viewports:** 1280.
53. **EA2-53** — T11 — **H2 Match with real world** — Element: "Low marks in all 2 recent results".
    - **Why:** Unnatural machine phrasing ("all 2").
    - **Severity:** 1. **Viewports:** 1440, 1280.
54. **EA2-54** — T13 Create tab — **H4 Consistency and standards** — Element: the difficulty chip on each question-bank row ("Easy ⌄", "Medium ⌄").
    - **What happens:** The chips are dropdowns that change a built-in question's difficulty, but they look like the read-only coloured badges used elsewhere.
    - **Why:** A control that looks like a label, so it's easy to change by accident or never discover.
    - **Severity:** 1. **Viewports:** 1440.

#### Counts

**Per heuristic**

| Heuristic | Violations | IDs |
|---|---|---|
| H1 Visibility of system status | 7 | 03, 09, 14, 17, 22, 30, 44 |
| H2 Match with real world | 9 | 05, 13, 20, 25, 28, 36, 40, 51, 53 |
| H3 User control and freedom | 5 | 07, 16, 32, 39, 49 |
| H4 Consistency and standards | 13 | 08, 10, 11, 21, 23, 24, 26, 27, 31, 46, 47, 48, 54 |
| H5 Error prevention | 9 | 01, 02, 06, 15, 18, 29, 34, 35, 42 |
| H6 Recognition rather than recall | 4 | 12, 19, 37, 43 |
| H7 Flexibility and efficiency | 1 | 50 |
| H8 Aesthetic and minimalist design | 4 | 04, 33, 41, 52 |
| H9 Error recovery | 1 | 38 |
| H10 Help and documentation | 1 | 45 |
| **Total** | **54** | |

**Per severity**

| Severity | Count | IDs |
|---|---|---|
| 0 | 0 | — |
| 1 cosmetic | 19 | 05, 10, 13, 14, 20, 25, 30, 33, 35, 36, 40, 41, 44, 48, 50, 51, 52, 53, 54 |
| 2 minor | 30 | 02, 03, 04, 06, 07, 08, 09, 11, 12, 16, 17, 18, 19, 21, 22, 23, 24, 26, 31, 32, 34, 37, 38, 39, 42, 43, 45, 46, 47, 49 |
| 3 major | 5 | 01, 15, 27, 28, 29 |
| 4 catastrophe | 0 | — |
| **Total** | **54** | |

## Appendix EA3: full report as written by the evaluator

### Evaluator EA3


Method: I tested the running app at http://localhost:8473 in two viewports, 1440×900 and 1280×800, across all three roles. I did these flows for real:
- **Teacher:** reviewed Farida's work (corrected the scanned text, verified, changed a mark, confirmed a gap, wrote a personal message), shared it, reopened it, corrected it and shared it again. Dismissed a red flag for Tarek. Replied to a help request. Messaged Hamza. Confirmed Farida's flag, recorded support and added a note. Built, assigned, saved and tried to delete an assessment. Opened the question editor.
- **Student (Omar):** sent work, used the hint ladder in English and German, and asked the teacher for help.
- **Parent (Nadia):** marked feedback as read, added a note, and logged home practice in English and German.

No page overflowed horizontally at either width (`scrollWidth == innerWidth`).

#### Matrix

| Screen | H1 | H2 | H3 | H4 | H5 | H6 | H7 | H8 | H9 | H10 |
|---|---|---|---|---|---|---|---|---|---|---|
| G1 Sidebar, top bar, role switch | V2 — EA3-04 | OK — plain nav labels ("Review submissions", "My work", "Practise at home") | OK — breadcrumb "Home › …" on every page; back arrow on detail pages | OK — same sidebar, top bar, bell and avatar in all 3 roles | OK — role switch is a demo control; nothing destructive in the chrome | OK — active item highlighted; count badges (e.g. "Review submissions 8") | OK — "Next up … Continue review" and home cards are shortcuts | OK — uncluttered; no horizontal overflow at 1440 or 1280 | N/A — no error states in the chrome | OK — "How the demo works" is always visible in the sidebar (content judged in G3) |
| G2 Notifications panel | V2 — EA3-02 | OK — "Waiting for your reply" (teacher), "Your teacher is here to help!" (student), "You're all caught up." (parent) | V2 — EA3-01 | V2 — EA3-02 | OK — items only navigate; nothing destructive | V2 — EA3-03 | OK — each item deep-links to its task (e.g. help request → Help requests) | OK — compact panel that scrolls internally | N/A — no error states | N/A — list explains itself |
| G3 "How the demo works" dialog | OK — "Saved-data backup: No backup exists in this browser…" | OK — plain sections (Student work, AI suggestions, Teacher decisions, Sharing) | OK — close X, "Got it", Escape | OK — same dialog in every role | OK — reset sits behind a "Reset demo data" disclosure and a "Reset demo data..." button | OK — headed sections | N/A — informational only | OK — short, scannable | N/A — no errors | V2 — EA3-50 |
| T1 Teacher home | OK — "Next up: Farida Mansour · Check scanned text"; counts on each card | OK — "8 to review", "2 waiting for a reply" | OK — every card only navigates | V2 — EA3-05 | N/A — no input on this page | OK — "Recent activity" shows the latest actions | OK — "Continue review" jumps to the next item | V1 — EA3-51 | N/A — no error states | OK — card subtitles explain each area |
| T2 Review submissions list | OK — tab counts "To review 8 / Ready to share 0 / Shared 38"; status pills per row | V1 — EA3-07 | OK — "Clear search" in the no-match state; tabs switch freely | OK — same row pattern in all tabs | OK — Shared tab says "Shared results are read-only. Open one to reopen it for a correction." | V2 — EA3-03 | OK — search is kept in the URL (`?q=`); "Show" filter | V1 — EA3-08 | OK — "No matches for “zzqx” here." + "Clear search" | OK — empty tab: "Nothing is ready to share yet." |
| T3 Review, question view | V3 — EA3-09, EA3-11 | V2 — EA3-13 | OK — "Use AI mark (4)" undoes a mark change; "Re-run simulated AI grade" | V2 — EA3-06, EA3-14 | V3 — EA3-10, EA3-12 | OK — original scan shown beside extracted text; "Why the AI suggests 2" lists credited/missing criteria | OK — J/K/S keyboard shortcuts with a "?" list | V2 — EA3-13 | OK — "Uncertain text: The scan is unsure about: h0urs. Compare with the original work, correct the text, then verify it." | OK — shortcuts dialog; "Simulated AI … It suggests; you decide." |
| T4 Review, Summary | OK — "Before you can share: 1 to do" checklist with per-item counts | OK — "Only gaps you confirm are shared with the student and parent." | OK — Confirm/Dismiss on gaps and flags can be switched back | V2 — EA3-14, EA3-16 | V3 — EA3-15 | OK — performance table links Q1–Q3 | OK — "Suggest wording" for the message; S shortcut | V1 — EA3-17 | OK — disabled share explained: "Finish the items in step 1 to share." | OK — "Nothing is visible to Farida until you confirm sharing." |
| T5 Share confirmation and after | OK — dialog lists exactly what Farida will see; toast "Results published for Farida Mansour. Farida has been notified." | OK — plain summary ("Topics to practise: Time conversion") | OK — Cancel; "You can reopen and correct this result later." | V2 — EA3-14 | OK — explicit confirm step with a full summary | OK — score, marks, message and notification shown together | N/A — one-off confirmation | OK — short list | N/A — no errors | OK — "AI suggestions are never shown to them." |
| T6 Reopen and correct | V1 — EA3-19 | OK — "Reopen this result to correct it?" | OK — "Cancel correction" puts back the shared version | V2 — EA3-18 | OK — reopen confirm with optional reason; re-share dialog shows "previously shared: 7 / 12" | OK — old score shown in the re-share dialog | N/A | OK — banner "Reopened 12/12/2026. Hidden from Farida until you share it again." | N/A — no errors | OK — dialogs explain consequences |
| T7 Teacher upload dialog | V2 — EA3-20 | OK — "Choose scans or photos · PDF, JPG or PNG · up to 20 MB each" | OK — Cancel, Escape | OK — same pattern as the student send dialog (demo sample option) | OK — Upload is refused until a file or sample is chosen | OK — limits and language visible | OK — "Use a sample (demo)" | OK — compact dialog | OK — "Choose the scanned pages first, or use a sample (demo)." | OK — demo note explains what happens to the file |
| T8 Students list | OK — status column "Check scanned text" / "Up to date" | OK | OK — "Clear search" and × in the field | OK | N/A — read-only list | OK — row actions labelled "Review" / "View latest" | V1 — EA3-21 | OK | OK — "No students match “zzqx”." + "Clear search" | OK — "Select a name to open the profile." |
| T9 Student profile + Send a message | OK — sent message listed with "Not read yet"; toast "Feedback sent to Hamza Fouad." | OK — "Weakest topics", "Support given" | OK — "Back to students", breadcrumb | OK — same message form as the flag page | V1 — EA3-22 | OK — support summary and topic list on one page | OK — "Open support page", message Type presets | OK | OK — "Write a message for Hamza first." | OK — "Hamza sees this in their notifications. Keep it short and kind." |
| T10 Flagged students list | OK — counts on each card and filter chip | OK — "A flag is not a diagnosis, and you decide every step." | OK — "Open"/"All" filters return to the full list | V2 — EA3-23 | N/A — list only | OK — reason shown per row ("Low marks in 2 of the last 3 results") | OK — filter chips | OK | OK — empty filter: "No students in this group." | OK — "These results aren't shared yet, so they don't count." |
| T11 Flag case page | OK — toasts "Flag confirmed…", "Support recorded…", "Note saved. Only you can see it."; status pill updates | OK | V2 — EA3-24 | V2 — EA3-23 | OK — dismissing requires a reason | OK — "Why Farida is flagged" with "Show the answers" | OK — "Record as support" from a suggestion; prefilled message | OK | OK — "Give a reason for dismissing the flag." / "Describe the support you gave." | OK — "Later shared results in this topic are compared with the ones before this date." |
| T12 Learning insights (all tabs) | OK — "18 of 18 students have shared results · class average 74%" | OK — "Patterns to help you plan, not diagnoses." | OK — tabs switch freely | V2 — EA3-25 | N/A — read-only | OK — struggling students named in the table | OK — "Assign practice" straight from recommendations | OK — tables fit at 1280 | N/A — no errors | OK — "Trend compares the earlier half of those answers with the more recent half" |
| T13 Create assessment (Create tab) | OK — live "Your assessment: 2 questions · 8 marks"; "Not saved yet." | OK | V3 — EA3-26 | OK — chips and buttons consistent with the rest of the app | V3 — EA3-26, EA3-27 | OK — bank items show "Added"; review table recaps all choices | OK — topic/level filters; "Select everyone not assigned" | OK | OK — "Add a title in step 1 to continue."; confirm "Assign “Weather mini check” to 18 students?" | OK — "Build it, check the balance if you like, then save a draft or assign it." |
| T14 Drafts and saved | OK — "assigned to 18 students" per item | OK | V2 — EA3-28 | V1 — EA3-29 | OK — "Delete “Draft test”? … This can't be undone." | OK — difficulty chips per item | OK — "Reuse", "Preview as student" | V1 — EA3-29 | N/A — no errors | OK — delete dialog explains the effect |
| T15 My questions + Add a question | OK — live "6 to fix" checklist | V1 — EA3-31 | OK — "Save as draft" keeps unfinished work | V2 — EA3-30 | V2 — EA3-32 | OK — checklist names each missing item | OK — "Duplicate"; "Test the marking" box | OK | OK — "The criteria add up to 4 marks, but the question is worth 5." | OK — inline explanation of criteria and "Save question" rules |
| T16 Help requests | V2 — EA3-35 | V2 — EA3-33 | OK — "Answered (2)" keeps the history of replies | OK | V2 — EA3-34 | OK — "Help seen first" and "Already tried" shown with each request | OK — quick-reply chips fill the reply box | OK | N/A — "Send reply" is simply disabled when empty | OK — "2 waiting for your reply" |
| S1 Student home | OK — "Your teacher shared a new result · See it" | V2 — EA3-36 | OK | OK | N/A — no input | OK — cards show "4 to send", "Latest 72%" | OK — "Practise with hints" shortcut | OK — large type, few elements | N/A | OK — card subtitles ("Hints and examples") |
| S2 My work | OK — after sending: "Sent ✓ · reading your work", then "Sent ✓ · waiting for your teacher" | OK — "Send my work", "Results are ready" | OK | OK | OK | V2 — EA3-37 | OK — "See my results" right from the list | OK | N/A | OK — "Send a photo or scan of each finished assessment…" |
| S3 Send work step 1 | OK — "How sure were you? 2 of 2"; green "Sample English exam scan (demo)" state | OK — emoji confidence buttons ("Very sure / A bit sure / Not sure") | OK — × and Escape close the dialog | V2 — EA3-38 | OK — Next stays disabled until file and ratings are done | OK — each rating sits beside its question text | OK — "Use a sample exam (demo)" | V2 — EA3-39 | V2 — EA3-38 (no wrong-file error could be triggered without the OS file picker) | OK — "PDF, JPG or PNG · up to 20 MB each · several pages are fine" |
| S4 Send work step 2 + success | OK — "Step 2 of 2"; toast "Your work was sent to your teacher." | OK — "What happens next: Ms. Raghda checks your work, then shares your marks with you." | OK — "Go back and change", "Cancel" | OK | OK — "After you send it, you can't change it or send it again." | OK — summary of assessment, language, file and ratings | N/A | OK | N/A | OK — what-happens-next box |
| S5 My results list | V1 — EA3-43 | OK — percent, subject, date | OK | OK | N/A | OK — chart and list together | OK — click any row | OK | N/A | OK — "Only results your teacher has checked and shared." |
| S6 One result page | OK — "18 / 25 marks · Checked by your teacher" | V2 — EA3-36 | OK — "Back to my results", breadcrumb | V2 — EA3-06 | N/A | OK — each answer shown with its feedback | OK — "Practise fractions" link | OK | N/A | OK — kid-friendly tip ("draw both fractions first") |
| S7 Get help | OK — "Waiting for your teacher"; "Your teacher replied" card | V1 — EA3-42 | OK — "Cancel" on the note; "Ask another question" | V2 — EA3-41 | OK — hint ladder opens one step at a time | OK — question text shown; "You wrote: …" | OK — Q1/Q2 switch; "Help on other questions (5)" | OK | N/A — Send disabled until text entered | OK — "Start with a small hint. Each step helps a bit more, but never gives you the answer." |
| S8 Leaving with unsent typed text | V2 — EA3-40 | N/A — no warning text exists to judge | V2 — EA3-40 | N/A — no leave-page pattern anywhere in the app to compare | V2 — EA3-40 | N/A — nothing shown | N/A | N/A | N/A — no message shown | N/A — no help about drafts |
| P1 Parent home | V2 — EA3-44 | OK — "Only results Ms. Raghda has checked and shared appear here." | OK | V2 — EA3-06, EA3-44 | N/A | OK — "At a glance: Doing well / Working on" | OK — "View feedback" | OK | N/A | OK — card subtitles ("4 activities · ~10 min each") |
| P2 Parent results | OK — "-5 points since Sep 23", line chart per subject | OK — "Practising" / "Doing well" with one-line explanations | OK | V1 — EA3-45 | N/A | OK — topics and results together per subject | OK — "Feedback" link on each result | OK | N/A | OK — "Ms. Raghda chose this topic to practise." |
| P3 Teacher feedback | OK — "You marked this as read on 12/12/2026."; toast "Your note was sent to Ms. Raghda." | V2 — EA3-47 | V2 — EA3-46 | OK | OK — note is optional and sent only with "Mark as read" | OK — question, mark and comment together | N/A | OK | N/A | OK — "Optional. Ms. Raghda can see that you read it." |
| P4 Practise at home | OK — "Practised 1× · last on Dec 12"; toast "Nice! Practice noted." | OK — "You need: Two paper circles of the same size, scissors" | V2 — EA3-48 | V1 — EA3-49 | V2 — EA3-48 | OK — topic, reason and steps on one card | OK — "Activity language" switch | OK | N/A | OK — numbered steps for each activity |

#### Violations

1. **EA3-01**
   - Screen: G2 Notifications panel (teacher)
   - Heuristic: H3 User control and freedom
   - Element: "Needs your attention" dropdown under the bell
   - What happens: When open, the panel stays open after pressing Escape and after clicking elsewhere on the page (tested twice: once on the heading, once in empty space). It closes only when you click the bell again.
   - Why: The usual ways out of a popover don't work, so it covers the cards on the right of the home page.
   - Severity: 2
   - Viewport: 1440 (same behaviour at 1280)

2. **EA3-02**
   - Screen: G2 Notifications panel (teacher vs student)
   - Heuristic: H4 Consistency (also H1)
   - Element: teacher bell badge "6"; student panel "Mark all as read" / "Mark as read"
   - What happens: The student panel can mark items as read. The teacher panel has no read control at all. After the teacher opened "Hamza Fouad asked for help" from the panel, the badge still read 6. It only dropped (to 5) once the reply was sent.
   - Why: The same widget behaves differently in each role. The teacher can't clear items they have seen, and the badge doesn't show what has been seen.
   - Severity: 2
   - Viewport: both

3. **EA3-03**
   - Screens: G2 Notifications panel and T2 Review list
   - Heuristic: H6 Recognition rather than recall
   - Element: two identical rows "Omar Hassan · Plants & Life Cycles · Check scanned text"
   - What happens: After Omar sent new work, both lists show two entries with the same name and unit. The only difference is "Dec 12" vs "Nov 10" in the panel and "Draft 75%" vs "Draft 56%" in the list. No assessment title (e.g. "Plant life quick check") and no submission date appear in the review list.
   - Why: The teacher has to open each row to find out which one is which.
   - Severity: 2
   - Viewport: both

4. **EA3-04**
   - Screen: G1 Sidebar navigation (all roles)
   - Heuristic: H1 Visibility of system status (also H4)
   - Element: sidebar links
   - What happens: A newly opened page keeps the previous page's scroll position.
     - Opening "Students" from a scrolled review page landed at `scrollY = 696`, with the title and "Search students" field off screen.
     - "Flagged students" and the parent "Practise at home" also opened part-way down.
   - Why: Users land mid-page without the heading, search or first items, and can think the page is empty or wrong. This breaks the usual web convention that a new page starts at the top.
   - Severity: 2
   - Viewport: 1440 and 1280

5. **EA3-05**
   - Screen: T1 Teacher home
   - Heuristic: H4 Consistency and standards
   - Element: cards "Learning insights · 23 decisions pending" (later "22"), "Create assessment · 4 saved templates", sidebar badge "Flagged students 1"
   - What happens:
     - The Learning insights page has no "decisions" anywhere, so nothing matches the 23/22.
     - "Templates" is called "Drafts and saved" in Create assessment.
     - The Flagged badge shows 1 while the card says "2 high priority" and the list shows "Open 3". The badge was absent at the start even though 2 students were high priority.
   - Why: The counts and words don't match between pages, so the teacher can't trust the numbers.
   - Severity: 2
   - Viewport: both

6. **EA3-06**
   - Screens: T3 Review header, S6 Result page, P1 Parent home
   - Heuristic: H4 Consistency (also H2)
   - Element: "Uploaded 11/12/2026", "Shared 11/10/2026", next to "Nov 12" / "Shared Nov 10" elsewhere
   - What happens: Some places use numeric month/day dates, others use "Nov 12".
   - Why: Two formats appear for the same date. For a school with German-speaking families, "11/10/2026" reads as 11 October, not 10 November.
   - Severity: 2
   - Viewport: both

7. **EA3-07**
   - Screen: T2 Review list
   - Heuristic: H2 Match with the real world
   - Element: right-hand column "Draft 50%", "Shared 100%", next to a "Shared" pill
   - What happens: A bare percent after "Draft" doesn't say whether it is the provisional score or how much of the review is done. On the Shared tab the word "Shared" appears twice per row.
   - Why: The label is ambiguous and partly redundant.
   - Severity: 1
   - Viewport: both

8. **EA3-08**
   - Screen: T2 Review list
   - Heuristic: H8 Aesthetic and minimalist design
   - Element: search field placeholder "Search by student or assessment"; tab counts
   - What happens: The placeholder is cut off ("…assessmen") at both widths. With a search active, the tabs still say "To review 8 / Shared 38" while showing no results.
   - Why: Truncated text, and counts that don't reflect the filtered view.
   - Severity: 1
   - Viewport: both

9. **EA3-09**
   - Screen: T3 Review, question view
   - Heuristic: H1 Visibility of system status (also H4)
   - Element: button "Save correction & verify" (appears after editing the extracted text)
   - What happens: After clicking it, the toast says "Text saved and the AI suggestion re-run." But the answer still shows "Not verified yet", the counter says "0 of 3 answers verified", and the button turns back into "Text is correct · verify". A second click is needed.
   - Why: The button promises an action ("verify") that doesn't happen. A teacher who trusts the label moves on with the answer unverified, which blocks sharing later with no obvious reason.
   - Severity: 3
   - Viewport: 1440

10. **EA3-10**
    - Screen: T3 Review, question view
    - Heuristic: H5 Error prevention
    - Element: "Extracted text" box vs "Original work" for Farida Q1
    - What happens: The scan shows only "A hundred.". I could append "It is the same length." to the extracted text, save it, and the simulated AI re-graded to 4/4, which I then verified. There was no warning that the text no longer matches the original work.
    - Why: The correction box exists to fix scanning slips, but it lets a teacher (or a slip of the keyboard) invent answer content that the student didn't write. That raises a grade with no check.
    - Severity: 3
    - Viewport: 1440

11. **EA3-11**
    - Screen: T3 Review, question view
    - Heuristic: H1 Visibility of system status (also H5)
    - Element: "Text is correct · verify"
    - What happens: Clicking it also switches "Your mark" from "AI draft · not approved yet" to "Approved by you", and the feedback label to "Approved by you". The AI mark and AI feedback get approved even though the teacher only confirmed the text.
    - Why: A hidden side effect. The label talks only about text, but it commits the mark and the feedback.
    - Severity: 2
    - Viewport: both

12. **EA3-12**
    - Screen: T3 Review, question view
    - Heuristic: H5 Error prevention
    - Element: Q3 "Unsure about h0urs. Compare with the original."
    - What happens: "Text is correct · verify" accepts the text with the flagged "h0urs" unchanged. There is no prompt, and the warning stays on screen next to "Text verified".
    - Why: The system knows the word is doubtful but lets it be verified with one click and no confirmation.
    - Severity: 2
    - Viewport: 1440

13. **EA3-13**
    - Screen: T3 Review, question view
    - Heuristics: H8 Aesthetic and minimalist design (also H2)
    - Element: mark panel
    - What happens:
      - "AI draft · not approved yet" appears twice.
      - In shared view "Shared mark" appears three times.
      - The row "Farida felt [Not sure] [Partly right] context only" puts the student's confidence next to a chip that is really the mark verdict. That chip changed from "Partly right" to "Right" when the mark changed.
      - At 1280 the "AI suggests 2 / 4" block wraps over 4 lines and the feedback box drops below the fold.
    - Why: Status is repeated and the labels are unclear, in a panel the teacher uses for every answer.
    - Severity: 2
    - Viewport: both (worse at 1280)

14. **EA3-14**
    - Screens: T3, T4, T5
    - Heuristic: H4 Consistency and standards
    - Element: "Approve & publish" (header), "Review and publish" (bottom), "Share results" / "Share corrected result" (dialog), "5 things to do before sharing"; "0 of 3 answers checked" vs "0 of 3 answers verified"
    - What happens: One action has three verbs (approve, publish, share). One state has two words (checked, verified).
    - Why: The teacher has to wonder whether these are different steps.
    - Severity: 2
    - Viewport: both

15. **EA3-15**
    - Screen: T4 Review, Summary
    - Heuristic: H5 Error prevention
    - Element: "Personal message for Farida" box, "Save message", "Review and publish"
    - What happens: I typed "Well done Farida, keep practising time." and clicked "Review and publish" without pressing "Save message". The share dialog then listed "Personal message: none". There was no prompt to save the typed text.
    - Why: An easy slip, typing and not saving, silently drops the teacher's message from the shared result. Only a careful read of the dialog catches it.
    - Severity: 3
    - Viewport: 1440

16. **EA3-16**
    - Screen: T4 Review, Summary
    - Heuristic: H4 Consistency (also H5)
    - Element: "Red flags · Fraction comparison may be recurring · High · Confirm / Dismiss" (Tarek)
    - What happens: One click on "Dismiss" dismisses a High flag, with toast "Red flag dismissed. It won't be shared." On the Flag case page (T11), dismissing a flag requires a written reason ("Give a reason for dismissing the flag.").
    - Why: The same decision has different safeguards in two places, and a high-priority flag can be dropped by one stray click.
    - Severity: 2
    - Viewport: 1440

17. **EA3-17**
    - Screen: T4 Review, Summary
    - Heuristic: H8 Aesthetic and minimalist design
    - Element: toast "Learning gap confirmed: Time conversion…" over the "Review and publish" button
    - What happens: The toast sits on top of the main call-to-action in the bottom-right corner for several seconds.
    - Why: It hides the next step.
    - Severity: 1
    - Viewport: 1440

18. **EA3-18**
    - Screen: T6 Reopen and correct
    - Heuristic: H4 Consistency and standards
    - Element: dialog "Cancel this correction?" with buttons "Cancel" and "Put back the shared version"
    - What happens: "Cancel" here means "don't cancel the correction", inside a dialog about cancelling.
    - Why: Ambiguous wording on a destructive choice. Button labels should say what each one does, e.g. "Keep correcting".
    - Severity: 2
    - Viewport: 1440

19. **EA3-19**
    - Screen: T6 Reopen and correct
    - Heuristic: H1 Visibility of system status
    - Element: dialog "Reopen this result to correct it?"
    - What happens: The dialog says only "Farida won't see this result while you correct it". The toast after reopening says "The student and parent can't see this result until you share it again."
    - Why: The parent is also affected, but the teacher only learns that after the action.
    - Severity: 1
    - Viewport: 1440

20. **EA3-20**
    - Screen: T7 Upload student work dialog
    - Heuristic: H1 Visibility of system status
    - Element: "Student" dropdown, "Assessment" dropdown
    - What happens: The Student list offered 16 names, without Farida Mansour and Hamza Fouad, even though the class has "18 students". Nothing explains why. The Assessment option "Science: Plants & Life Cycles · Plant life quick check" is cut off in the closed field.
    - Why: A teacher looking for Hamza can't find him and isn't told the reason.
    - Severity: 2
    - Viewport: 1440

21. **EA3-21**
    - Screen: T8 Students list
    - Heuristic: H7 Flexibility and efficiency
    - Element: column headers "Student / Shared / Average / Status"
    - What happens: The headers aren't interactive. There is no way to sort the 18 students by average or status.
    - Why: A frequent teacher task, "who is lowest?", needs manual scanning.
    - Severity: 1
    - Viewport: both

22. **EA3-22**
    - Screen: T9 Student profile, Send a message
    - Heuristic: H5 Error prevention
    - Element: "Send to Hamza"
    - What happens: After the error "Write a message for Hamza first." disappears (once you type), the button jumps up by one line. My first click on its old position missed.
    - Why: The layout shift causes mis-clicks.
    - Severity: 1
    - Viewport: 1440

23. **EA3-23**
    - Screens: T10 Flagged list, T11 Flag case
    - Heuristic: H4 Consistency and standards
    - Element: priority cards "High priority / Needs attention / Monitoring / Improving" and status chips "Open / New / Reviewed / Support given / Improving / Resolved / Dismissed"; button "Confirm flag"
    - What happens:
      - "Improving" is both a priority level and a status.
      - Pressing "Confirm flag" changes the status to "Reviewed by you", not "Confirmed".
      - Omar shows "84% average" with "High priority".
    - Why: Two overlapping classifications and mismatched verbs make it unclear what state a case is in.
    - Severity: 2
    - Viewport: both

24. **EA3-24**
    - Screen: T11 Flag case page
    - Heuristic: H3 User control and freedom
    - Element: entry under "Support given and what changed" ("Targeted practice · Comparing fractions · Dec 12"), and saved note "Talk with parent on Monday."
    - What happens: Once saved, neither can be edited or deleted. The page shows no controls for them, and "Edit/Delete" do not exist.
    - Why: A typo or wrong topic in a support record stays permanently and feeds the "what changed" analysis.
    - Severity: 2
    - Viewport: 1440

25. **EA3-25**
    - Screen: T12 Learning insights
    - Heuristic: H4 Consistency (also H2)
    - Element: "Common learning gaps — Topics where most students are below 60% or flagged, most common first"
    - What happens:
      - The list includes "Fraction models" (class average 83%, 4 students struggling) and "Weather patterns" (5 of 18 struggling).
      - It leaves out "Adding fractions" (44%, 3 of 4 students below 60%, "Falling" on the Topics tab).
      - On the Students tab, "Yassin Adel … -58 points since the first" is marked "No concern", although "Students requiring attention" claims to cover "falling marks".
    - Why: The page breaks its own stated rules, which misleads lesson planning.
    - Severity: 2
    - Viewport: both

26. **EA3-26**
    - Screen: T13 Create assessment
    - Heuristics: H5 Error prevention (also H3)
    - Element: "Unit" dropdown
    - What happens: With 2 questions added, changing Unit (e.g. to "Science: Weather & Water") empties "Your assessment" to "0 questions · 0 marks". There is no warning and no undo. I reproduced this three times.
    - Why: A single change to a dropdown silently throws away the teacher's question selection.
    - Severity: 3
    - Viewport: 1440

27. **EA3-27**
    - Screen: T13 Create assessment
    - Heuristic: H5 Error prevention
    - Element: whole Create form
    - What happens: I added a question and typed the title "Draft test", then clicked "Home" in the sidebar. There was no warning, and on return the form was empty ("0 questions").
    - Why: Leaving the page loses unsaved assessment work without asking.
    - Severity: 3
    - Viewport: 1440

28. **EA3-28**
    - Screen: T14 Drafts and saved
    - Heuristic: H3 User control and freedom
    - Element: items "Weather mini check … assigned to 18 students" with "Preview as student / Reuse / Assign"
    - What happens: Only unassigned drafts have Edit/Delete. An assessment assigned by mistake can't be unassigned, archived or deleted, and "Assign" is still offered at 18/18. Drafts carry no "Draft" label; the only cue is "assigned to 0 students".
    - Why: There is no way out after a wrong assignment, and the draft state is hard to see.
    - Severity: 2
    - Viewport: both

29. **EA3-29**
    - Screen: T14 Drafts and saved (also the My questions tab)
    - Heuristics: H8 Aesthetic and minimalist design (also H4)
    - Element: tab layout; text "1 questions", "1 marks"
    - What happens: Switching from the Create tab to "Drafts and saved" or "My questions" moves the page title and tabs to a narrower, centred column. The text also has grammar slips: "1 questions", "1 marks".
    - Why: The layout jump and the slips look unpolished.
    - Severity: 1
    - Viewport: both

30. **EA3-30**
    - Screen: T15 Add a question editor
    - Heuristic: H4 Consistency and standards
    - Element: first field labelled "Assessment"
    - What happens: Its options are units ("Science: Plants & Life Cycles"), the same list the Create tab labels "Unit". The page also says "Ready questions can be added to any template for their assessment" and "in 1 template".
    - Why: "Assessment", "unit" and "template" are used interchangeably.
    - Severity: 2
    - Viewport: both

31. **EA3-31**
    - Screen: T15 Add a question editor
    - Heuristic: H2 Match with the real world
    - Element: Marking criteria help text
    - What happens: Text such as "put alternatives on one line with “ / ” (spaces around the slash)… Words are matched as written, and “not …” in the answer is not credited." The placeholders ("Names the tool", "thermometer / temperature / degrees") come from a weather question while the unit is Plants.
    - Why: This is technical matching syntax for teachers, and the examples don't fit the chosen unit.
    - Severity: 1
    - Viewport: both

32. **EA3-32**
    - Screen: T15 Add a question editor
    - Heuristic: H5 Error prevention
    - Element: "Cancel"
    - What happens: After typing a question text and an expected answer and setting marks to 5, "Cancel" returned to My questions with no confirmation. All input was gone.
    - Why: A destructive exit next to "Save as draft" has no safeguard.
    - Severity: 2
    - Viewport: 1440

33. **EA3-33**
    - Screen: T16 Help requests
    - Heuristic: H2 Match with the real world
    - Element: requests from Hamza and Salma tagged "German"
    - What happens: The question, the student's words and all four quick-reply chips appear only in German. There is no translation. The Insights "Help asked" tab shows the same question in English, and the rest of the teacher's interface is English.
    - Why: An English-working teacher has to reply to text they may not understand, possibly by clicking German chips they can't read.
    - Severity: 2
    - Viewport: both

34. **EA3-34**
    - Screen: T16 Help requests
    - Heuristic: H5 Error prevention
    - Element: "Reply to Hamza Fouad" box
    - What happens: I filled it with "Du warst nah dran!", clicked "Home" and came back. The reply was gone, with no warning.
    - Why: Typed replies are lost silently.
    - Severity: 2
    - Viewport: 1440

35. **EA3-35**
    - Screen: T16 Help requests (and G2)
    - Heuristic: H1 Visibility of system status
    - Element: "Notes from parents · 1 new"
    - What happens: The parent's note ("Thank you, we will look at the thermometer at home.") created no teacher notification. It doesn't count in the sidebar "Help requests" badge. It appears only at the bottom of the Help requests page, below the student requests.
    - Why: The teacher isn't told that a parent wrote, and the note sits on a page named for something else.
    - Severity: 2
    - Viewport: both

36. **EA3-36**
    - Screens: S1 Student home, S6 Result page (also the student notifications)
    - Heuristic: H2 Match with the real world
    - Element: "Extra help — Requires additional support in fractions", "A mistake to watch — Incorrect comparison of fractions", notification tag "Additional Support"; teacher text "numerator and denominator", "different denominators"
    - What happens: Teacher and report phrasing is shown directly to a 9-year-old.
    - Why: Formal, clinical wording that a Grade 4 child may not understand and may find discouraging. Elsewhere the app does speak child language well ("everyone has something to practise!").
    - Severity: 2
    - Viewport: both

37. **EA3-37**
    - Screen: S2 My work
    - Heuristic: H6 Recognition rather than recall
    - Element: two cards "Science: Weather & Water · Due Sun, Dec 20, 2026"
    - What happens: The two cards differ only by "2 questions" vs "3 questions". The assessment names ("Weather mini check", "Weather and water review") appear only inside the send dialog. The list isn't sorted by due date (Dec 20, Dec 15, Dec 17, Dec 20).
    - Why: A child has to guess which paper is which, and can send the wrong one.
    - Severity: 2
    - Viewport: both

38. **EA3-38**
    - Screen: S3 Send work step 1
    - Heuristics: H9 Error recognition and recovery (also H4)
    - Element: disabled "Next →"
    - What happens: With no file chosen (with or without ratings), Next is just greyed out and nothing says why. The hint "Choose how you felt for every question to go on." appears only after a file is chosen. The teacher upload dialog instead shows "Choose the scanned pages first, or use a sample (demo)."
    - Why: A child gets a dead button with no explanation, and the behaviour differs from the teacher dialog.
    - Severity: 2
    - Viewport: both

39. **EA3-39**
    - Screen: S3 Send work step 1
    - Heuristic: H8 Aesthetic and minimalist design
    - Element: dialog for "Math: Fractions in Everyday Life" (6 questions)
    - What happens: At 1280×800 the six confidence rows fill the dialog. The main task, "Choose a photo or scan", and the "Next" button are below the fold and need scrolling inside the dialog. The Assessment field is cut off ("Math: Fractions in Everyday Lif").
    - Why: A child sees no file area and no Next button at first. The primary action is hidden behind secondary questions.
    - Severity: 2
    - Viewport: 1280 (fits at 1440 for 2-question assessments)

40. **EA3-40**
    - Screen: S8 Leaving with unsent typed text (Get help, Ask my teacher)
    - Heuristics: H5 Error prevention (also H1, H3)
    - Element: "What feels confusing?" box
    - What happens: I typed "I don't understand how water goes up.", clicked "My work" in the sidebar and came back. There was no warning; the box was closed and empty, and the language had reset to English. Likewise, closing the send dialog with × silently discards chosen ratings and the file.
    - Why: A child's typed question disappears without a word, and there is no draft or "Leave page?" prompt.
    - Severity: 2
    - Viewport: 1440

41. **EA3-41**
    - Screen: S7 Get help
    - Heuristic: H4 Consistency and standards
    - Element: "Language" select
    - What happens: I opened the small hint in English, then switched to "German (Deutsch)". The question changed to German, but the small hint stayed English ("What happens to a puddle on a warm day?"). The bigger hint and example came in German. The interface labels ("Did this help?", "Yes", "Not yet") stay English, and the language resets to English on return.
    - Why: The page mixes two languages, confusing exactly the child who needs the other language.
    - Severity: 2
    - Viewport: 1440

42. **EA3-42**
    - Screen: S7 Get help
    - Heuristic: H2 Match with the real world
    - Element: placeholder "I drew two pizzas…" under a weather question; green "Ready" badges in "Help on other questions"
    - What happens: The placeholder is unrelated to the question. "Ready" on a hint means nothing to a child.
    - Why: The wording doesn't fit the task or the child.
    - Severity: 1
    - Viewport: both

43. **EA3-43**
    - Screen: S5 My results
    - Heuristic: H1 Visibility of system status
    - Element: "New" badge on "Math: Fractions in Everyday Life · Shared Nov 10"
    - What happens: After I opened the result, it still showed "New" when I returned. The home banner "Your teacher shared a new result" also stayed.
    - Why: The read state isn't reflected.
    - Severity: 1
    - Viewport: both

44. **EA3-44**
    - Screen: P1 Parent home
    - Heuristics: H1 Visibility of system status (also H4)
    - Element: "At a glance — Working on: Plant vocabulary, Weather observations, Adding fractions"
    - What happens: "Comparing fractions" is missing from the home summary. Yet it is the first activity on "Practise at home" ("Came up in 2 checked assessments"), it is listed under Results › Math "Practising", and the child's own home says "Requires additional support in fractions".
    - Why: A parent who reads only the home page misses the main thing to work on, and the summary contradicts the other parent pages.
    - Severity: 2
    - Viewport: both

45. **EA3-45**
    - Screen: P2 Parent results
    - Heuristic: H4 Consistency and standards
    - Element: badge "-5 points since Sep 23" (Science), "-16 points since Oct 29" (Math)
    - What happens: A negative change is shown with an upward-trending arrow icon on an amber chip.
    - Why: The icon contradicts the number.
    - Severity: 1
    - Viewport: both

46. **EA3-46**
    - Screen: P3 Teacher feedback
    - Heuristic: H3 User control and freedom
    - Element: "We've read this" / "Add a short note"
    - What happens: After "We've read this" on the Fractions result, the card shows only "You marked this as read on 12/12/2026." The "Add a short note" option is gone, so a note can't be added later, and the read mark can't be undone.
    - Why: An order-dependent action with no way back. The parent has to know to write the note before marking as read.
    - Severity: 2
    - Viewport: 1440

47. **EA3-47**
    - Screen: P3 Teacher feedback
    - Heuristic: H2 Match with the real world
    - Element: feedback line "Check this part of your answer again: the fraction with the bigger bottom number is chosen."
    - What happens: This describes the child's mistake as a statement. A parent can read it as the rule to follow (choose the bigger bottom number).
    - Why: Unclear plain-language phrasing for parents. It can reinforce the very misconception it describes.
    - Severity: 2
    - Viewport: both

48. **EA3-48**
    - Screen: P4 Practise at home
    - Heuristics: H3 User control and freedom (also H5)
    - Element: "We practised this"
    - What happens: Each click logs a session with no undo. Two clicks on the same day gave "Practised 2× · last on Dec 12".
    - Why: An accidental double click inflates the practice record that the teacher may rely on, and it can't be corrected.
    - Severity: 2
    - Viewport: 1440

49. **EA3-49**
    - Screen: P4 Practise at home
    - Heuristic: H4 Consistency and standards
    - Element: "Activity language: Deutsch"
    - What happens: Only the activity body is translated ("Welches Stück ist größer?", "Sie brauchen: …"). The topic titles, "Came up in 2 checked assessments", "Ms. Raghda is following up in class" and "We practised this" stay English.
    - Why: The page is half translated.
    - Severity: 1
    - Viewport: both

50. **EA3-50**
    - Screen: G3 How the demo works (the only help in the app)
    - Heuristic: H10 Help and documentation
    - Element: sidebar "How the demo works" dialog
    - What happens: The dialog explains only the demo mechanics: simulated OCR, saved-data backup and reset. The same text appears for teacher, student and parent. There is no task help, such as how to send work, what "verify" means, or what a flag is, and nothing in child-friendly language for students.
    - Why: Help is easy to find, but it isn't focused on users' tasks. Inline hints partly make up for this.
    - Severity: 2
    - Viewport: both

51. **EA3-51**
    - Screen: T1 Teacher home
    - Heuristic: H8 Aesthetic and minimalist design
    - Element: six shortcut cards
    - What happens: At 1280×800 the cards wrap 5 + 1, leaving "Learning insights" alone on a second row.
    - Why: An unbalanced layout at a common laptop width.
    - Severity: 1
    - Viewport: 1280

#### Counts

Each violation is counted once, under its primary heuristic. Cross-references in the matrix don't add to these counts.

**Per heuristic**

| Heuristic | Count | IDs |
|---|---|---|
| H1 Visibility of system status | 8 | 04, 09, 11, 19, 20, 35, 43, 44 |
| H2 Match with the real world | 6 | 07, 31, 33, 36, 42, 47 |
| H3 User control and freedom | 5 | 01, 24, 28, 46, 48 |
| H4 Consistency and standards | 12 | 02, 05, 06, 14, 16, 18, 23, 25, 30, 41, 45, 49 |
| H5 Error prevention | 9 | 10, 12, 15, 22, 26, 27, 32, 34, 40 |
| H6 Recognition rather than recall | 2 | 03, 37 |
| H7 Flexibility and efficiency | 1 | 21 |
| H8 Aesthetic and minimalist design | 6 | 08, 13, 17, 29, 39, 51 |
| H9 Error recognition and recovery | 1 | 38 |
| H10 Help and documentation | 1 | 50 |
| **Total** | **51** | |

**Per severity**

| Severity | Count | IDs |
|---|---|---|
| 4 Catastrophe | 0 | — |
| 3 Major | 5 | 09, 10, 15, 26, 27 |
| 2 Minor | 33 | 01–06, 11–14, 16, 18, 20, 23–25, 28, 30, 32–41, 44, 46–48, 50 |
| 1 Cosmetic | 13 | 07, 08, 17, 19, 21, 22, 29, 31, 42, 43, 45, 49, 51 |
| 0 Not a problem | 0 | — |
