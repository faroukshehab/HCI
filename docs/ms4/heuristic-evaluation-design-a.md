# Heuristic evaluation of Design A (Brightpath, `study/design-a`)

**Evaluated:** `study/design-a` at commit `47ce3fb`, served on port 8443 (`vite preview` of a production build).
**Date:** 1 December 2026.
**Evaluator:** one expert evaluator (an AI assistant). Nielsen recommends 3–5 evaluators, so treat this as one evaluator's pass.

## Method

- **Browser and viewports:** a fresh, throwaway Google Chrome profile (headless, DevTools protocol) at **1440×900** and **1280×800**. Nothing from earlier sessions was stored.
- **Tasks walked through in order:**
  - T1: Student uploads an exam (Plants & Life Cycles, English, confidence for each question, a PNG file, then confirm).
  - T2: Teacher opens that submission, edits the extracted text, verifies the answers, reviews marks, gaps and flags, then publishes.
  - T3: Student opens the notification and the published result, uses "Get help with this question", opens the small hint and sends a question to the teacher.
  - T4: Parent opens Home, Results, Teacher feedback and Practise at home.
- **Other screens** were checked more briefly: teacher Home, Students, Flagged students, Create assessment (including Add a question), Help requests, Learning insights, and "How the demo works".
- **Evidence for each finding:**
  - screenshots in `screenshots/design-a/` (suffix `-1440` or `-1280`);
  - the exact on-screen text and element states, read from the page while the tasks ran;
  - text-size measurements: the share of visible text in each font size, per screen.
- **Severity (Nielsen):** 0 = not a problem, 1 = cosmetic, 2 = minor, 3 = major, 4 = usability catastrophe.
- **Not covered:** real participants, Safari or Firefox, screen readers, and touch devices.

## Summary

| Heuristic | Sev 4 | Sev 3 | Sev 2 | Sev 1 | Total |
|---|---|---|---|---|---|
| H1 Visibility of system status | – | – | 1 | 2 | 3 |
| H2 Match with the real world | – | – | 1 | 2 | 3 |
| H3 User control and freedom | – | – | 1 | – | 1 |
| H4 Consistency and standards | – | – | 2 | 1 | 3 |
| H5 Error prevention | – | – | – | – | 0 |
| H6 Recognition rather than recall | – | – | 1 | 1 | 2 |
| H7 Flexibility and efficiency | – | – | – | – | 0 |
| H8 Aesthetic and minimalist design | – | – | 2 | – | 2 |
| H9 Recognise, diagnose, recover from errors | – | – | – | 1 | 1 |
| H10 Help and documentation | – | – | – | 1 | 1 |
| **Total** | **0** | **0** | **8** | **8** | **16** |

No major (3) or catastrophic (4) problem was observed. Every task could be completed without help.

---

## H1 Visibility of system status

**Applied well**
- **Upload dialog (T1):** "Step 1 of 2" / "Step 2 of 2", and a counter "How sure were you? 0 of 2" that rises as questions are rated (`t1-03`).
- **Grading review (T2):**
  - the progress bar ("0 of 2 answers checked · 1 needs attention");
  - each question in the list shows "Not checked", "1 to check" or "Checked";
  - the header link reads "2 things to do before sharing" (`t2-02`);
  - the Summary checklist shows "Verify every answer 2/2" and so on (`t2-05`).
- **Messages after actions:**
  - "Text saved and verified.";
  - "Results published for Omar Hassan. Omar and their parent have been notified." (`t2-07`);
  - "Your teacher has received your question." (`t3-06`).
- **Student bell:** unread count, unread items tinted, "Mark as read" on each item (`t3-01`).

**Problems**

