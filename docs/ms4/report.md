<div class="cover">
<p class="c-uni">German University in Cairo (GUC)</p>
<p class="c-fac">Faculty of Engineering and Applied Science<br>Computer Science and Engineering Department</p>
<p class="c-course">CSEN 909 – Human Computer Interaction</p>
<p class="c-term">Winter 2026</p>
<h1 class="c-title">AI-Powered Personalized Assessment<br>and Learning Gap Detection for Children</h1>
<p class="c-ms">Milestone 4 – Prototype Evaluation and Experiment Design</p>
<p class="c-team">Team Name: AHMEDELDAFRAWY</p>
<table class="c-table">
<thead><tr><th>Name</th><th>Student ID</th><th>Tutorial</th></tr></thead>
<tbody>
<tr><td>Farouk Shehab</td><td>58-0361</td><td>8</td></tr>
<tr><td>Sherief Mansour</td><td>58-10957</td><td>8</td></tr>
<tr><td>Massa Eldebs</td><td>58-0985</td><td>9</td></tr>
<tr><td>Seifeldin Hassan</td><td>58-6034</td><td>10</td></tr>
<tr><td>Seifeldin Elsaid</td><td>58-1711</td><td>8</td></tr>
</tbody>
</table>
<p class="c-staff">Instructor: Dr. Aya Salama<br>TAs: Sama Soliman / Aml Yasser<br>Submission Date: December 2026</p>
</div>

# Brightpath: Prototype Evaluation and Experiment Design

---

## Introduction

Brightpath is a web-based assessment assistant for primary schools. A student uploads a scanned exam (English or German). The system simulates OCR text extraction, AI marking and feedback. The teacher stays in control (human-in-the-loop): they verify the scanned text, confirm or change the AI's marks, decide learning gaps and red flags, and share the result. The student then sees the result and can ask for help on a question, and a parent view shows the child's progress. OCR and AI are simulated in the browser, as the project description allows.

This assignment uses the second option in the brief: **enhance the Milestone 3 prototype by applying the course's heuristics and rules, then compare the old design with the new design.**

