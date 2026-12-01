# Heuristic audit of Design B (Brightpath, `study/design-b`)

**Audited:** `study/design-b` after Chunk 5, compared with the Phase 2 evaluation of Design A (`heuristic-evaluation-design-a.md`, commit `47ce3fb`).
**Date:** 1 December 2026.
**Evaluator:** one expert evaluator (an AI assistant), the same one who evaluated A and designed B. Nielsen recommends 3–5 independent evaluators; a designer auditing their own design is likely to be too kind to it. Treat the severities below as one biased evaluator's pass, to be checked by the usability study.

## Method

Same as for A, so the two documents can be compared:

- **Browser and viewports:** Google Chrome, fresh data, **1440×900** and **1280×800**. Spot checks at 390px for the screens changed in Chunk 5.
- **Tasks walked through:** T1–T4 exactly as in the Phase 2 method, plus the other screens (teacher Home, Students, Flagged students, Create assessment and Add a question, Help requests, Learning insights, How the demo works).
- **Evidence for each finding:**
  - the after-screenshots in `screenshots/design-b/`, with the same file names as A's;
  - text-size census: the share of visible text under 14px on every page (same script for A and B);
  - stored-data diffs between A and B for every task path that writes data (see "Parity" below).
- **Severity (Nielsen):** 0 = not a problem, 1 = cosmetic, 2 = minor, 3 = major, 4 = catastrophe.
- **Rule for this audit:** a heuristic is only marked as applied on a screen where a change was implemented and checked in the browser. A cell with "–" means no change was made there and no problem was found in either design.
- **Not covered:** real participants, Safari or Firefox, screen readers, touch devices.

## Summary

| Heuristic | A: sev 2 | A: sev 1 | B: sev 2 | B: sev 1 | What happened to A's findings |
|---|---|---|---|---|---|
| H1 Visibility of system status | 1 | 2 | – | 1 | All three fixed (B-08, B-05, B-09); one new sev-1 note (bell after reopen, also in A) |
| H2 Match with the real world | 1 | 2 | – | 2 | A-H2-02 fixed (B-10); A-H2-01 partly (B-22); A-H2-01 labels and A-H2-03 remain (demo content) |
| H3 User control and freedom | 1 | – | – | 2 | A-H3-01 eased to sev 1 (B-05, B-17 "Change"); browser Back not guarded (B-15 compromise) |
| H4 Consistency and standards | 2 | 1 | – | 1 | A-H4-01 (B-01), A-H4-02 (B-07) fixed; A-H4-03 fixed for My work and menus, results still name the unit |
| H5 Error prevention | – | – | – | – | Kept; strengthened by B-06, B-15, B-18 |
| H6 Recognition rather than recall | 1 | 1 | – | – | Both fixed (B-04) |
| H7 Flexibility and efficiency | – | – | – | – | Kept; B-16, B-19 cut clicks |
| H8 Aesthetic and minimalist design | 2 | – | – | – | Both fixed (B-02, B-03) |
| H9 Recognise, diagnose, recover | – | 1 | – | – | Fixed (B-06); three more errors reworded (B-27) |
| H10 Help and documentation | – | 1 | – | – | Fixed (B-11) |
| **Total** | **8** | **8** | **0** | **7** | |

No major (3) or catastrophic (4) problem was observed in either design.

## A's findings, one by one

