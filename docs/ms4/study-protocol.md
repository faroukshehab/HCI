# Study protocol

## Design
- Within-subjects (paired). IV: interface design (A = Version K, B = Version M).
  DV: SUS score (0–100) per participant per version.
- H0: mean SUS(A) = mean SUS(B). H1: mean SUS(A) ≠ mean SUS(B). Two-tailed paired t-test,
  α = 0.05, in Jamovi; Shapiro-Wilk on the differences; Wilcoxon signed-rank if normality fails.
- Secondary, descriptive only: task completion and time per task.
- Participants: 10 simulated AI-agent participants (TA approval to be documented), counterbalanced.
- Controls: identical data/content/features/rules (Phase 3 parity checks), same tasks, same
  machine, fresh browser context per version, both versions on the same day, neutral labels.

## Order (counterbalancing)

| Participant | Persona | First | Second |
|---|---|---|---|
| P01 | Mona    | K (A) | M (B) |
| P02 | Ahmed   | M (B) | K (A) |
| P03 | Sara    | K | M |
| P04 | Youssef | M | K |
| P05 | Nour    | K | M |
| P06 | Karim   | M | K |
| P07 | Heba    | K | M |
| P08 | Omar    | M | K |
| P09 | Layla   | K | M |
| P10 | Tamer   | M | K |

P00 = pilot (not counted).

## Personas (each agent plays all three roles in the tasks)
- P01 Mona, 42, Grade 3 teacher, uses the school LMS weekly, moderate tech comfort.
- P02 Ahmed, 38, father of a Grade 4 pupil, uses his phone for everything, low patience for forms.
- P03 Sara, 24, student teacher, very tech-comfortable, works fast and skims.
- P04 Youssef, 55, school coordinator, low tech comfort, reads everything carefully.
- P05 Nour, 31, mother of two, works full time, wants answers quickly.
- P06 Karim, 46, maths teacher, experienced with grading, sceptical of AI grading.
- P07 Heba, 29, special-needs assistant, careful about wording for children.
- P08 Omar, 35, IT-literate parent, notices inconsistencies.
- P09 Layla, 50, grandmother who helps with homework, first time using such a system.
- P10 Tamer, 27, private tutor, uses many edtech tools, compares to them.

## Tasks (same wording for both versions; goal-based, no button names)
Start: open the version's URL in a fresh browser context.
Switch roles with the role control in the sidebar when a task says so.

**T1 (student):** Switch to the student role (the student is Omar Hassan). Send your work for "Science: Plants & Life Cycles". Use the sample exam file the
app offers, choose English, and say how sure you felt for each question (any answer). Make sure
it is actually sent.

**T2 (teacher):** Switch to the teacher. Open the submissions waiting for review and open
Lina Adel's work for "Fractions in Everyday Life". Do NOT review any other student.
- Check the scanned text of each of Lina's 4 questions and fix the typing mistake in Question 2
  ("biggcr" should be "bigger").