- **Design A** is the Milestone 3 prototype, unchanged. In the study it was labelled **Version K**.
- **Design B** is the same system redesigned with Nielsen's 10 usability heuristics (H1–H10) and the course's design rules (Fitts' law, task analysis, information architecture, KLM, colour and older-user rules from the lectures). In the study it was labelled **Version M**.

**Golden rule:** A and B differ only in interface design. Data, content, features, system rules and workflows are identical; this was checked automatically (see 1.d, "Control variables").

### Design B changes

The process had three steps:
1. A heuristic evaluation of A found 16 issues (8 at severity 2, 8 at severity 1).
2. These issues and the course rules led to changes B-01 to B-28.
3. A blind audit of B by three independent evaluators found more problems, which led to the fixes M01–M74.

**Changes B-01…B-28, grouped by main heuristic**

| Heuristic | Main changes (IDs) |
|---|---|
| H1 Visibility of system status | Messages from the previous role are cleared when the role changes (B-09). The send status no longer claims the file is "read" (B-08). Photo thumbnails before sending (B-05). After sending a help question, a green "sent" box shows "Waiting for your teacher" (B-21). A visible "New" tag on unread items (B-26). |
| H2 Match with the real world | Score change written as "Latest 72% · was 88% on Oct 29" instead of "−16 points" (B-10). Labels in the user's words, such as "Which work?" (B-04, help menu). |
| H3 User control and freedom | "Leave without sending?" guard on unsent text (B-15). A "Change" link on each row of the upload review step (B-17). |
| H4 Consistency and standards | One verb for sharing results ("share" everywhere instead of publish/share) (B-01). One name format for assessments on every screen (B-04). One name for the help action (B-07). Same help-request card style for teacher and student (B-25). |
| H5 Error prevention | A live "Before you can share" checklist replaces a disabled button with a tooltip (B-18). An upload footer that names what is missing (B-06). |
| H6 Recognition rather than recall | Grouped sidebar with a non-colour active state (B-13). Student Home shows the next work and the new result together (B-16). Parent Home shows score, message, topics and read status in one panel (B-23). |
| H7 Flexibility and efficiency | "Verify and go to next" step bar in the review (B-19). Direct "Send my work" (B-16). |
| H8 Aesthetic and minimalist design | New type scale and desaturated teal theme; 44–48 px targets (B-02, B-12, B-03, B-28). Icons as well as colour on status pills (B-22, B-24). Higher-contrast borders and focus ring (B-14). |
| H9 Error recovery | Error messages say how to recover (B-27). |
| H10 Help and documentation | "What this means" notes under learning gaps and red flags (B-11). Empty states explain what will appear (B-27). |

**Measured A → B differences**

| Measure | Design A | Design B |
|---|---|---|
| Clicks for T1, send work (from the role's Home) | 7 | 6 |
| Clicks for T2, review Lina's work | 10 | 8 |
| Clicks for T3, result and help | 6 | 6 (the help ladder is a feature and stays) |
| Clicks for T4, parent finds score, topics and message | 1 | 0 (all on Home) |
| Share of text under 14 px, teacher pages and dialogs (20) | 35–77 % | 0–4 % |
| Share of text under 14 px, parent pages (4) | 9–41 % | 0 % |
| Share of text under 14 px, student pages and dialogs (7), incl. bell | 0–87 % | 0–1 % |
| Field-border contrast / focus-ring contrast | 1.7:1 / 2.3:1 | 4.0:1 / 6.9:1 |
| Button height | 40 px | 44 px (48 px for main targets) |

Text sizes are from the final census of every page at 1280 × 800 (same script and fresh data for A and B; 1440 × 900 gives the same numbers). Across all 31 page states, A ranges from 0 to 87 % and B from 0 to 4 %.

**Independent audit of B.** Three independent blind evaluators audited B. Each covered 31 screens and states against H1–H10 and had not seen the others' results or the design documents.
- Their 150 findings merged into **71 distinct problems**: 0 at severity 4, 6 at severity 3, 41 at severity 2 and 24 at severity 1.
- 32 problems were found by only one evaluator, 11 by two and 28 by all three.
- After the design-only fixes M01–M74, the evaluators re-checked their own findings: **27 fixed, 26 partly fixed, 18 still present**.
- What remains is 19 problems at severity 2 and 25 at severity 1, with **none at severity 3 or 4**. The problems not fixed need system or content changes, which the golden rule forbids.

**Heuristic coverage: A vs B.** Design A was audited the same way as B: three other independent blind evaluators, each on its own fresh copy of A, used the same 31 screens and states and the same merge rule (a cell is a violation if any evaluator found one, at the highest severity). **Design A is intentionally left unchanged:** it is the study's baseline, so nothing found in A was fixed. B's figures are after its fixes and the evaluators' re-check.

<div style="break-inside: avoid; page-break-inside: avoid;">
<table>
<colgroup><col style="width:7%"><col style="width:12%"><col style="width:11%"><col style="width:12%"><col style="width:11%"><col style="width:47%"></colgroup>
<thead><tr><th>Heuristic</th><th>A: OK / violation / N/A (of 31)</th><th>A violations, sev 3 / 2 / 1</th><th>B: OK / violation / N/A (of 31)</th><th>B violations, sev 3 / 2 / 1</th><th>Example B changes that address A's violations</th></tr></thead><tbody>
<tr><td>H1</td><td>17 / 14 / 0</td><td>1 / 9 / 4</td><td>23 / 8 / 0</td><td>0 / 5 / 3</td><td>M50 new pages open at the top; M11 bell count; M14 full upload list; B-08, B-21, B-26</td></tr>
<tr><td>H2</td><td>13 / 17 / 1</td><td>2 / 4 / 11</td><td>18 / 13 / 0</td><td>0 / 6 / 7</td><td>M18 concern shown next to low averages; M22 gap heading; M42 plain send-dialog text; B-10</td></tr>
<tr><td>H3</td><td>21 / 10 / 0</td><td>2 / 8 / 0</td><td>25 / 6 / 0</td><td>0 / 5 / 1</td><td>M10 panel closes with Escape / outside click; B-15 "Leave without sending?"; B-17</td></tr>
<tr><td>H4</td><td>9 / 22 / 0</td><td>1 / 21 / 0</td><td>14 / 17 / 0</td><td>0 / 6 / 11</td><td>B-01 / M07 one verb for sharing; M15 clear buttons in "Cancel this correction?"; M16 one date format; M21</td></tr>
<tr><td>H5</td><td>13 / 9 / 9</td><td>5 / 3 / 1</td><td>16 / 4 / 11</td><td>0 / 2 / 2</td><td>M01 verifying text no longer approves the mark; M13 duplicate-upload warning; M06 unsaved message; M28; B-18</td></tr>
<tr><td>H6</td><td>21 / 9 / 1</td><td>6 / 3 / 0</td><td>25 / 6 / 0</td><td>0 / 1 / 5</td><td>M12 dates and titles on review rows; M36 results named by assessment; B-13, B-16, B-23</td></tr>
<tr><td>H7</td><td>24 / 2 / 5</td><td>0 / 0 / 2</td><td>26 / 1 / 4</td><td>0 / 0 / 1</td><td>B-19 "Verify and go to next"; B-16 direct "Send my work"; M14 sorted student list</td></tr>
<tr><td>H8</td><td>21 / 9 / 1</td><td>0 / 2 / 7</td><td>24 / 7 / 0</td><td>0 / 1 / 6</td><td>B-02, B-12 type scale and 44–48 px targets; M03 toasts no longer cover buttons; M61</td></tr>
<tr><td>H9</td><td>12 / 1 / 18</td><td>0 / 1 / 0</td><td>14 / 1 / 16</td><td>0 / 1 / 0</td><td>M37 disabled send button says why; B-06 upload footer names what is missing; B-27</td></tr>
<tr><td>H10</td><td>24 / 5 / 2</td><td>0 / 5 / 0</td><td>26 / 2 / 3</td><td>0 / 2 / 0</td><td>B-11 "What this means" notes; B-27 empty states explain what will appear</td></tr>
<tr><td><strong>All (310 cells)</strong></td><td><strong>175 / 98 / 37</strong></td><td><strong>17 / 56 / 25</strong></td><td><strong>211 / 65 / 34</strong></td><td><strong>0 / 29 / 36</strong></td><td></td></tr>
</tbody></table>
</div>

Across the 310 screen × heuristic cells, A has 98 violation cells (17 of them at severity 3) and B has 65 (none at severity 3); B has fewer violation cells on every heuristic except H9 (1 each), and neither design has a severity-4 problem. Before its own fixes M01–M74, B had 94 violation cells, so most of the gap comes from those fixes (full matrices in `heuristic-audit-design-a-independent.md` and `heuristic-audit-design-b-independent.md`).

<div style="break-inside: avoid; page-break-inside: avoid;">
<p><strong>Before / after (1440 px wide)</strong></p>
<p><em>Figure 1. T1 upload confirmation: Design A (left) and Design B (right). B adds a visible stepper, a "Change" link on each row and larger rating targets (B-06, B-17).</em></p>
<table><thead><tr><th>Design A</th><th>Design B</th></tr></thead>
<tbody><tr><td><img alt="Design A, T1 upload confirmation" src="screenshots/design-a/t1-06-upload-confirm-1440.png"></td><td><img alt="Design B, T1 upload confirmation" src="screenshots/design-b/t1-06-upload-confirm-1440.png"></td></tr></tbody></table>
</div>

<div style="break-inside: avoid; page-break-inside: avoid;">
<p><em>Figure 2. T2 review summary: Design A (left) and Design B (right). B adds the "Before you can share" checklist, "What this means" notes and one verb for sharing (B-01, B-11, B-18).</em></p>
<table><thead><tr><th>Design A</th><th>Design B</th></tr></thead>
<tbody><tr><td><img alt="Design A, T2 review summary" src="screenshots/design-a/t2-05-summary-1440.png"></td><td><img alt="Design B, T2 review summary" src="screenshots/design-b/t2-05-summary-1440.png"></td></tr></tbody></table>
</div>

<div style="break-inside: avoid; page-break-inside: avoid;">
<p><em>Figure 3. T4 parent Home: Design A (left) and Design B (right). B puts the score, the teacher's message, the topics to practise and the read status in one panel (B-23).</em></p>
<table><thead><tr><th>Design A</th><th>Design B</th></tr></thead>
<tbody><tr><td><img alt="Design A, T4 parent Home" src="screenshots/design-a/t4-01-parent-home-1440.png"></td><td><img alt="Design B, T4 parent Home" src="screenshots/design-b/t4-01-parent-home-1440.png"></td></tr></tbody></table>
</div>

---

## 1. Experiment

### a) Participants

- **10 participants, P01–P10, all simulated.** Each one played a persona and used both designs (within-subjects). A pilot, P00, was run first and is not counted.
- **Observed vs imaginary.** 5 of the 20 counted scores come from an observed simulated session in the app: P01 K, P06 M, P08 M, P09 K and P10 M (run through a scripted browser harness with a fresh browser profile per session). The other 15 scores are imaginary: they were submitted as persona responses without a session, each marked "Synthetic persona response for coursework; hypothetical, not observed." Some follow fixed answer patterns (e.g. all 3s, or 5/1 alternating).

| P | Persona | Order |
|---|---|---|
| P01 | Mona, 42, Grade 3 teacher, moderate tech comfort | A → B |
| P02 | Ahmed, 38, father, phone user, low patience for forms | B → A |
| P03 | Sara, 24, student teacher, very tech-comfortable | A → B |
| P04 | Youssef, 55, school coordinator, low tech comfort | B → A |
| P05 | Nour, 31, working mother of two | A → B |
| P06 | Karim, 46, maths teacher, sceptical of AI grading | B → A |
| P07 | Heba, 29, special-needs assistant | A → B |
| P08 | Omar, 35, IT-literate parent | B → A |
| P09 | Layla, 50, grandmother helping with homework | A → B |
| P10 | Tamer, 27, private tutor, uses many edtech tools | B → A |

**Tasks.** The tasks are the same for both designs. They are goal-based and name no buttons. Each one starts in a fresh browser context.
- **T1 (student):** send work for "Science: Plants & Life Cycles" using the sample exam, in English, with a confidence rating for each question.
- **T2 (teacher):** review Lina Adel's "Fractions in Everyday Life" work. Check the scanned text of each of its 4 questions and fix "biggcr" → "bigger" in Q2. Keep all marks. Replace the Q2 feedback. Confirm the learning gap, dismiss the red flag, and share the result.
- **T3 (student):** open the Nov 10 fractions result, read the feedback, and ask the teacher for help with Question 6.
- **T4 (parent):** find the latest score, the topics to practise and the teacher's message, then mark the feedback as read.

### b) Questionnaire (SUS)

- The 10 standard SUS statements, worded as in the course tutorial, on a 1–5 scale ("Strongly disagree" … "Strongly agree") in a Google Form.
- The form also records the participant code, the version (K or M), whether it was used first or second, and the tasks completed.
- One response was filled in after each design. The form link is in section 5.

### c) Statistical analysis (Jamovi)

- **Scoring:** odd items give (score − 1), even items give (5 − score); the sum × 2.5 gives a 0–100 SUS score.
- **Data file:** `sus-jamovi.csv` (columns Participant, Order, SUS_A, SUS_B, Diff = B − A).
- **Analysis:** a paired samples t-test in Jamovi (Appendix A), cross-checked in Python (SciPy 1.17).

### d) Design paradigm, control variables and sample size

- **Design paradigm: within-subjects (paired).** Every participant used both designs.
  - **Tool** (how the DV is measured): the SUS questionnaire in Google Forms.
  - **Protocol** (sequence of steps): open design 1 in a fresh browser context → T1–T4 → SUS form → open design 2 in a fresh context → T1–T4 → SUS form.
- **Trials and blocks:** a trial is one level of the IV (one design) given to the participant to measure a response; here each trial is one design with its four tasks (T1–T4), followed by the SUS form. A block is the sequence of the two trials for one participant. To avoid an order effect, two blocks were used, A → B and B → A, rotated across participants: 5 got block A → B and 5 got block B → A (table above).
- **Sample size:** N = 10, the brief's minimum. Tutorial 9 recommends choosing participants randomly; this study did not. The 10 participants are simulated personas, and they were assigned to the blocks in a fixed rotation (P01 A → B, P02 B → A, …), not at random.
- **Control variables:** identical data, content, features, system rules and tasks in A and B; neutral labels (K/M); a fresh browser context per design; the same machine; both designs on the same day.
- **Parity checks:** the full T1–T4 path was run in both designs on fresh data. Timestamps and generated IDs were masked, the upload used the same clock, and the stored data was hashed. The two hashes were identical.
- **Goal of the controls:** to rule out the confound hypothesis (see 2.c), so that a difference in SUS can only come from the interface design.

---

## 2. Variables & Hypotheses

**a) Independent variable (IV):** the interface design. It is controlled by the experimenter (we decide which design each participant uses and in which order) and is categorical, with two levels: Design A (Milestone 3 prototype) and Design B (heuristic redesign).

**b) Dependent variable (DV):** user satisfaction, measured with the SUS questionnaire (the tool) as one SUS score per participant and design (0–100). It is the variable affected by the IV. Each single SUS item, used directly, is a Likert answer, which is qualitative (**ordinal**) data. This study does not use the items directly: it uses the SUS score calculated from all ten items, which is quantitative (**continuous**) data.