| ID | Screen and role | Element | What happens | Why it violates H1 | Sev | Tasks | Screenshot | How observed |
|---|---|---|---|---|---|---|---|---|
| A-H1-01 | My work (student) | Status line on the sent card | Right after sending, the card reads "Sent ✓ · reading your work", then "Sent ✓ · waiting for your teacher" | Suggests the file is being read. The status should describe what really happens: the file is never read, and processing is simulated | 1 | T1 | `t1-07-sent-status` | Card text read after selecting "Send to my teacher", and again 1.5 s later |
| A-H1-02 | Upload step 2 (student) | "Your work" row in the confirmation | Shows only "plants-scan.png · 1 KB". No image or page preview | The student can't see whether they picked the right photo before the irreversible send | 2 | T1 | `t1-06-upload-confirm` | The confirmation step contains no image element (`<img>` count 0) |
| A-H1-03 | Parent Home after switching role | Message in the bottom-right corner | The student's "Your teacher has received your question." is still shown after switching to Parent | The status belongs to another role's action, which is confusing when roles are switched between tasks | 1 | T3 → T4 | `t4-01-parent-home-1280` | Seen in the Parent Home screenshot taken right after the T3 help request |

## H2 Match between system and the real world

**Applied well**
- **Student wording:**
  - "Send your work", "I wrote my answers in";
  - confidence faces ("Very sure / A bit sure / Not sure");
  - "Something to work on", "A mistake that came back", "Let’s keep practising" (`t1-03`, `t3-02`).
- **Teacher order:** the review follows the real marking order: the student's answer (original work and extracted text) → the mark and feedback → the Summary (gaps, flags, personal message) → share (`t2-02`, `t2-05`).
- **Parent wording:** "Omar’s learning", "Doing well / Working on", "We’ve read this", "Practise at home" with everyday materials (`t4-01`, `t4-04`).

**Problems**

| ID | Screen and role | Element | What happens | Why it violates H2 | Sev | Tasks | Screenshot | How observed |
|---|---|---|---|---|---|---|---|---|
| A-H2-01 | Student bell; 72% demo result (student) | Notification type labels; the support line | Labels read "Learning Recommendation", "Additional Support", "Teacher Feedback"; the topic line reads "Incorrect comparison of fractions"; the result says "Requires additional support in fractions." | Adult, clinical wording on screens for 6–11-year-olds | 2 | T3 | `t3-01-bell`, `t3-07-demo-result` | Bell and result text read during T3 |
| A-H2-02 | Parent Results (parent) | Change line under each subject | "-13 points since Sep 23" (Science), "-16 points since Oct 29" (Math) | A bare signed number reads as a score drop without context; parents think in "was / is" | 1 | T4 | `t4-02-parent-results` | Page text read during T4 |
| A-H2-03 | Student bell; demo result (student) | "Demo example" badge | Shown on three notifications and on the 72% result | A system or meta term on a child's screen | 1 | T3 | `t3-01-bell`, `t3-07-demo-result` | Visible in both screenshots |

## H3 User control and freedom

**Applied well**
- **Upload:** step 2 has "Cancel" and "Go back and change"; the dialog's ✕ closes it without sending (`t1-06`).
- **Review:**
  - extracted text, marks and feedback can all be changed until sharing;
  - "Use AI suggestion" and "Save feedback";
  - "Reopen to correct" and "Cancel correction" after sharing;
  - the publish confirmation has Cancel (`t2-06`).
- **Help:** the "Ask my teacher" form has Cancel (`t3-05`).

**Problems**

| ID | Screen and role | Element | What happens | Why it violates H3 | Sev | Tasks | Screenshot | How observed |
|---|---|---|---|---|---|---|---|---|
| A-H3-01 | Upload step 2 and My work (student) | Sending is final | The dialog says "After you send it, you can’t change it or send it again." After sending, the card offers no action | A student who sent the wrong photo has no way out; only the teacher can fix it | 2 | T1 | `t1-06-upload-confirm`, `t1-07-sent-status` | Dialog text read; the sent card has no button |

## H4 Consistency and standards

**Applied well**
- **Buttons:** one primary, secondary and text-button style on every page.
- **Dialogs:** every confirmation uses the same layout, with Cancel on the left and the confirming action on the right.
- **Layout:** the same sidebar, breadcrumbs and "View as" switch for all three roles.

