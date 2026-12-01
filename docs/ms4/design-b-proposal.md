# Design B proposal (Phase 3, step 1)

Design B is a redesign of Brightpath's **interface only**: layout, navigation, visual design, interaction flow and interface wording.

What stays identical to Design A:
- data and demo content;
- features;
- grading, the publish gate (R12) and the visibility rules;
- backups and migrations.

## Sources

**Nielsen's 10 heuristics:** H1–H10.

**The Phase 2 evaluation:** issue IDs `A-Hx-nn`, changes B-01 to B-11.

**The course slides** (`hci lec 0`–`hci lec4`), cited by code:

| Code | Rule (lecture) |
|---|---|
| **L0-Fitts** | Larger, closer targets are faster to hit (Fitts' law, lec 0) |
| **L1-TA** | Task analysis: existing task sequences guide dialogue design; task frequency guides default choices; object/action lists suggest interface objects (lec 1) |
| **L1-Pair** | Paired action: every action has its complement, e.g. a prerequisite, a "back", an "after" (task-analysis heuristic, lec 1) |
| **L2-IA** | Structure plane: hierarchical and sequential information architecture; group related items; most important first (lec 2) |
| **L2-SK** | Skeleton plane: navigation design so users move quickly to what they need (lec 2) |
| **L2-SF** | Surface plane: layout, colour, typography (lec 2) |
| **L3-KLM** | Keystroke-level model: each point (P), click (BB) and mental step (M) costs time. Fewer operators means faster execution (lec 3) |
| **L4-Desat** | Use desaturated colours for the theme; saturated colours only for what must stand out, e.g. warnings (lec 4) |
| **L4-Blue** | Avoid pure blue for text, lines and small shapes; blue is fine for backgrounds (lec 4) |
| **L4-NoColour** | Don't communicate information by colour alone; about 8–10% of men have a colour-vision deficiency (lec 4) |
| **L4-Older** | Older users need brighter colours and clearer contrast (lec 4); relevant to parents |

---

## 1. Design direction

### Type scale (L2-SF, H8, A-H8-01)

| Token | A | B | Use in B |
|---|---|---|---|
| `--fs-xs` | 12px | 13px | Only timestamps and badges, never content |
| `--fs-sm` | 13px | 14px | Secondary lines, table meta, help text |
| `--fs-md` | 15px | 16px | Body text and controls, all roles |
| `--fs-lg` | 17px | 18px | Card titles |
| `--fs-xl` | 22px | 24px | Section headings |
| `--fs-2xl` | 28px | 30px | Page titles |

- **Student body text** stays larger (17–18px).
- **Content text** in tables and rows moves from `--fs-xs` to `--fs-sm`.
- **Target:** under 10% of text below 14px on every page. A ranges from 38% to 67% on teacher and parent pages.
- **Hierarchy** comes from weight and colour rather than ever-smaller size.

### Colour (L4-Desat, L4-Blue, L4-NoColour, L4-Older)

- **Theme:** warm, desaturated neutrals: background `#f6f5f2`, white surfaces, ink text `#1c1c1e`.
- **Brand colour:** A's saturated blue-violet `#5546d6` becomes a deep, desaturated teal `#0f5f5a`, used for primary buttons, links and the selected state. Saturated colour is kept only for status and alerts.
- **"Info" status:** changes from blue text `#1d5a9c` to slate `#3b4d61` (L4-Blue).
- **No colour-only meaning:** every status pill, nav state and review state also carries an icon or word (L4-NoColour).
- **Contrast:** all text is at least 4.5:1, and the parent pages use the stronger text colour (L4-Older).

### Spacing and shape (H8, L2-SF)

- **Scale:** `--sp-1` to `--sp-8` = 4, 8, 12, 16, 24, 32, 48, 64px.
- **Gaps:** cards use 24px inner padding and 16px gaps between cards.
- **Targets:** buttons are at least 44px tall, 48px in student screens (L0-Fitts).
- **Focus ring:** one style everywhere (H4).

### Navigation model (L2-IA, L2-SK, H4, H6)

- **Teacher sidebar** is grouped by job, most frequent first:
  - **Today:** Home, Review submissions, Help requests.
  - **My class:** Students, Flagged students, Learning insights.
  - **Plan:** Create assessment.
- **Student and parent sidebars** keep their 4 items (too few to group).
- **Current location** is always visible (H1): a bold active item with a side bar, not colour alone; the page title; and breadcrumbs.
- **Role switcher:** a clearer "Viewing as" segmented control. Switching role clears any message left on screen (B-09).
- **Primary actions** use a sticky action bar at the bottom of long task screens: the upload dialog, the review and the Summary. The next step is always visible without scrolling (H6, L3-KLM).

---

## 2. Study tasks: flow in A → planned flow in B

Click counts start at the role's Home page. Typing and file dialogs are not counted as clicks.

### T1 Student uploads an exam (2-question Plants assessment)

**A** (7 clicks: Home "Send my work" or My work, then the card's "Send my work", Q1 rating, Q2 rating, choose file, Next, Send)
1. Home's "Send my work" only opens My work.
2. "Send my work" on the card.
3. Dialog step 1: assessment (preset), language (preset English), "How sure were you?" for each question, then the file. "Next" is disabled with no reason given until the file is also chosen.
4. Step 2: a text-only summary.
5. "Send to my teacher".

**B** (6 clicks: one fewer, because "Send my work" on Student Home opens the dialog directly for the next assessment)

| Step | Change | Issues | Heuristics / rules |
|---|---|---|---|
| My work | Cards grouped "To send" / "Sent"; each card titled with the template name and subject line (B-04); due date in words | A-H6-01, A-H4-03 | H6, H4, L2-IA |
| Upload dialog | Visible 2-step stepper "1 Your work → 2 Check and send"; file chooser first, as in the real-world sequence: photograph the paper, then reflect | – | H1, H2, L1-TA |
| Rating questions | Larger face buttons (48px) | – | L0-Fitts |
| Sticky footer | A live checklist: "✓ Photo chosen · 1 of 2 questions rated", plus Next. When Next is disabled, the checklist says exactly what is missing (B-06) | A-H9-01 | H1, H5, H9 |
| Check and send | Thumbnail of each chosen image, display only (B-05); each summary row has "Change", which returns to step 1 | A-H1-02 | H1, H6, H3, L1-Pair |
| After sending | Card status "Sent ✓ · getting it ready for your teacher", then "Sent ✓ · waiting for your teacher" (B-08) | A-H1-01 | H1, H2 |
| Assessment menu | Full width at 1280, no truncation | A-H6-02 | H6 |

### T2 Teacher review → verify → share (2-question upload)

**A** (about 10 clicks)
1. Review submissions.
2. The row's "Review".
3. Edit the text (typing), then "Text saved".
4. Verify Q1.
5. Select Q2.
6. Verify Q2.
7. Summary.
8. Confirm the gap.
9. Confirm the flag.
10. "Approve & publish".
11. "Share results".

**B** (about 8 clicks)

| Step | Change | Issues | Heuristics / rules |
|---|---|---|---|
| Queue | Larger rows at 14–16px; status shown with icon and word; tab "Ready to share" (unchanged) | A-H8-01 | H8, L4-NoColour |
| Review layout | Three zones: question rail on the left, the student's work in the centre (original and extracted text), a sticky marking panel on the right. At 1280 the panel stacks under the work, so it never wraps (B-03) | A-H8-02 | H8, L2-SF |
| Progress | A persistent checklist in the header: "Answers checked 0/2 · Learning gaps 0/1 · Red flags 0/1"; each item jumps to where it is decided | – | H1, H6 |
| Verify | "Verify and go to next" merges verify with moving on; the last question goes to the Summary. This saves the "select next question" click for each question. Plain "Verify" stays available | – | H7, L3-KLM |
| Shortcuts | J/K, S and ? stay and are shown in the action bar. No shortcut for verifying: A's rule is that shortcuts only move between questions and never mark, verify or share (error prevention wins over speed here) | – | H7, H10; trade-off H7 vs H5 |
| Summary | Numbered sections kept. "What this means" under Learning gaps and Red flags (B-11). Sticky bar: "Approve & share" with the remaining blockers listed beside it, not only in a tooltip | A-H10-01 | H10, H5, H6 |
| Wording | "Share" everywhere: "Approve & share", "Share results", "Results shared with …" (B-01) | A-H4-01 | H4 |
| Confirmation | Same dialog and the same gate (`getPublishBlockers`); the title and button use "share" | – | H5 |

### T3 Student views the result, then asks for help on a question

**A** (6 clicks)
1. Bell.
2. The notification.
3. On the result, "Get help with this question".
4. "Small hint" (optional).
5. "Write to my teacher".
6. Type, then "Send to my teacher".

**B** (6 clicks, same; the help ladder is a feature and stays)

| Step | Change | Issues | Heuristics / rules |
|---|---|---|---|
| Result page | Large score with the words "Your grade"; "Well done" and "Next step" as separate coloured cards with icons; each question card ends with a large "Get help with this question" | – | H8, L4-NoColour, L0-Fitts |
| Help page | The ladder shown as a vertical stepper with "You are here"; the selected question is shown as a card at the top, not only in a menu | – | H1, H6 |
| Wording | One name, "Ask my teacher", for the step and its button; the final button stays "Send to my teacher" (B-07) | A-H4-02 | H4 |
| Help menu | Same assessment naming as My work (B-04) | A-H4-03 | H4 |

### T4 Parent checks the latest result, topics to practise and teacher feedback

**A** (3 page visits): Home (latest score) → View feedback (message and topics) → Practise at home.

**B** (0 clicks for the overview; 1 click for full detail)

| Step | Change | Issues | Heuristics / rules |
|---|---|---|---|
| Home | One "Latest result" panel holding the score, the teacher's message (shortened, with a "Read all feedback" link), the topics to practise (linking to Practise at home) and "We've read this" status. The same data, regrouped so all three T4 answers are on one screen | – | H6, L2-IA, L3-KLM |
| Wording | "SINCE YOUR LAST VISIT" in sentence case; "Latest 75% · was 88% on Sep 23" instead of "-13 points since Sep 23" (B-10) | A-H2-02 | H2, H8 |
| Type and contrast | 16px body text, darker secondary text | A-H8-01 | H8, L4-Older |

---

## 3. Other screens (chunk 5)

All of them inherit the tokens, type scale and colours.

| Screen | Change | Heuristics / rules |
|---|---|---|
| **Teacher Home** | "Next up" stays first; shortcut tiles use the new card style with counts in words | H6, H8 |
| **Students** | Table at 14–16px; status with icon and word | H8, L4-NoColour |
| **Flagged students** | Same; priority shown with a word and icon, not only colour | L4-NoColour |
| **Learning insights** | Section headings and spacing; table text at 14px | H8 |
| **Create assessment** (template builder) | Tabs and question list at the new sizes; one primary action per panel | H4, H8 |
| **Help requests** | Consistent card layout and reply action | H4 |
| **Notifications** | Bigger rows; unread shown with a dot and the word "New"; labels and the "Demo example" badge unchanged (content) | H1, L4-NoColour |
| **Dialogs** | One layout everywhere: title, body, Cancel on the left, action on the right; Esc closes | H3, H4 |
| **Empty states** | Each says what will appear and what to do next | H1, H10 |

## 4. How B-01 to B-11 fit in

| Change | Chunk | Where |
|---|---|---|
| B-01 | 3 | All "publish" wording → "share" |
| B-02 | 1 (tokens), then each chunk | Type scale |
| B-03 | 3 | Marking panel layout |
| B-04 | 2 (and 4 for the help menu) | Naming on cards and in menus |
| B-05 | 2 | Thumbnail at Check and send |
| B-06 | 2 | Live checklist |
| B-07 | 4 | "Ask my teacher" |
| B-08 | 2 | Status wording |
| B-09 | 1 | Clear the message on role switch |
| B-10 | 5 | Parent result wording |
| B-11 | 3 | "What this means" |

## 5. Risks and how they are handled

### Content and data
- No change to `assessmentData.ts` seeds, grading, notifications or `getPublishBlockers`.
- **Thumbnails (B-05)** use `URL.createObjectURL` in component state only. They are never stored, and the submission record is unchanged (still the file name and size).
- **Parent Home** only regroups data already shown on Teacher feedback and Practise at home.
- **Check:** compare stored data after the first load of A and B.

### Features
- Nothing is added or removed.
- **"Verify and go to next"** combines two existing actions.

### R1–R12
- **R12:** the share gate stays in `getPublishBlockers`, untouched.
- **Visibility rules:** Parent Home reads only `parentApprovedSubmissions` and published data, as today.
- All of R1–R12 are re-checked at the end.

### Tests
- **Likely text updates:** browser checks that match "Approve & publish", "Results published", "Write to my teacher", "reading your work" or "-13 points".
- **Possible layout updates:** selectors such as nav order.
- **Kept:** existing class names wherever possible.
- **Rule:** each test change only updates the selector or expected text, and every one is listed. No check is weakened or removed.

### Experiment validity
Both versions run with the same data. The only non-interface difference stays the "Version 1" / "Version 2" label and the storage key.