**c) Research question and hypotheses**
- **Research question (type: comparison):** does the mean SUS score of Design B differ from that of Design A? As in every comparison question, the IV (design) is categorical.
- **H0 (Null Hypothesis):** There is no significant difference in usability or user satisfaction between the two designs (Design A and Design B). In terms of the mean SUS score: μA = μB.
- **H1 (Alternative Hypothesis):** There is a significant difference in usability or user satisfaction between the two designs (Design A and Design B). In terms of the mean SUS score: μA ≠ μB (two-tailed).
- **Confound hypothesis:** a difference could be caused by something other than the design: the order in which the designs were used (learning effect), different data or content, or a different browser state. These are neutralised by the counterbalanced order, the identical data and content (parity checks), and a fresh browser context for each design.

---

## 3. Statistical Test Used

The test was chosen with the tutorial's three questions:

| Question | Answer for this study |
|---|---|
| Type of research question | Comparison (is A's mean different from B's?) |
| Type of dependent variable | Quantitative, continuous (SUS score) |
| How the data was collected | Within-subjects: paired data |
| Test from the comparison table | **Paired t-test** (its ordinal alternative is Wilcoxon) |

- **Test: paired samples t-test**, because the same participants rated both designs. α = 0.05 (95 % confidence level), two-tailed.
- **Assumption check:** the Shapiro-Wilk test on the differences (B − A).
- **Robustness check:** the Wilcoxon signed-rank test, the non-parametric alternative for paired data.