| A finding | Sev in A | Change in B | Status in B | Evidence |
|---|---|---|---|---|
| A-H1-01 "Sent ✓ · reading your work" | 1 | B-08 | Fixed: "Sent ✓ · getting it ready for your teacher" | `t1-07-sent-status` |
| A-H1-02 No preview before sending | 2 | B-05 | Fixed: thumbnails at step 1 and step 2 (memory only, never stored) | `t1-05-upload-ready`, `t1-06-upload-confirm` |
| A-H1-03 Toast from the previous role | 1 | B-09 | Fixed: cleared on role switch | `t4-01-parent-home` |
| A-H2-01 Adult wording on the child's screens | 2 | B-22 (heading only) | Partly: "A mistake that came back" → "Watch out for". The notification labels and the topic text are demo content and unchanged (content parity) | `t3-01-bell`, `t3-07-demo-result` |
| A-H2-02 "-13 points since Sep 23" | 1 | B-10 | Fixed: "Latest 83% · was 88% on Sep 23", arrow matches the direction | `t4-02-parent-results` |
| A-H2-03 "Demo example" badge on a child's screen | 1 | – | Remains (content; now 14px instead of 13px) | `t3-01-bell` |
| A-H3-01 Sending is final | 2 | B-05, B-17 | Eased to sev 1: the student sees the photo and can "Change" any row before sending. After sending it is still final (system rule, same as A) | `t1-06-upload-confirm` |
| A-H4-01 publish / share | 2 | B-01 | Fixed: "share" everywhere | `t2-05-summary`, `t2-06-publish-dialog`, `t2-07-published` |
| A-H4-02 Three names for "ask the teacher" | 1 | B-07 | Fixed: "Ask my teacher" (step and button), "Send to my teacher" (send) | `t3-03-help`, `t3-05-ask-teacher` |
| A-H4-03 Assessment named differently | 2 | B-04 | Fixed on My work, upload menu, Student Home and Get help. My results and the result page still name the unit (compromise) | `t1-02-my-work`, `t3-03-help` |
| A-H6-01 Two identical fractions cards | 2 | B-04 | Fixed: "Math: Fractions in Everyday Life" (to send) vs "Fractions check" (sent) | `t1-02-my-work` |
| A-H6-02 Menu cut off at 1280 | 1 | B-04 | Fixed: full-width menu | `t1-03-upload-step1-1280` |
| A-H8-01 12–13px text | 2 | B-02 + fixes | Fixed: under 14px on teacher and parent pages 35–75% → 0–4% (table below) | text census |
| A-H8-02 "AI suggests 4 / 4" over four lines at 1280 | 2 | B-03 | Fixed: one line at 1440 and 1280 | `t2-02-review-question-1280` |
| A-H9-01 Disabled "Next" without a reason | 1 | B-06 | Fixed: live checklist and a sentence naming what is missing | `t1-03-upload-step1` |
| A-H10-01 No explanation of gap / flag decisions | 1 | B-11 | Fixed: "What this means" under Learning gaps and Red flags | `t2-05-summary` |

## Problems still found in B

| ID | Heuristic | Screen | What happens | Sev | Why not fixed |
|---|---|---|---|---|---|
| B-H1-01 | H1 | Student bell after a reopen | "Your teacher shared a new result" stays in the bell after the teacher reopens the result; it opens My results, where the result is hidden | 1 | System behaviour, identical in A; listed as a compromise |
| B-H2-01 | H2 | Student bell | Type labels "Learning Recommendation", "Additional Support", "Teacher Feedback" | 1 | Demo content (A-H2-01 remainder) |
| B-H2-02 | H2 | Student bell, 72% result | "Demo example" badge | 1 | Demo content (A-H2-03) |
| B-H3-01 | H3 | My work | Work can't be changed after sending | 1 | System rule (A-H3-01, eased) |
| B-H3-02 | H3 | Get help, Teacher feedback, Help requests, Flag case, Send to student | Browser Back with unsent text loses it without the "Leave without sending?" warning that the sidebar, role switch and bell now give | 1 | Would need routing changes; compromise approved in Chunk 2 |
| B-H4-01 | H4 | My results, result page | Results still name the unit only, while My work uses the template name | 1 | Outside B-04's approved scope; compromise |
| B-H8-01 | H8 | Avatars, counters, score ring "%" | 13px (initials, counts, the "%" glyph). Content text is 14px or more | 1 | B's type rule allows 13px for counters only; A uses 12px here |

## Heuristic × screen matrix

✓ = change made and checked in the browser on this screen (change ID). ✗ = remaining problem (ID above). – = no change, no problem found.