**Problems**

| ID | Screen and role | Element | What happens | Why it violates H4 | Sev | Tasks | Screenshot | How observed |
|---|---|---|---|---|---|---|---|---|
| A-H4-01 | Review submissions, review page, Summary, dialog (teacher) | Wording of the sharing action | Queue tab "Ready to share"; header status "Ready to share" next to the button "Approve & publish"; Summary button "Review and publish"; dialog "Share results?" with the button "Share results"; message "Results published…" | Two verbs for one action; the teacher may think they are separate steps | 2 | T2 | `t2-01-queue`, `t2-05-summary`, `t2-06-publish-dialog`, `t2-07-published` | Text read on each screen during T2 |
| A-H4-02 | Get help (student) | Step 4 | Step title "Ask my teacher"; button "Write to my teacher"; form button "Send to my teacher" | Three names for one action | 1 | T3 | `t3-03-help`, `t3-05-ask-teacher` | Labels read during T3 |
| A-H4-03 | My work; upload dialog; Get help (student) | Assessment names | Cards show the unit only ("Math: Fractions in Everyday Life"). The upload and help menus add the template for some ("Science: Plants & Life Cycles (Plant life quick check)", "…(Fractions check)") but not others | The same assessment is named differently on different screens | 2 | T1, T3 | `t1-02-my-work`, `t1-03-upload-step1`, `t3-03-help` | Menu options and card titles read |

## H5 Error prevention

**Applied well**
- **Upload:** "Next" stays disabled until a file is chosen and every question is rated. Files are checked before sending. A confirmation step warns that sending is final (`t1-03` to `t1-06`).
- **Review:** "Approve & publish" stays disabled until every answer is verified and every gap and flag is decided. A confirmation then lists exactly what will be shared (`t2-02`, `t2-06`).
- **Double clicks:** confirm buttons act only once (verified in the regression tests).

**Problems:** none observed in the four tasks or the other screens.

## H6 Recognition rather than recall

**Applied well**
- **Grading screen:** the question, original work, extracted text, AI mark, teacher mark and maximum are side by side. "Why the AI suggests", the marking guide and the expected answer are one click away (`t2-02`, `t2-03`).
- **Upload confirmation:** repeats the assessment, language, file and each confidence rating (`t1-06`).
- **Help:** opened from a result question, Get help is already on that question (Q2 pollination selected, `t3-03`).

**Problems**

| ID | Screen and role | Element | What happens | Why it violates H6 | Sev | Tasks | Screenshot | How observed |
|---|---|---|---|---|---|---|---|---|
| A-H6-01 | My work (student) | Assessment cards | Two cards are both titled "Math: Fractions in Everyday Life": one to send (6 questions), one finished ("Results are ready"). The template name that tells them apart isn't shown | The student must remember which fractions assessment is which | 2 | T1, T3 | `t1-02-my-work` | Card text read |
| A-H6-02 | Upload dialog at 1280 (student) | "Assessment" menu | The selected value is cut off: "Science: Plants & Life Cycles (P…" | The template name, the only distinguishing part, is hidden | 1 | T1 | `t1-03-upload-step1-1280` | Visible in the screenshot |

## H7 Flexibility and efficiency of use

**Applied well**
- **Review shortcuts:** J/K to move between questions, S for the Summary, ? for the list.
- **"Accept 4 / 4"** confirms the AI mark in one click.
- **"Get help with this question"** goes straight from a result to help on that question.
- **Search** on Review submissions and Students.
- **Reuse** and **Assign practice** in Create assessment.

**Problems:** none that affect the study tasks. Shortcuts exist only in the review, which is where they matter.

## H8 Aesthetic and minimalist design

**Applied well**
- **Student pages:** few elements, large type (no text under 15px on Student Home, My work or Get help).
- **Review:** two columns, with secondary detail collapsed (`t2-02`).
- **Summary:** numbered sections, with "Confidence vs. answer" and "Correction history" collapsed (`t2-05`).

**Problems**