---

## 4. Results

**Per-participant SUS scores (simulated responses)**

| P | Order | SUS A (K) | SUS B (M) | Diff (B − A) | Source |
|---|---|---|---|---|---|
| P01 | A → B | 40.0 | 50.0 | +10.0 | A observed simulated session; B imaginary |
| P02 | B → A | 20.0 | 50.0 | +30.0 | imaginary (both) |
| P03 | A → B | 77.5 | 100.0 | +22.5 | imaginary (both; B is 5/1 alternating) |
| P04 | B → A | 15.0 | 40.0 | +25.0 | imaginary (both) |
| P05 | A → B | 52.5 | 75.0 | +22.5 | imaginary (both) |
| P06 | B → A | 42.5 | 75.0 | +32.5 | B observed simulated session; A imaginary |
| P07 | A → B | 55.0 | 75.0 | +20.0 | imaginary (both) |
| P08 | B → A | 52.5 | 75.0 | +22.5 | B observed simulated session; A imaginary |
| P09 | A → B | 60.0 | 50.0 | −10.0 | A observed simulated session; B imaginary (all 3s) |
| P10 | B → A | 70.0 | 77.5 | +7.5 | B observed simulated session; A imaginary |

**15 of the 20 scores are imaginary.** Several imaginary responses follow fixed patterns: all 3s (P01 B, P02 B, P09 B) and 5/1 alternating (P03 B).