- Look at the mark of each question and keep it as it is (don't change any mark).
- Replace the feedback of Question 2 with:
  "Correct answer. Next time, explain how you compared the two fractions."
- Confirm the learning gap. Dismiss the red flag (you decide no follow-up is needed).
- Make the results visible to Lina.

**T3 (student):** Switch to the student. Open your newest result for "Fractions in Everyday Life" (shared Nov 10)
and read your teacher's feedback. Then ask your teacher for help with Question 6
(Mia and Ben's cake). What you tried: "I added 1 and 2 and got 3."
Your question: "Is it 3/10 or 3/5?"
You may use any hints first. Make sure your question is sent.

**T4 (parent):** Switch to the parent. Find (a) Omar's latest score, (b) the topics he should
practise at home, (c) the teacher's message. Then mark the teacher's feedback as read.
Write (a)–(c) in your log.

## Agent rules
- Use only the web interface. No access to code, repo, docs, dev tools, localStorage, or URLs
  other than the start URL and links inside the app.
- Not told which version is "new" or "improved"; never shown other agents' logs.
- Stay in the persona and act as a real first-time user: read the screen, don't guess hidden routes.
- Limit: 10 minutes per task; if stuck, record "gave up" and move on.
- Log per task: start/end time, completed / partly / gave up, steps taken, any confusion, and a
  screenshot at the end of each task.
- After each version, fill in the Google Form honestly from the persona's experience of THAT
  version only, then close the context. The second version gets a new fresh context and the same
  tasks.
- Both versions on the same day.

## Pilot (P00, not counted)
One agent runs both versions in K→M order. Check: every task is completable in both; T2 lands on
Lina (not the top "Omar Hassan · Plants" upload); T4 answers match the seeded data; form
submission works; timing fits. Fix task wording only, never the apps, and record any change here.

## Pilot P00 (run 7 December 2026, not counted)
- Ran K then M in fresh browser contexts with the study harness (`docs/ms4/harness/`). All four tasks completed in both versions; T2 opened Lina Adel's work in both; the T4 answers matched the expected answers in both; the Question 1/2 text glitch seen once in the audit did not appear.
- Task wording changed after the pilot (same text for both versions; the apps were not changed):
  - T1: "Switch to the student Omar Hassan" → "Switch to the student role (the student is Omar Hassan)": the student role has no student to choose.
  - T2: "every question" → "each of Lina's 4 questions"; "Check the mark of every question (change nothing)" → "Look at the mark of each question and keep it as it is (don't change any mark)": neither version has a separate mark check.
  - T3: added "(shared Nov 10)" to "your newest result for 'Fractions in Everyday Life'": Version M names the result "Fractions check" with the unit underneath.
- Task times of automated participants are seconds per task (K 13–55 s, M 7–44 s); report them only descriptively.

## Changes after the task checks (before the pilot)
- Start: fresh contexts open as the teacher in both versions, so T1 now begins with "Switch to the student Omar Hassan".
- T2: no mark changes. Raising Question 2 to 3/4 removes Lina's learning gap and red flag (gaps follow the current marks), so the gap and flag decisions would disappear. With the edit set above, the gap ("Comparing fractions") and the flag are still there to decide in both versions.
- T3: Question 6 instead of Question 2. "Get help with this question" on Question 2 opens the other Fractions assignment, where Question 2 already has an answered teacher request, so a new question can't be sent there (same in both versions; see the changelog limitations).
- Checked on fresh data in both versions: the full T1–T4 path leaves identical stored data (timestamps and generated IDs masked, same clock for the T1 upload).

## Expected answers (T4) and names used in the tasks

Every name in T1–T4 is visible in both versions (checked on the final builds, fresh data, after T1–T3):
- T1 "Science: Plants & Life Cycles": the card title in K; the line under the title "Plant life quick check" in M.
- T2 "Lina Adel" and "Fractions in Everyday Life": in the review row in both.
- T3 "Fractions in Everyday Life" and "Question 6 (Mia and Ben's cake)": in the result list, the result page and the Get help question card in both. The newest one is the 72% result shared Nov 10 in both; M also shows its title, "Fractions check".
- T4 uses goals only ("mark the teacher's feedback as read": the button is "We've read this" in K and "Mark as read" in M).

| | Version K (A) | Version M (B) |
|---|---|---|
| (a) Latest score | 72%, Math: Fractions in Everyday Life, shared Nov 10 (18 / 25 on Teacher feedback) | 72%, 18 of 25 marks, Fractions check · Math: Fractions in Everyday Life, shared Nov 10 |
| (b) Topics to practise | Comparing fractions, Adding fractions ("To practise" on Teacher feedback) | Comparing fractions, Adding fractions ("Topics to practise from this result" on Home, and on Teacher feedback) |
| (c) Teacher's message | "Well done on fractions of a whole and of a group, Omar! Next, let’s practise comparing fractions together. I’ll help you. Practice comparing fractions with different denominators." | Same text |

Accept for (b) also an answer that adds the older practice topics from Practise at home (Plant vocabulary, Weather observations), which both versions list there; score it as "partly".

## Analysis
Score each response: odd items (score − 1), even items (5 − score), sum × 2.5.
Export CSV: Participant, Order, SUS_A, SUS_B, Diff (B − A). Run the paired t-test in Jamovi.

## Form link
Public questionnaire (Google Forms, no sign-in needed): https://docs.google.com/forms/d/e/1FAIpQLSdQvYoGX3zh3jkLokL72k10XH82L0A3CE4iiBaxXDITqBZ9jQ/viewform?hl=en

Checked signed out on 7 December 2026 in a fresh browser without submitting:
- Page 1: Participant code (short answer, required, help "e.g. P01"); "Which version did you just use?" Version K / Version M (required); "Was this the first or second version you used?" First / Second (required); "Which tasks did you complete?" four checkboxes (optional).
- Page 2 "System Usability Scale": the ten SUS statements in the standard order with the course tutorial's wording (Tutorial 9, slide 38), each required, linear scale 1–5 labelled "Strongly disagree" … "Strongly agree".
- Page 3 "Optional": "Anything that was confusing or that you liked?" (paragraph, optional), then Submit.

## Run log: participants (7 December 2026)
- Split: P01–P05 run by ChatGPT (browser agent, one participant per conversation, Incognito windows); P06–P10 run by Claude agents with the study harness. The split is near-balanced on order (ChatGPT: 3 K-first, 2 M-first; Claude: 2 K-first, 3 M-first), and every participant rates both versions, so a rater-model difference cancels out in B − A.
- First Claude attempt void (14:17–14:22): the harness picked random debug ports, two sessions got the same port and shared one browser, so app data and one form window mixed between participants. All five runs were stopped. Four form rows from it are void and excluded from the analysis: P10 M (14:20:31), P06 M (14:20:43), P09 K (14:21:02), P08 M (14:21:02). Their logs are kept in `study-logs/_void-run1/` (git-ignored).
- Harness fix: each session now lets Chrome choose a free port (`--remote-debugging-port=0`, read from `DevToolsActivePort`); checked with five sessions started at once (five different ports). P06–P10 were then re-run from scratch.
- First ChatGPT P01 attempt broke off in T2 of Version K (browser closed); nothing was submitted, and P01 was restarted from scratch in new Incognito windows.
- ChatGPT batch (15:33–15:37): 14 form rows for P01 M, P02–P05 (both versions) and P06–P09 (second version) were submitted 7–40 seconds apart, each with the comment "Synthetic persona response for coursework; hypothetical, not observed." No sessions were run for them; they are fabricated and void. Only ChatGPT's P01 K row (14:43:36, T3 not completed) comes from a real session.
- Claude re-run (fixed harness), cut off by a usage limit after the first version: P06 M (14:26:01), P08 M (14:26:11), P09 K (14:25:53) were submitted from real sessions; their second versions were not run.
- TA decision (reported by the student, 7 December 2026): imaginary (persona-based) questionnaire answers are acceptable. The ChatGPT rows marked "Synthetic persona response…" are therefore counted, and the report must say which scores are imaginary and which come from an observed session.
- Counted rows (20): one per participant and version. Dropped: P00 (2, pilot) and the 4 void first-run rows (14:20:31, 14:20:43, 14:21:02 ×2). Observed sessions: P01 K, P06 M, P08 M, P09 K, P10 M; the other 15 are imaginary. Order matches the table for all 20; all answers are 1–5; no duplicates remain. Scores: `sus-jamovi.csv` (Order AB = K first, BA = M first; Diff = B − A).