| Screen | H1 | H2 | H3 | H4 | H5 | H6 | H7 | H8 | H9 | H10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Sidebar, top bar, role switch (all roles) | ✓ B-09, B-13 | – | – | ✓ B-13, B-14 | – | ✓ B-13 | ✓ B-14 (focus ring) | ✓ B-02, B-12 | – | – |
| Teacher Home | ✓ B-27 | – | – | – | – | ✓ B-13 | – | ✓ B-02 | – | ✓ B-27 |
| Review submissions | ✓ B-27 | – | – | ✓ B-01 | – | – | – | ✓ B-02, B-24 | – | ✓ B-27 |
| Review question (T2) | ✓ B-18, B-19 | – | – | ✓ B-01 | ✓ B-18 | ✓ B-18, B-19 | ✓ B-19 | ✓ B-02, B-03 | ✓ B-18 | – |
| Review Summary (T2) | ✓ B-18 | – | – | ✓ B-01 | ✓ B-18 | ✓ B-18 | – | ✓ B-02 | ✓ B-18 | ✓ B-11 |
| Share dialog, reopen, cancel dialogs | – | – | – (checked: Cancel, Esc) | ✓ B-01 | – | – | – | ✓ B-02 | – | – |
| Students | – | – | – | – | – | – | – | ✓ B-02, B-24 | – | – |
| Student profile | ✓ B-27 | – | ✓ B-15 | – | ✓ B-15 | – | – | ✓ B-02, B-24 | – | – |
| Flagged students | ✓ B-27 | – | – | – | – | – | – | ✓ B-02, B-24 | – | ✓ B-27 |
| Flag case | – | – | ✓ B-15 | – | ✓ B-15 | – | – | ✓ B-02, B-24 | – | – |
| Learning insights (5 tabs) | ✓ B-27 | – | – | – | – | – | – | ✓ B-02 | – | ✓ B-27 |
| Create assessment | – | – | – | – | – | – | – | ✓ B-02, B-28 | ✓ B-27 | – |
| Add a question | – | – | – | – | – | – | – | ✓ B-02 | – (messages already say how to fix) | – |
| Help requests | ✓ B-25, B-27 | – | ✓ B-15 | ✓ B-25 | ✓ B-15 | ✓ B-25 | – | ✓ B-02 | – | ✓ B-27 |
| Teacher upload dialog | – | – | – (checked: Cancel, Esc) | – | – | – | – | ✓ B-02 | – | – |
| Bell (student, parent) | ✓ B-26; ✗ B-H1-01 | ✗ B-H2-01, B-H2-02 | – | – | – | – | – | ✓ fix 6c8e915 | – | – |
| Student Home (T1) | – | – | – | ✓ B-04 | – | ✓ B-16 | ✓ B-16 | – | – | – |
| My work (T1) | ✓ B-08, B-17 | ✓ B-08 | ✗ B-H3-01 | ✓ B-04 | – | ✓ B-04, B-17 | – | ✓ B-17 | – | – |
| Upload dialog (T1) | ✓ B-05, B-06, B-17 | – | ✓ B-17 | ✓ B-04 | ✓ B-06 | ✓ B-05, B-17 | – | ✓ B-17 | ✓ B-06 | – |
| My results | – | – | – | ✗ B-H4-01 | – | – | – | – | – | – |
| Result page (T3) | – | ✓ B-22 | – | ✗ B-H4-01 | – | – | – | ✓ B-22 | – | – |
| Get help (T3) | ✓ B-20, B-21 | ✓ B-21 | ✓ B-15; ✗ B-H3-02 | ✓ B-04, B-07 | – | ✓ B-20 | – | – | – | – |
| Parent Home (T4) | ✓ B-23 | – | – | – | – | ✓ B-23 | ✓ B-23 (0 clicks) | ✓ B-02 | – | – |
| Parent Results (T4) | – | ✓ B-10 | – | – | – | – | – | ✓ B-02, B-10 | – | – |
| Teacher feedback (T4) | – | – | ✓ B-15 | – | ✓ B-15 | – | – | ✓ B-02, fix 689f496 | – | – |
| Practise at home (T4) | – | – | – | – | – | – | – | ✓ fix 689f496 | – | – |
| How the demo works | – | – | – | ✓ B-01 | – | – | – | – | – | – |

**Empty and processing states (H1, H10):** every empty state on the teacher pages and parent Results now says what will appear and when (B-27). Processing states: "Sent ✓ · getting it ready for your teacher" (B-08); the review queue's "Reading the work" state keeps its clock icon and word (B-24).

**Dialogs (H3, H4):** all nine dialogs were checked. Each has Cancel before the main action, closes with Esc and a backdrop click, and ConfirmDialog keeps keyboard focus inside. This was already true in A, so no change is claimed.

## H9: every error message on these screens, with B's wording

"Changed" means changed in B. Every other message was already specific and said how to recover, so it was kept.