**Descriptive statistics (N = 10)**

| | Mean | SD | Median | SE |
|---|---|---|---|---|
| SUS A | 48.5 | 19.9 | 52.5 | 6.28 |
| SUS B | 66.8 | 18.4 | 75.0 | 5.82 |
| Diff (B − A) | 18.3 | 12.6 | 22.5 | 3.98 |

(Means are rounded as in Jamovi; unrounded: A 48.50, B 66.75, difference 18.25.) These descriptive statistics alone cannot support the hypothesis or reject H0; the inferential test below (paired t-test) is needed for that.

**Jamovi steps** (as in the tutorial, adapted for paired data):
1. Variables tab: define `Participant` and `Order` (nominal), and `SUS_A` and `SUS_B` (continuous).
2. Data tab: import `sus-jamovi.csv`, one row per participant.
3. Analyses → Exploration → Descriptives for `SUS_A` and `SUS_B` (N, mean, median, SD, minimum, maximum).
4. Analyses → T-Tests → Paired Samples T-Test with the pair `SUS_B`, `SUS_A`. Tick Student's and Wilcoxon rank, normality (Shapiro-Wilk), mean difference with its confidence interval, effect size and descriptives. Hypothesis: Measure 1 ≠ Measure 2.
5. Interpret the p-value against α = 0.05.

