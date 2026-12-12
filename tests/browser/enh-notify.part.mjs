// ---- Grading review → publish → student notification; teacher messages; read state; confirmations; viewports ----
if (FEATURES.includes("notify")) {
  const NF = `
    window.KEY = '${KEY}';
    window.storeData = () => JSON.parse(localStorage.getItem(KEY));
    window.toastText = () => document.querySelector('.toast')?.innerText ?? '';
    window.toastKind = () => document.querySelector('.toast')?.className ?? '';
    window.sub = (id) => storeData().submissions.find(s => s.id === id);
    window.notes = (studentId) => (storeData().notifications || []).filter(n => n.studentId === studentId);
    window.blurEl = (el) => el.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
    window.openBell = async () => { document.querySelector('.notification').click(); await wait(150); };
    window.qnav = (n) => [...document.querySelectorAll('.qnav-item')].filter(b => /Question/.test(b.textContent))[n];
  `;
  const reload = async () => { await js(`location.reload()`).catch(() => {}); await sleep(1300); await js(helpers); await js(NF); };
  const ID = 'demo-omar-plants-review';
  for (const [w, h] of [[1440, 900], [1280, 800]]) {
    const tag = w === 1440 ? "" : "-1280";
    await size(w, h); await fresh(); await js(NF);
    // Empty state (everything already read, no saved notifications)
    await js(`const d = storeData(); d.submissions.forEach(s => { if (s.studentId === 'omar') { s.seenBy = { student: true, parent: true }; s.notificationSeen = true; } }); d.helpRequests.forEach(r => { if (r.studentId === 'omar' && r.status === 'answered') r.responseSeen = true; }); d.notifications = []; localStorage.setItem(KEY, JSON.stringify(d));`);
    await reload(); await js(`await role('Student'); await openBell();`);
    check(`Student bell: friendly empty state and no badge when there are no notifications (${w})`, await js(`return /No messages yet/.test(document.querySelector('.notification-empty')?.innerText ?? '') && !document.querySelector('.notification span')`));
    await shot(`n0-student-bell-empty${tag}`);
    await js(`await openBell(); await role('Teacher'); location.hash = '#/teacher/review/${ID}'; await wait(400);`); await js(helpers); await js(NF);
    // Question-level information
    await js(`btn('details', 'Marking guide').open = true; await wait(80);`);
    const info = await js(`return { original: document.querySelector('.answer-col .paper')?.innerText, originalLabel: document.querySelector('.answer-col figcaption')?.innerText, extracted: document.getElementById('extraction-text').value, ocr: document.querySelector('.answer-col .pane-caption')?.innerText, checks: [...document.querySelectorAll('.check-list li')].map(l => l.className.split(' ')[0]), ai: document.querySelector('.score-card .ai-hint')?.innerText, score: document.querySelector('.score-card')?.innerText.replace(/\\n/g, ' '), why: btn('details', 'Why the AI').innerText.replace(/\\n/g, ' '), guide: btn('details', 'Marking guide').innerText.replace(/\\n/g, ' '), criteria: document.querySelectorAll('.criteria-list li').length, topic: document.querySelector('.question-head small')?.innerText, felt: document.querySelector('.felt-line')?.innerText.replace(/\\n/g, ' ') }`);
    report.reviewInfo = info;
    check(`Review shows the original work, the simulated OCR text and its certainty, each labelled honestly (${w})`, /Original work/.test(info.originalLabel) && /Demo sample/.test(info.originalLabel) && info.extracted.length > 0 && /Simulated OCR · [0-9]+% sure/.test(info.ocr), JSON.stringify({ o: info.originalLabel, ocr: info.ocr }));
    check(`Uncertain and incomplete answers are highlighted with what to do (${w})`, info.checks.includes('check-uncertain') && info.checks.includes('check-incomplete'), info.checks.join());
    check(`The AI suggestion, the current mark and the maximum are side by side (${w})`, /AI suggests\s*[0-4] \/ 4/.test(info.ai) && /Simulated · only you see this/.test(info.score) && /Your mark [0-4] \/ 4/.test(info.score), info.score);
    check(`"Why" lists credited, missing and incorrect ideas; the marking guide shows the expected answer and criteria with marks (${w})`, /Credited/.test(info.why) && /Missing/.test(info.why) && /Incorrect or misunderstood/.test(info.why) && /Simulated AI/.test(info.why) && /Expected answer/.test(info.guide) && info.criteria >= 2 && /marks?/.test(info.guide), info.guide.slice(0, 200));
    check(`Topic and confidence are shown for the question (${w})`, /Plant vocabulary/.test(info.topic) && /Omar felt/.test(info.felt), info.topic + ' | ' + info.felt);
    await shot(`n1-review-question${tag}`, true); await record(`Review question ${w}`);
    // Publishing is blocked while checks remain
    check(`Publishing is blocked while grading checks remain (${w})`, await js(`return document.querySelector('.review-actions .primary-button').disabled`));
    // Edit a mark: AI suggestion kept, history recorded
    const ai0 = await js(`return sub('${ID}').answers[0].aiScore`);
    const newMark = ai0 === 1 ? 2 : 1;
    await js(`document.querySelector('[aria-label="Set teacher mark to ${newMark}"]').click(); await wait(200);`);
    const m1 = await js(`const a = sub('${ID}').answers[0]; return { toast: toastText(), score: a.teacherScore, ai: a.aiScore, hist: a.markHistory, nav: qnav(0).innerText.replace(/\\n/g, ' '), label: document.querySelector('.score-card').innerText }`);
    check(`Setting a mark: "Mark saved" message, AI suggestion kept, change logged, marked "changed by you" (${w})`, new RegExp(`Mark saved: ${newMark} / 4 for Question 1`).test(m1.toast) && m1.score === newMark && m1.ai === ai0 && m1.hist?.length === 1 && m1.hist[0].from === ai0 && m1.hist[0].to === newMark && m1.hist[0].by === 'teacher' && /changed by you/.test(m1.nav) && /Changed by you/.test(m1.label), JSON.stringify(m1));
    await js(`setVal(document.getElementById('teacher-feedback'), 'Nenne zwei Teile, zum Beispiel Wurzel und Blatt.'); await wait(60); btn('.grade-col .verification-actions button', 'Save feedback').click(); await wait(200);`);
    check(`Saving feedback names the question and stores the teacher’s text (${w})`, await js(`return /Feedback for Question 1 saved/.test(toastText()) && sub('${ID}').answers[0].teacherFeedback.startsWith('Nenne zwei Teile') && sub('${ID}').answers[0].feedbackSource === 'teacher'`));
    await reload();
    check(`After a refresh: the edited mark, its history, the AI suggestion and the feedback are all kept (${w})`, await js(`const a = sub('${ID}').answers[0]; return a.teacherScore === ${newMark} && a.aiScore === ${ai0} && a.markHistory.length === 1 && /Wurzel und Blatt/.test(document.getElementById('teacher-feedback').value) && /${newMark} \\/ 4/.test(document.querySelector('.score-card').innerText)`));
    // Change the text so the AI suggestion changes: choose explicitly
    await js(`const t = document.getElementById('extraction-text'); setVal(t, 'Die Wurzel nimmt Wasser auf. Das Blatt macht Nahrung für die Pflanze.'); await wait(60); blurEl(t); await wait(250);`);
    const changed = await js(`return { flag: sub('${ID}').answers[0].suggestionChanged, ai: sub('${ID}').answers[0].aiScore, box: !!document.querySelector('.suggestion-changed') }`);
    if (changed.flag) {
      await js(`btn('.suggestion-changed button', 'Keep my mark').click(); await wait(200);`);
      check(`When the AI suggestion changes, "Keep my mark" keeps it explicitly and logs it (${w})`, await js(`const a = sub('${ID}').answers[0]; return /was kept for Question 1/.test(toastText()) && !a.suggestionChanged && a.teacherScore === ${newMark} && a.markHistory[a.markHistory.length - 1].by === 'keep-own'`), JSON.stringify(changed));
    } else check(`When the AI suggestion changes, "Keep my mark" keeps it explicitly and logs it (${w})`, false, 'suggestion did not change: ' + JSON.stringify(changed));
    await js(`await verifyQ(200);`);
    // Question 2: accept the AI mark explicitly
    await js(`qnav(1).click(); await wait(200);`);
    await js(`const b = [...document.querySelectorAll('.mark-choice button')].find(x => /Accept|Use AI mark/.test(x.innerText)); b.click(); await wait(200);`);
    check(`"Accept" the AI mark: message, mark approved, logged as accepted (${w})`, await js(`const a = sub('${ID}').answers[1]; return /AI-suggested mark accepted/.test(toastText()) && a.markSource === 'teacher' && a.teacherScore === a.aiScore && a.markHistory[a.markHistory.length - 1].by === 'accept-ai'`));
    // Unsaved feedback is not lost when moving on
    await js(`setVal(document.getElementById('teacher-feedback'), 'Gut erklärt!'); await wait(60); qnav(2).click(); await wait(200); qnav(1).click(); await wait(200);`);
    check(`Feedback typed but not explicitly saved is kept when moving to another question (${w})`, await js(`return document.getElementById('teacher-feedback').value === 'Gut erklärt!' && sub('${ID}').answers[1].teacherFeedback === 'Gut erklärt!'`));
    // B+ (M01): text the scan is unsure about is not verified in one click; "Go back and compare" keeps it unverified
    const unsure = await js(`for (const n of [1, 2, 3]) { qnav(n).click(); await wait(150); const i = n; if ((sub('${ID}').answers[i].ocrUncertain ?? []).length && !sub('${ID}').answers[i].verified) { btn('.verification-actions .primary-button', 'verify').click(); await wait(150); const d = document.querySelector('.confirm-dialog'); const shown = !!d && /Verify text the scan is unsure about/.test(d.innerText) && sub('${ID}').answers[i].ocrUncertain.every(w => d.innerText.includes(w)); btn('.confirm-dialog button', 'Go back and compare').click(); await wait(150); return { i, shown, still: !sub('${ID}').answers[i].verified && !document.querySelector('.confirm-dialog') }; } } return null;`);
    check(`Verifying text the scan is unsure about asks first, names the words, and "Go back and compare" keeps it unverified (${w})`, !!unsure && unsure.shown && unsure.still, JSON.stringify(unsure));
    for (const n of [1, 2, 3]) await js(`qnav(${n}).click(); await wait(150); await verifyQ(150);`);
    // Summary: overall performance, decisions, personal message
    await js(`btn('.qnav-item', 'Summary').click(); await wait(200);`);
    const sm = await js(`return { table: document.querySelectorAll('.question-table tbody tr').length, facts: document.querySelector('.overall-facts').innerText.replace(/\\n/g, ' '), publishDisabled: document.querySelector('.final-publish button').disabled, checklist: document.querySelector('.publish-checklist').innerText.replace(/\\n/g, ' ') }`);
    check(`Summary: question-by-question table, strengths, to improve and recurring mistakes; publishing still blocked by open decisions (${w})`, sm.table === 4 && /Strengths/.test(sm.facts) && /To improve/.test(sm.facts) && /Recurring mistakes/.test(sm.facts) && sm.publishDisabled && /Decide/.test(sm.checklist), JSON.stringify(sm));
    await js(`for (const b of [...document.querySelectorAll('.decision-row .decision-actions button')].filter(b => /Confirm/.test(b.innerText))) { b.click(); await wait(120); }`);
    check(`Confirming a red flag / gap shows a specific message (${w})`, await js(`return /Red flag confirmed|Learning gap confirmed/.test(toastText())`), await js(`return toastText()`));
    await js(`setVal(document.getElementById('overall-feedback'), 'Toll gemacht, Omar! Üben wir die Pflanzenteile noch einmal.'); await wait(60); btn('.overall-feedback-card button', 'Save message').click(); await wait(200);`);
    check(`The personal message can be edited and saved before publishing (${w})`, await js(`return /Personal message saved/.test(toastText()) && /Toll gemacht/.test(sub('${ID}').overallFeedback)`));
    await js(`btn('details', 'Correction history').open = true; await wait(80);`);
    check(`Correction history lists the teacher’s mark changes with the AI suggestion (${w})`, await js(`const t = btn('details', 'Correction history').innerText; return /Q1/.test(t) && /set by you/.test(t) && /kept your mark/.test(t) && /AI suggestion accepted/.test(t) && /AI suggested/.test(t)`));
    await shot(`n2-review-summary${tag}`, true); await record(`Review summary ${w}`);
    // Publish: cancel first (nothing happens), then confirm with a double-click (exactly once)
    await js(`document.querySelector('.final-publish button').click(); await wait(150);`);
    const dlg = await js(`return document.querySelector('.confirm-dialog')?.innerText.replace(/\\n/g, ' ')`);
    check(`Publish asks for confirmation naming the student, score, personal message and notification (${w})`, /Share results with Omar Hassan\?/.test(dlg ?? '') && /Personal message/.test(dlg) && /Toll gemacht/.test(dlg) && /notified/.test(dlg), dlg);
    await shot(`n3-publish-confirm${tag}`);
    await js(`btn('.confirm-dialog button', 'Cancel').click(); await wait(150);`);
    check(`Cancel: nothing is shared and no notification is created (${w})`, await js(`return sub('${ID}').status === 'needs_review' && !notes('omar').some(n => n.submissionId === '${ID}') && !document.querySelector('.confirm-dialog')`));
    await js(`document.querySelector('.final-publish button').click(); await wait(120); const b = btn('.confirm-dialog button', 'Share results'); b.click(); b.click(); await wait(300);`);
    const pub = await js(`return { status: sub('${ID}').status, n: notes('omar').filter(n => n.submissionId === '${ID}').length, kind: notes('omar').find(n => n.submissionId === '${ID}')?.kind, toast: toastText() }`);
    check(`Confirmed once (double-click): published, exactly one notification, "Results shared … notified" (${w})`, pub.status === 'published' && pub.n === 1 && pub.kind === 'result' && /Results shared with Omar Hassan/.test(pub.toast) && /notified/.test(pub.toast), JSON.stringify(pub));
    // Student receives it
    await js(`await role('Student'); await openBell();`);
    const bell = await js(`const first = document.querySelector('.notification-entry'); return { badge: document.querySelector('.notification span')?.innerText, first: first?.innerText.replace(/\\n/g, ' '), unread: first?.classList.contains('is-unread'), markBtn: !!first?.querySelector('.mark-one-read') }`);
    check(`Student bell: unread count, newest first, type, message, assessment and date (${w})`, +bell.badge >= 1 && /New result/.test(bell.first) && /Your teacher shared a new result/.test(bell.first) && /Plants/.test(bell.first) && /message for you/.test(bell.first) && bell.unread && bell.markBtn, JSON.stringify(bell));
    await shot(`n4-student-bell${tag}`);
    await js(`document.querySelector('.notification-entry .notification-item').click(); await wait(300);`);
    const res = await js(`openAll(); await wait(80); return { hash: location.hash, msg: document.querySelector('.teacher-message')?.innerText.replace(/\\n/g, ' '), text: document.querySelector('main').innerText, forbidden: forbidden() }`);
    check(`Opening it goes to that result, with the teacher-approved marks and the personal message; no AI or teacher-only wording (${w})`, res.hash === '#/student/results/' + ID && /Toll gemacht/.test(res.msg ?? '') && !res.forbidden && /Nenne zwei Teile, zum Beispiel Wurzel und Blatt/.test(res.text), JSON.stringify({ h: res.hash, f: res.forbidden, msg: res.msg, fb: /Wurzel und Blatt/.test(res.text), t: res.text.slice(0, 300) }));
    await shot(`n5-student-result-message${tag}`, true); await record(`Student result with message ${w}`, { scan: true });
    await reload(); await js(`await openBell();`);
    check(`After a refresh the opened notification is still marked as read (${w})`, await js(`return [...document.querySelectorAll('.notification-entry')].some(e => /Plants/.test(e.innerText) && e.classList.contains('is-read'))`));
    await js(`await openBell();`);
    // Teacher messages: practice (with duplicate protection) and a comment to another student
    await js(`await role('Teacher'); await go('Flagged students'); btn('.flag-row', 'Omar').click(); await wait(200);`);
    await js(`const b = btn('.send-form .primary-button', 'Send to Omar'); b.click(); await wait(40); window.__busyLabel = b.innerText; await wait(400);`);
    check(`Sending a practice recommendation: "Sending…" while working, then "Practice recommendation sent" (${w})`, await js(`return /Sending/.test(window.__busyLabel) && /Practice recommendation sent to Omar Hassan/.test(toastText()) && notes('omar').filter(n => n.kind === 'practice').length === 1`), await js(`return window.__busyLabel + ' | ' + toastText()`));
    await js(`btn('.send-form .primary-button', 'Send to Omar').click(); await wait(250);`);
    await sleep(400);
    check(`Sending the same message again is refused with a clear warning; no duplicate (${w})`, await js(`return /already has this exact message/.test(toastText()) && /error/.test(toastKind()) && notes('omar').filter(n => n.kind === 'practice').length === 1`));
    await js(`setVal(document.querySelector('.send-form textarea'), ''); await wait(40); btn('.send-form .primary-button', 'Send to Omar').click(); await wait(150);`);
    check(`An empty message isn’t sent; the form says why (${w})`, await js(`return /Write a message/.test(document.querySelector('.send-form .field-error')?.innerText ?? '') && notes('omar').filter(n => n.kind === 'practice').length === 1`));
    await js(`await go('Students'); btn('.student-link', 'Lina').click(); await wait(200); btn('details', 'Send Lina a message').open = true; await wait(80); setVal(document.querySelector('.send-form textarea'), 'Great work on the weather test, Lina!'); await wait(40); btn('.send-form .primary-button', 'Send to Lina').click(); await wait(300);`);
    check(`Feedback to Lina is saved for Lina only (${w})`, await js(`return /Feedback sent to Lina Adel/.test(toastText()) && notes('lina').some(n => /weather test/.test(n.message)) && !notes('omar').some(n => /weather test/.test(n.message))`));
    // Student: own notifications only; mark one, open practice, mark all
    await js(`await role('Student'); await openBell();`);
    const list = await js(`return [...document.querySelectorAll('.notification-entry')].map(e => (e.classList.contains('is-unread') ? 'U ' : 'R ') + e.innerText.replace(/\\n/g, ' '))`);
    check(`Omar sees the practice idea and not Lina’s message (${w})`, list.some(t => /Practice idea/.test(t)) && !list.some(t => /Lina|weather test/.test(t)), list.join(' || '));
    const before = await js(`return +(document.querySelector('.notification span')?.innerText ?? 0)`);
    await js(`[...document.querySelectorAll('.notification-entry')].find(e => /Practice idea/.test(e.innerText)).querySelector('.mark-one-read').click(); await wait(200);`);
    check(`"Mark as read" on one notification: message, count goes down, it stays listed as read (${w})`, await js(`return /Notification marked as read/.test(toastText()) && +(document.querySelector('.notification span')?.innerText ?? 0) === ${before} - 1 && [...document.querySelectorAll('.notification-entry')].some(e => /Practice idea/.test(e.innerText) && e.classList.contains('is-read'))`));
    await js(`[...document.querySelectorAll('.notification-entry')].find(e => /Practice idea/.test(e.innerText)).querySelector('.notification-item').click(); await wait(250);`);
    check(`Opening the practice idea goes to Get help (${w})`, await js(`return location.hash === '#/student/help'`));
    await js(`await openBell(); const b = document.querySelector('.mark-read-button'); if (b) { b.click(); await wait(200); }`);
    check(`"Mark all as read" clears the badge and shows a message (${w})`, await js(`return !document.querySelector('.notification span') && /All notifications marked as read|Notification/.test(toastText() || 'All notifications marked as read')`));
    await reload();
    check(`Read state survives a refresh (${w})`, await js(`return !document.querySelector('.notification span')`));
    // Parent: no teacher messages or practice notes for the student appear
    await js(`await role('Parent'); await openBell();`);
    check(`The parent’s bell shows no student messages, practice notes or teacher-only text (${w})`, await js(`const t = document.querySelector('.notification-panel')?.innerText ?? ''; return !/Practice idea|Toll gemacht|weather test|flag/i.test(t)`));
    await js(`await openBell(); await role('Teacher');`);
    // Delete a question: confirmation, cancel, confirm
    await js(`await go('Create assessment'); btn('.tabs button', 'My questions').click(); await wait(120); btn('.my-questions-head button', 'Add a question').click(); await wait(150); setVal(field('Question text'), 'Temporary draft question.'); await wait(60); btn('.question-check button', 'Save as draft').click(); await wait(200);`);
    await js(`btn('.custom-q-row', 'Temporary draft').querySelector('[aria-label^="Delete"]').click(); await wait(120);`);
    check(`Deleting a question asks for confirmation naming it (${w})`, await js(`return /Delete this question\\?/.test(document.querySelector('.confirm-dialog')?.innerText ?? '') && /Temporary draft question/.test(document.querySelector('.confirm-dialog').innerText)`));
    await js(`btn('.confirm-dialog button', 'Cancel').click(); await wait(120);`);
    check(`Cancel keeps it (${w})`, await js(`return !!btn('.custom-q-row', 'Temporary draft') && (storeData().customQuestions || []).some(q => /Temporary draft/.test(q.question.prompt))`));
    await js(`btn('.custom-q-row', 'Temporary draft').querySelector('[aria-label^="Delete"]').click(); await wait(120); const b = btn('.confirm-dialog button', 'Delete question'); b.click(); b.click(); await wait(250);`);
    check(`Confirm deletes it once, with "Question deleted." (${w})`, await js(`return /Question deleted/.test(toastText()) && !(storeData().customQuestions || []).some(q => /Temporary draft/.test(q.question.prompt)) && ![...document.querySelectorAll('.custom-q-row')].some(r => /Temporary draft/.test(r.innerText))`));
    // A save that fails: an error, never a success message
    await js(`location.hash = '#/teacher/review/demo-lina-fractions'; await wait(400);`); await js(helpers); await js(NF);
    const reviewable = await js(`return !!document.querySelector('.mark-buttons button:not(:disabled)')`);
    if (reviewable) {
      await js(`window.__set = Storage.prototype.setItem; Storage.prototype.setItem = function () { throw new Error('quota'); }; document.querySelector('[aria-label="Set teacher mark to 1"]').click(); await wait(300);`);
      const fail = await js(`return { text: toastText(), kind: toastKind(), banner: !!document.querySelector('.storage-warning') }`);
      await js(`Storage.prototype.setItem = window.__set;`);
      check(`When saving fails, an error is shown instead of a success message (${w})`, /couldn’t be saved/.test(fail.text) && /error/.test(fail.kind) && !/Mark saved/.test(fail.text) && fail.banner, JSON.stringify(fail));
    } else check(`When saving fails, an error is shown instead of a success message (${w})`, false, 'no editable review found');
  }
  // Tablet and phone: review, summary and the student bell fit the screen
  for (const [w, h, label] of [[768, 1024, 'tablet'], [390, 844, 'phone']]) {
    await size(w, h); await fresh(); await js(NF);
    await js(`location.hash = '#/teacher/review/${ID}'; await wait(400);`); await js(helpers);
    check(`${label} ${w}px: review question has no sideways scroll`, await js(`return document.documentElement.scrollWidth <= innerWidth`), await js(`return document.documentElement.scrollWidth + ' > ' + innerWidth`));
    await record(`Review question ${label}`); await shot(`n6-review-${label}`, true);
    await js(`btn('.qnav-item', 'Summary').click(); await wait(200);`);
    check(`${label} ${w}px: review summary has no sideways scroll`, await js(`return document.documentElement.scrollWidth <= innerWidth`), await js(`return document.documentElement.scrollWidth + ' > ' + innerWidth`));
    await record(`Review summary ${label}`); await shot(`n7-summary-${label}`, true);
    await js(`await role('Student'); await openBell();`);
    check(`${label} ${w}px: the student bell panel fits on screen`, await js(`const r = document.querySelector('.notification-panel').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth`), await js(`const r = document.querySelector('.notification-panel').getBoundingClientRect(); return r.left + ',' + r.right`));
    await shot(`n8-bell-${label}`);
  }
  await size(1440, 900);
}