| ID | Screen and role | Element | What happens | Why it violates H8 | Sev | Tasks | Screenshot | How observed |
|---|---|---|---|---|---|---|---|---|
| A-H8-01 | Teacher and parent pages | Secondary and table text | Share of visible text at 12–13px: Review submissions 67%, review question 53%, Summary 52%, Students 62%, Flagged students 65%, Learning insights 63%, Add a question 60%; Parent Home 38%, Parent Results 41%. Student pages: 0% | Much of the information the tasks rely on (row details, table cells, status lines) sits at the smallest size, which makes it hard to read and scan | 2 | T2, T4 | `t2-01-queue`, `t2-02`, `t4-01`, `t4-02` | Text-size measurement on each page at both widths (identical at 1440 and 1280) |
| A-H8-02 | Review question at 1280 (teacher) | AI-suggestion box | "AI suggests 4 / 4" breaks over four lines next to "Your mark 4 / 4"; "Simulated · only you see this" wraps too | The two marks the teacher compares are hard to read side by side | 2 | T2 | `t2-02-review-question-1280` | Visible in the screenshot; fine at 1440 |

## H9 Help users recognise, diagnose and recover from errors

**Applied well**
- **Wrong file type:** "“homework.txt” can’t be sent because it is a .txt file. Please choose a photo (JPG or PNG) or a PDF of your work." (`t1-04`)
- **Publishing blocked:** the reason is visible (the "2 things to do before sharing" link and the Summary checklist).

**Problems**

| ID | Screen and role | Element | What happens | Why it violates H9 | Sev | Tasks | Screenshot | How observed |
|---|---|---|---|---|---|---|---|---|
| A-H9-01 | Upload step 1 (student) | Disabled "Next" | "Next" stays disabled until a file is chosen and every question is rated. Only the counter "0 of 2" hints at the ratings; nothing says a file is also needed | A child may not know why "Next" doesn't work | 1 | T1 | `t1-03-upload-step1` | "Next" read as disabled before choosing a file and rating |

## H10 Help and documentation

**Applied well**
- **Get help:** the four-step ladder with "Start with a small hint. Each step helps a bit more, but never gives you the answer." (`t3-03`, `t3-04`)
- **"How the demo works":** explains simulated OCR and grading, the teacher's decisions and sharing (`o-08`).
- **Inline notes:** "Demo: your file isn’t read…" in the upload dialog; "Nothing is visible to Omar … until you confirm sharing" in the Summary.

**Problems**

| ID | Screen and role | Element | What happens | Why it violates H10 | Sev | Tasks | Screenshot | How observed |
|---|---|---|---|---|---|---|---|---|
| A-H10-01 | Review page and Summary (teacher) | Terms such as "learning gap", "red flag", "Flag to decide", "verify" | No in-place explanation. Tooltips appear only on hover (35 in the app); "How the demo works" explains the system, not these decisions | A first-time teacher (a study participant) must infer what confirming a gap or flag does | 1 | T2 | `t2-05-summary` | Page inspected; tooltips counted from `title` attributes |

---

## Top 10 issues

| # | ID | Issue | Sev | Tasks |
|---|---|---|---|---|
| 1 | A-H4-01 | "Publish" and "share" used for the same action | 2 | T2 |
| 2 | A-H8-01 | Most teacher and parent text is 12–13px | 2 | T2, T4 |
| 3 | A-H8-02 | AI and teacher marks cramped at 1280 | 2 | T2 |
| 4 | A-H6-01 | Two identical "Math: Fractions in Everyday Life" cards | 2 | T1, T3 |
| 5 | A-H4-03 | Assessment names differ between cards and menus | 2 | T1, T3 |
| 6 | A-H1-02 | No preview of the chosen file before the final send | 2 | T1 |
| 7 | A-H2-01 | Adult wording on child screens (notification types, "Requires additional support…") | 2 | T3 |
| 8 | A-H3-01 | A sent upload can't be withdrawn by the student | 2 | T1 |
| 9 | A-H9-01 | Disabled "Next" doesn't say a file is needed | 1 | T1 |
| 10 | A-H4-02 | "Ask my teacher" / "Write to my teacher" / "Send to my teacher" | 1 | T3 |