**Tests**

| Test | Result |
|---|---|
| Shapiro-Wilk on Diff | W = 0.874, p = .112 (> 0.05, so normality is not rejected) |
| Paired t-test (B − A) | t(9) = 4.59, p = .001; mean difference 18.3 (SE 3.98) |
| 95 % CI of the mean difference | 9.25 to 27.3 SUS points |
| Effect size (Cohen's d, paired) | d = 1.45 (95 % CI 0.527 to 2.34) |
| Wilcoxon signed-rank | W = 52.5, p = .012; rank-biserial correlation 0.909 |

Values are as reported by Jamovi (pair entered as SUS_B, SUS_A, so Jamovi computes B − A and the signs are positive). A cross-check in Python (SciPy 1.17) gave the same t, df, d and confidence interval; its Shapiro-Wilk p (0.1125) and Wilcoxon p (0.008 exact, 0.012 with a continuity correction) differ only in rounding and method, and the report uses Jamovi's values.

<div style="break-inside: avoid; page-break-inside: avoid;">
<p><em>Figure 4. Jamovi output: paired samples t-test (SUS_B, SUS_A) with Wilcoxon, normality test, descriptives and effect size.</em></p>
<p><img alt="Jamovi output: paired samples t-test, normality test and descriptives" src="screenshots/jamovi.png"></p>
</div>

### Interpretation

The differences pass the normality check (Shapiro-Wilk p = .112 > 0.05), so the paired t-test is appropriate.

**Since p = .001 < α = 0.05, the result is significant. There is evidence to reject the null hypothesis H0: on this simulated dataset, there is a significant difference in SUS scores between the two designs (significant at the 95 % confidence level), and Design B's mean SUS score (66.8) is higher than Design A's (48.5).**

The mean difference is 18.3 points (95 % CI 9.25 to 27.3) and the effect is large (d = 1.45). The Wilcoxon signed-rank test agrees (W = 52.5, p = .012).

This conclusion is limited to the simulated responses. It shows that the experimental method and analysis work, but it is **not evidence that real users would find Design B more usable**. Fifteen of the 20 scores are imaginary, and a real study with human participants is needed to support that claim.


### Post-study improvements (not part of the SUS comparison)

After the study, the violations still open in Design B were worked on in a separate version, B+, on its own branch (`post-study/design-b-plus`); the tested Design B and Design A were not changed. B+ changes wording, feedback and some features, but keeps the teacher-approval rule before sharing, what students and parents can see, the grading and the saved-data backups exactly as in B. The same three blind evaluators re-checked only the cells they had still marked as violations, and the violation cells fell from 65 in B to 36 in B+ (8 of severity 2 and 28 of severity 1; none higher). **B+ was not evaluated with SUS: the hypothesis test, the descriptive statistics and all study numbers in this report use Design B as tested.**

<div style="break-inside: avoid; page-break-inside: avoid;">
<table>
<thead><tr><th>Heuristic</th><th>Violations A</th><th>Violations B (tested)</th><th>Violations B+ (after the study)</th></tr></thead><tbody>
<tr><td>H1</td><td>14</td><td>8</td><td>4</td></tr><tr><td>H2</td><td>17</td><td>13</td><td>9</td></tr><tr><td>H3</td><td>10</td><td>6</td><td>5</td></tr><tr><td>H4</td><td>22</td><td>17</td><td>4</td></tr><tr><td>H5</td><td>9</td><td>4</td><td>3</td></tr><tr><td>H6</td><td>9</td><td>6</td><td>5</td></tr><tr><td>H7</td><td>2</td><td>1</td><td>0</td></tr><tr><td>H8</td><td>9</td><td>7</td><td>4</td></tr><tr><td>H9</td><td>1</td><td>1</td><td>1</td></tr><tr><td>H10</td><td>5</td><td>2</td><td>1</td></tr><tr><td><strong>All (310 cells)</strong></td><td><strong>98</strong></td><td><strong>65</strong></td><td><strong>36</strong></td></tr>
</tbody></table>
</div>

---

## Conclusion: hypothesis decision

| Item | Value |
|---|---|
| Test | Paired samples t-test (SUS_B vs SUS_A), N = 10 |
| Result | t(9) = 4.59, **p = .001** |
| Significance level | α = 0.05 |
| Decision | p = .001 < α = 0.05 → significant; **H0 rejected in favour of H1** |

**Since p = .001 < α = 0.05, the result is significant. There is evidence to reject the null hypothesis H0 in favour of the alternative hypothesis H1. We conclude that there is a meaningful difference in usability (SUS score) between Design A and Design B, with Design B scoring higher (mean 66.8 vs 48.5). This holds for the simulated responses used in this study.**

---

## Appendices

### Appendix A: Jamovi output

*Full Jamovi output (pair SUS_B, SUS_A); the original export is `jamovi-results.pdf`, submitted with this report.*

![Jamovi output, full](screenshots/jamovi.png)

### Appendix B: Form questions

- Page 1: participant code; "Which version did you just use?" (Version K / Version M); "Was this the first or second version you used?" (First / Second); "Which tasks did you complete?" (T1–T4 checkboxes).
- Page 2 (System Usability Scale), each item 1 = Strongly disagree … 5 = Strongly agree:
  1. I think that I would like to use this system frequently.
  2. I found the system unnecessarily complex.
  3. I thought the system was easy to use.
  4. I think that I would need the support of a technical person to be able to use this system.
  5. I found the various functions in this system were well integrated.
  6. I thought there was too much inconsistency in this system.
  7. I would imagine that most people would learn to use this system very quickly.
  8. I found the system very awkward to use.
  9. I felt very confident using the system.
  10. I needed to learn a lot of things before I could get going with this system.
- Page 3: "Anything that was confusing or that you liked?" (optional).

**Supporting files** in `docs/ms4/`: `study-protocol.md` (run log, void rows, row selection), `sus-jamovi.csv`, `design-b-changelog.md`, `heuristic-evaluation-design-a.md`, `heuristic-audit-design-a-independent.md`, `heuristic-audit-design-b-independent.md`, `screenshots/`.

---

## 5. Questionnaire Link

SUS questionnaire (Google Forms): https://docs.google.com/forms/d/e/1FAIpQLSdQvYoGX3zh3jkLokL72k10XH82L0A3CE4iiBaxXDITqBZ9jQ/viewform
