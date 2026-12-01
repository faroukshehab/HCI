# Design B changelog

Each change on `study/design-b` after the Phase 2 evaluation. Heuristic codes are H1–H10; course-rule codes (L0-Fitts, L1-TA, L2-IA, L3-KLM, L4-…) are defined in `design-b-proposal.md`.

| ID | Issues fixed | Heuristics / course rules | Screens | Before → after | Files | Commit |
|---|---|---|---|---|---|---|
| B-02, B-12 | A-H8-01 (B-02). B-12 is new, from course rules L4-Desat (desaturated theme, saturated only for alerts) and L4-Blue (no blue text), plus L0-Fitts for 44px targets | H8, H4; L2-SF, L4-Desat, L4-Blue, L0-Fitts | All screens | Type scale 12/13/15/17/22/28px → 13 (captions only)/14/15/16/18/24/30px; student body 16 → 17px; saturated blue-violet brand `#5546d6` → deep teal `#0f5f5a`; blue info text → slate; spacing tokens; buttons 40 → 44px. Text under 14px: 37–67% → 1–12% on teacher and parent pages | `src/index.css` | `247c754` |
| B-09 | A-H1-03 | H1 | All roles | A message from the previous role stayed on screen after switching → cleared on switch | `src/App.tsx` | `cf35e94` |
| B-13 | New, from course rules L2-IA (group related items, most important first) and L4-NoColour (active state was colour only in A); supports H1/H6 | H1, H4, H6; L2-IA, L2-SK, L4-NoColour | Sidebar, top bar, teacher Home | Flat list of 7 teacher pages → grouped Today / My class / Plan; active page = colour only → side bar + bold + `aria-current`; "View as" → "Viewing as" with `aria-pressed`; role shown under the user's name; Home shortcuts in sidebar order, 3 columns (no orphan tile) | `src/App.tsx`, `src/index.css` | `d379ba2` |
| B-14 | New, from L4-Older and WCAG non-text contrast (A's field borders 1.6:1 and focus ring 2.3:1 were below 3:1) | H7, H4; L4-Older | All screens | Field and control borders 1.7:1 → 4.0:1; focus ring 2.3:1 → 6.9:1 (search box too); selected role outlined | `src/index.css` | `1c00f71` |
| B-15 | New, from H3 (no unsaved work lost without warning) and L1-Pair (every "leave" needs its complement "stay"); in A, typed help questions, notes and replies vanished silently on navigation | H3, H5; L1-Pair | Get help, parent Teacher feedback, Help requests, Flagged students, Send to student | Navigating away with unsent text: silently lost → "Leave without sending?" with Cancel (stay, text kept) / Leave anyway | `src/App.tsx` | `c9c7aa3` |
| B-02, B-13 fix | Regression found by the browser suite after chunk 1 | H8 | Teacher Home (390px), Learning insights (390/1280/1440px) | Larger type made the page 399px wide at 390px and overflowed bar labels and topic cells → tiles stack under 560px, labels wrap, topic cells may shrink | `src/index.css` | `3aa77eb` |
| B-08 | A-H1-01 | H1, H2 | My work | "Sent ✓ · reading your work" (the file is never read) → "Sent ✓ · getting it ready for your teacher" | `src/App.tsx` | `fbb2b90` |
| B-04 | A-H6-01, A-H4-03, A-H6-02 | H4, H6 | My work, upload menu, Student Home | Cards showed the unit only, so two identical "Math: Fractions in Everyday Life" cards; the menu showed "Unit (Template)" and was cut off at 1280 → template name as the title with the unit underneath everywhere, in the same format ("Plant life quick check · Science: Plants & Life Cycles"); full-width menu | `src/App.tsx`, `src/index.css` | `99c2b48` |
| B-05 | A-H1-02 | H1, H6 | Upload step 1 and step 2 | No preview → thumbnails of chosen photos (object URLs in memory; never stored; the stored submission is unchanged) | `src/App.tsx`, `src/index.css` | `99c2b48` |
| B-06 | A-H9-01 | H1, H5, H9 | Upload step 1 | Disabled "Next" with only a "0 of 2" counter → sticky footer checklist ("Choose your photo or scan", "How sure: 1 of 2 questions") and a sentence naming what is missing | `src/App.tsx`, `src/index.css` | `99c2b48` |
| B-16 | New, from L3-KLM (fewer operators) and H6; in A, Home's "Send my work" only opened My work, and on a fresh start Home showed only the new-result card | H6, H7; L3-KLM | Student Home | Home shows the new result and the next assessment together; "Send my work" opens the upload dialog directly: T1 7 → 6 clicks | `src/App.tsx` | `99c2b48` |
| B-17 | New, from L1-TA (existing task sequence guides dialogue design), L2-IA, L0-Fitts and H1/H3 | H1, H3, H6, H8; L1-TA, L2-IA, L0-Fitts | My work, upload dialog | Flat card list → "To send" / "Sent" groups; dialog: "Step 1 of 2" text → visible stepper; ratings before file → file first; 40px → 48px face buttons; step 2 "Go back and change" only → a "Change" link per row that returns to that field with choices kept; file errors lead with "That file didn't work." | `src/App.tsx`, `src/index.css` | `99c2b48`, fix `f061ee7` |
| B-02 fix | Regression found by the browser suite | H8 | Teacher Home (390px) | "Continue review" ran 9px past a phone screen → Next up cards wrap and the button goes full width under 560px | `src/index.css` | `d91a57d` |
| B-15 fix | Regression found by the browser suite | H3 | Parent Teacher feedback, student Get help | A note already sent with "We've read this", or a help question the student cancelled, still triggered "Leave without sending?" → only text in an open, unsent form counts | `src/App.tsx` | `29461ed` |

| B-01 | A-H4-01 | H4 (course HE example: "Save" vs "Write file") | Review submissions queue, review header, Summary, publish dialog, messages, demo help | "Ready to publish" / "Approve & publish" / "Review and publish" / "Results published for X" next to "Ready to share" / "Share results" → "share" everywhere: "Ready to share", "Approve & share", "Review and share", "Results shared with X"; the text-edit message shortened | `src/App.tsx` | `62619d2` |
| B-18 | A-H1 strengths kept; blockers were only behind a tooltip and a collapsed list in A | H1, H5, H6, H9 | Review (question view and Summary) | Disabled "Approve & publish" with a tooltip, and the item list collapsed under "Show each item" → a live "Before you can share" checklist at the top of the sticky question rail (answers verified, changed marks, learning gaps, red flags), each open item going to the question or Summary section where it is decided; Summary list open by default ("Items to do"). Gate unchanged (`getPublishBlockers`) | `src/App.tsx`, `src/index.css` | `d2b4bd6`, fix `64eb704` |
| B-19 | New, from L3-KLM (fewer P/BB operators per question) and H7 | H7, H1, H6; L3-KLM, L2-SK | Review question view | Verify, then click the next question in the rail → a step bar: Previous · "Question n of N" with J/K/S shown · "Verify and go to next" / "Verify and go to Summary". Same Verify; same stored fields (T2 parity diff). No new shortcut | `src/App.tsx`, `src/index.css` | `d2b4bd6`, fix `64eb704` |
| B-03 | A-H8-02 | H8 | Review question view | "AI suggests 4 / 4" wrapped over 4 lines at 1280 → the marking panel stacks under the student's work in a narrow area, and the two score cells stack in a narrow column; one line at 1440 and 1280 | `src/index.css` | `d2b4bd6`, fix `64eb704` |
| B-11 | A-H10-01 | H10 | Review Summary | No explanation of confirming a gap or flag → a short "What this means" note under Learning gaps and Red flags | `src/App.tsx`, `src/index.css` | `d2b4bd6` |

## Changed tests

Only selectors or expected text changed. No check was weakened or removed.

| Test file | Change | Reason |
|---|---|---|
| `tests/browser/enh-confidence.part.mjs`, `enh-questions.part.mjs`, `enh-suite-s1.part.mjs`, `enh-suite-s2.part.mjs` (6 places) | `btn('.dialog-actions button', 'sample')` → `btn('.upload-dialog button', 'sample')` | B-17 moved "Use a sample exam (demo)" next to the file chooser |
| `tests/browser/enh-suite-s1.part.mjs` (1 check), `enh-suite-s2.part.mjs` (2 checks) | `T('.work-list')` → `T('[aria-labelledby="sent-title"] .work-list')`; expected text unchanged ("waiting for your teacher", "Sent ✓", "taking another look") | B-17 split My work into "To send" and "Sent"; a sent card is in the second list (commit `588c959`) |
| `tests/browser/enh-notify.part.mjs` (1 check) | Expected toast `/Results published for Omar Hassan/` → `/Results shared with Omar Hassan/` (check name updated to match) | B-01 wording |
| `tests/browser/enh-suite-s2.part.mjs` (1 check, 1 step) | Expected toast `/published for Omar/` → `/shared with Omar/`; the step that opens the Summary item list finds it by "Items to do" instead of "Show each item" (the list is now open by default) | B-01, B-18 (commit `c42e138`) |

## Compromises

| Item | What B does | Why not more |
|---|---|---|
| Browser Back button and B-15 | The "Leave without sending?" guard covers the sidebar, the role switch and notifications, but not the browser's Back/Forward buttons | Catching Back would need changes to routing (hash history); left as is (approved in the chunk 2 review) |
| Notification type labels and the "Demo example" badge | Unchanged on student screens | They are demo content; changing them would break content parity (Phase 2 future work) |
| V shortcut | Not added; shortcuts only move between questions | A's rule: shortcuts never mark, verify or share (H5 over H7) |