---

## Proposed change list for Design B

- **ALLOWED** = interface or design only.
- **NOT ALLOWED** = would change content, data, features or workflows (listed under future work).
- **Must** = severity 3–4 or affects a study task; **Should** = severity 2 outside the tasks; **Could** = the rest.

### Must

| Change | Fixes | Heuristics | Screens | Description | Effort | Risk to R1–R12 / tests | Status |
|---|---|---|---|---|---|---|---|
| B-01 | A-H4-01 | H4 | Review submissions, review header, Summary, publish dialog, messages | Use "share" everywhere: "Approve & share", "Review and share", "Share results", "Results shared with …". The queue tab already says "Ready to share" | S | None to R12 (same gate and dialog). Browser tests that match "Approve & publish" / "Results published" need their text updated | ALLOWED |
| B-02 | A-H8-01 | H8 | Teacher review, queue, Summary; parent Home and Results | Raise content text (row details, table cells, status lines) from 12–13px to at least 14px; keep 12px only for true captions | M | None to R1–R12. Check the no-overflow tests at 1280 | ALLOWED |
| B-03 | A-H8-02 | H8 | Review question | Score box: label above value, no wrapping at 1280 (stack the two cells if narrow) | S | None | ALLOWED |
| B-04 | A-H6-01, A-H4-03, A-H6-02 | H6, H4 | My work cards; upload and Get help menus | Show the template name on every card and in every menu in one format ("Fractions check · Math: Fractions in Everyday Life"); give the menu the full dialog width so nothing is cut off. Template names already exist in the data | S | None to data. Browser tests that find cards by title text may need adjusting | ALLOWED |
| B-05 | A-H1-02 | H1 | Upload step 2 | Show a thumbnail of each chosen image (local preview only; the file is still not read for marking) and the number of pages | M | R2: keep the "file isn’t read" note accurate ("isn’t read for marking"). No data change | ALLOWED |
| B-06 | A-H9-01 | H9 | Upload step 1 | Under the disabled "Next", say what is missing: "To continue: choose your file and rate every question" | S | None | ALLOWED |
| B-07 | A-H4-02 | H4 | Get help | One name: "Ask my teacher" for the step, its button and the form's send button ("Send to my teacher" can stay as the final action) | S | Help browser test matches "Write to my teacher"; update it | ALLOWED |
| B-08 | A-H1-01 | H1, H2 | My work | Neutral status while processing: "Sent ✓ · getting it ready for your teacher" | S | None | ALLOWED |
| B-09 | A-H1-03 | H1 | All roles | Clear any visible message when the role is switched | S | None | ALLOWED |
| B-10 | A-H2-02 | H2 | Parent Results | Replace "-13 points since Sep 23" with "Latest 75% · was 88% on Sep 23"; same numbers, plainer words | S | None | ALLOWED |
| B-11 | A-H10-01 | H10 | Review Summary | A one-line "What this means" under Learning gaps and Red flags (for example "Confirm to share this topic with the student and parent as something to practise") | S | None | ALLOWED |

### Should / Could

None beyond the list above: every ALLOWED change found affects a study task, so all are in Must. B-08, B-09 and B-10 are severity 1 and the cheapest to drop if time is short.

### NOT ALLOWED (future work)

| Idea | Fixes | Why not allowed |
|---|---|---|
| Let a student withdraw a sent upload while it waits for review | A-H3-01 | New feature and workflow |
| Child-friendly wording of the four demo notification types and "Requires additional support in fractions" | A-H2-01 | That wording is predefined demo content, required as written |
| Hide the "Demo example" badge on student screens | A-H2-03 | Demo data must stay clearly identified (an earlier requirement) |
| A German interface for students | (H2, general) | New feature (localisation) |
| A first-use guided tour for teachers | A-H10-01 | New feature and content |