| Screen | When | B wording | Changed? |
|---|---|---|---|
| Upload dialog (student) | Wrong file type | "That file didn’t work. “homework.txt” can’t be sent … Please choose a photo (JPG or PNG) or a PDF of your work." | Heading "That file didn’t work." added in Chunk 2 |
| Upload dialog (student) | Empty, too big, fake file, too many files | "“x” is empty. Please choose the file again." / "“x” is too big (21.0 MB). Please choose a file smaller than 20 MB." / "“x” doesn’t look like a real PNG file. Please take the photo or scan again." / "Please choose at most 10 files (you chose n)." | Same heading added |
| Upload dialog (student) | "Next" still disabled | "To go on, choose your photo or scan, and choose how sure you felt for every question." (and shorter variants) | New (B-06) |
| Teacher upload dialog | Nothing chosen | "Choose a student and an assessment." / "Choose the scanned pages first, or use a sample (demo)." | No |
| Review (teacher) | Share blocked | "This result can’t be shared yet. See “Before you can share”." | Yes, "published" → "shared" (B-01) |
| Flag case | Record support | "Describe the support you gave." / "Choose the date of the support." | No |
| Flag case | Dismiss / resolve | "Give a reason for dismissing the flag." / "Say what shows the student no longer needs support." | No |
| Send to student (profile, Flag case, Summary) | Empty message, no topic, duplicate | "Write a message for Lina first." / "Choose a topic." / "Write a message first." / "Lina Adel already has this exact message. Nothing was sent again." | No |
| Help requests | Empty reply | "Write a reply first." (the button is also disabled until there is text) | No |
| Create assessment | Save without title or questions | "To save, add a title (step 1) and at least one question (step 2)." | Yes (B-27); A: "Add a title and at least one question first." |
| Create assessment / Flag case | Assign to students who already have it | "Everyone you chose already has this template, so nothing was assigned again. Choose other students." | Yes (B-27) |
| Flag case, Learning insights | "Assign practice" with no practice questions | "There are no practice questions for this topic yet, so nothing was assigned." | Yes (B-27); A: "No questions found for this topic." |
| My questions | Delete a question that is in use | "This question is used in a template or student work, so it can’t be deleted." | No |
| Drafts and saved | Delete an assigned template | "This template is assigned to students, so it can’t be deleted." | No |
| Add a question | Validation (listed under "Check and save") | "Write the question text." / "Choose or name a topic." / "Maximum marks must be a whole number from 1 to n." / "Write the expected answer." / "Add at least one marking criterion." / "The criteria add up to n marks, but the question is worth m." / "Wrong idea n: add the wording that shows it." / "Wrong idea n: the mark cap must be below the maximum." / "The expected answer only earns n of m marks with these criteria. Add its wording to the criteria, or change the expected answer." / "An empty answer would earn marks. Check the criteria." | No (system validation in `assessmentData.ts`) |
| Student result link | Result reopened | "Your teacher is checking this result again. You’ll be told when it’s ready." | No |
| Any page | Address of a missing or hidden record | "That assessment couldn’t be found. Please reload the page." / "Not found" page | No |
| Any page | Browser storage failed | "That change couldn’t be saved in this browser, so it may be lost when you reload. Nothing was shared." and the banner "Brightpath couldn’t safely save changes in this browser. Keep this page open; saved records were left untouched." | No |
| How the demo works | Backup or reset failed | "… could not be restored. Nothing was changed." / "The current data could not be backed up, so nothing was reset." | No |

## Text under 14px, A → B, every page (1280×800; 1440×900 gives the same numbers)

Share of visible characters below 14px; same script and fresh data in both. Dialogs and the bell are measured inside the dialog or panel.

| Page | A | B | Page | A | B |
|---|---|---|---|---|---|
| Teacher Home | 39% | 0% | Help requests | 39% | 0% |
| Review submissions | 66% | 3% | Teacher upload dialog | 77% | 0% |
| Review question (T2) | 56% | 0% | Bell (teacher) | 50% | 0% |
| Review Summary (T2) | 52% | 0% | Student Home | 0% | 0% |
| Students | 62% | 4% | My work | 0% | 0% |
| Student profile | 35% | 0% | Send-work dialog | 0% | 0% |
| Flagged students | 65% | 1% | My results | 1% | 1% |
| Flag case | 57% | 0% | Result page | 0% | 0% |
| Insights: Overview | 63% | 1% | Get help | 0% | 0% |
| Insights: Topics | 65% | 0% | Bell (student) | 87% | 0% |
| Insights: Students | 75% | 2% | Parent Home | 37% | 0% |
| Insights: Confidence | 72% | 1% | Parent Results | 41% | 0% |
| Insights: Help asked | 46% | 1% | Teacher feedback | 9% | 0% |
| Create assessment | 45% | 0% | Practise at home | 18% | 0% |
| Drafts and saved | 67% | 0% | | | |
| My questions | 53% | 0% | | | |
| Add a question | 60% | 0% | | | |

What remains under 14px in B: initials in avatars, count badges and the "%" in score rings (13px; A: 12px). No B page has more small text than A.

## Overflow

No horizontal overflow and no element wider than the main area on any of the 31 page states above, at 1440×900 and at 1280×800. Parent pages and the changed teacher pages were also checked at 390px.

## Parity checks (stored data, A vs B, timestamps and generated IDs masked)

| Path | Result |
|---|---|
| First load, fresh browser | Identical without masking: SHA-256 `bcfec727…`, 218,679 bytes |
| T1 upload (sample scan, both questions rated, send, simulated processing) | Identical when both runs use the same clock: whole store `00643e46…`, upload record `7d952afd…`, 218,616 bytes. Without a fixed clock the two uploads differ in the simulated answer text and AI marks, in A as much as in B: `analyzeSubmission` seeds the sample answer from the upload ID `upload-<Date.now()>`. This is existing system behaviour, not a design difference, but it means two study participants can get different answers to review in T2 |
| T2 edit path, no-edit path, Q2-feedback-only path | Identical (`3cb507d5…`, `f89a7a68…`; Chunks 3–4) |
| T3 help request | Identical (`a138d0d1…`, whole store `de6a3b09…`) |
| T4 parent: note + "Mark as read", "We practised this" | Identical: whole store `afb4a817…` |
| Teacher: build, save and assign a template; flag support, note, dismiss; message to a student; help reply; parent note "Mark as seen" | Identical: whole store `e9f1334c…`; templates, assignments, supportCases, notifications, helpRequests and parentReads each identical |
| Teacher: a new question in My questions | Identical: whole store `b08004cb…` |

## R1–R12 (MS2 §4 user requirements) on B

B changed only `src/App.tsx` (presentation and wording) and `src/index.css`, plus the storage key and the "Version 2" label. Grading, OCR simulation, the share gate, visibility, notifications, support and insights logic are untouched (`git diff 47ce3fb` shows no logic change in any other source file, and no change to a data-writing handler in `App.tsx`).

| Req. | Requirement (short) | Checked on B | Result |
|---|---|---|---|
| R1 | Less manual grading | Marks and feedback arrive pre-filled; "Verify and go to next" (B-19) cuts T2 from 10 to 8 clicks; data suite `bank.cjs` grades 288 answers | Met |
| R2 | Accept scanned or photographed work | Student upload (photo or PDF, up to 10 files, type/size/empty checks) and teacher upload; T1 diff identical to A | Met |
| R3 | Extract answers; teacher verifies and corrects text | Edit-text and verify paths in T2; diffs identical to A | Met |
| R4 | AI grades reviewable and changeable | Mark and feedback changes, `markHistory`, mixed-path diff identical to A | Met |
| R5 | Clear information behind grading and analysis | "Why the AI suggests n" with credited and missing criteria; "What this means" (B-11) | Met |
| R6 | Learning gaps and recurring mistakes | Summary gaps and flags; Learning insights "Common learning gaps" and "Recurring mistakes" | Met |
| R7 | Students who may need support | Flagged students and Flag case; support, note and dismiss diffs identical to A | Met |
| R8 | Personalised feedback | Personal message on the Summary; "Send to student"; diff identical to A | Met |
| R9 | Students see confirmed results and feedback | Reviewed-but-not-shared and reopened results are hidden from the student and parent lists, direct links ("Not found") and Home; shown after sharing | Met |
| R10 | Ask for help | Hint → example → ask the teacher; teacher reply; diffs identical to A | Met |
| R11 | Create and reuse templates | Build, save, assign a template; diff identical to A | Met |
| R12 | Teacher in control before release | Share gate is still only `getPublishBlockers` (unchanged); B-18 shows the open items; the browser suite's "Publishing gate unchanged" check passes | Met |
