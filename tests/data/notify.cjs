// Student notifications (src/notifications.ts), review checks (src/review.ts), personal message and mark history.
const store = {};
global.window = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; }, key: i => Object.keys(store)[i] ?? null, get length() { return Object.keys(store).length; } } };
const OUT = __dirname + '/../.out/';
const M = require(OUT + 'assessmentData.js');
const N = require(OUT + 'notifications.js');
const R = require(OUT + 'review.js');
let fails = 0; const check = (n, ok, x = '') => { if (!ok) fails++; console.log(`${ok ? 'PASS' : 'FAIL'} ${n}${x ? '  — ' + x : ''}`); };
const clone = (x) => JSON.parse(JSON.stringify(x));
const base = M.createDemoData(); const before = JSON.stringify(base);
const NOW = '2026-11-14T12:00:00.000Z';

console.log('Creating notifications');
{ const shared = base.submissions.find(s => s.status === 'published' && s.studentId === 'lina');
  const d1 = N.addNotification(base, N.resultNotification(base, shared));
  check('A shared result creates one notification for that student, linked to the result and assessment', !d1.duplicate && d1.data.notifications.length === (base.notifications || []).length + 1 && d1.record.studentId === 'lina' && d1.record.submissionId === shared.id && d1.record.assessmentId === shared.assessmentId);
  const d2 = N.addNotification(d1.data, N.resultNotification(d1.data, shared));
  check('The same action again creates no duplicate', d2.duplicate && d2.data.notifications.length === (base.notifications || []).length + 1);
  check('A student that doesn’t exist gets nothing', !N.addNotification(base, { ...N.resultNotification(base, shared), studentId: 'nobody' }).record);
  const msg = d1.record.message + d1.record.title;
  check('The message has no AI or teacher-only text', !/AI|suggest|rationale|flag|misconception|criteria/i.test(msg), msg);
  const updated = N.resultNotification(base, { ...shared, resultUpdated: true, publishedAt: NOW });
  check('Sharing a corrected result is a new "updated" notification (new key)', updated.kind === 'result-updated' && updated.key !== d1.record.key); }
{ const t1 = N.teacherNotification(base, { studentId: 'omar', kind: 'practice', topicKey: 'fraction-comparison', message: ' Let’s practise! ' });
  const t2 = N.teacherNotification(base, { studentId: 'omar', kind: 'practice', topicKey: 'fraction-comparison', message: 'Let’s practise!' });
  const t3 = N.teacherNotification(base, { studentId: 'omar', kind: 'practice', topicKey: 'fraction-comparison', message: 'Another idea.' });
  check('A practice idea is titled with its topic and keeps the teacher’s words', /Comparing fractions/.test(t1.title) && t1.message === 'Let’s practise!');
  check('The same message twice has the same key (no duplicate); a different message is new', t1.key === t2.key && t1.key !== t3.key); }

console.log('\nEach student sees only their own');
{ let d = clone(base);
  d = N.addNotification(d, N.teacherNotification(d, { studentId: 'lina', kind: 'feedback', message: 'Great work, Lina.' })).data;
  d = N.addNotification(d, N.teacherNotification(d, { studentId: 'omar', kind: 'review-topic', topicKey: 'plant-vocabulary', message: 'Look at plant words again.' })).data;
  const omar = N.notificationsFor(d, 'omar'); const lina = N.notificationsFor(d, 'lina');
  check('Omar’s list has none of Lina’s', omar.every(n => n.studentId === 'omar') && !omar.some(n => /Lina/.test(n.message)));
  check('Lina’s list has only Lina’s message', lina.some(n => /Great work, Lina/.test(n.message)) && lina.every(n => n.studentId === 'lina'));
  const unread = N.unreadCount(omar);
  const marked = N.markNotificationsRead(d, 'omar', [omar.find(n => n.kind === 'review-topic').id], NOW);
  check('Marking one as read lowers the unread count by one and keeps it in the list', N.unreadCount(N.notificationsFor(marked, 'omar')) === unread - 1 && N.notificationsFor(marked, 'omar').length === omar.length);
  const all = N.markNotificationsRead(d, 'omar', undefined, NOW);
  check('"Mark all as read" reads all of Omar’s, none of Lina’s', N.unreadCount(N.notificationsFor(all, 'omar')) === 0 && N.unreadCount(N.notificationsFor(all, 'lina')) === N.unreadCount(lina)); }

console.log('\nOlder saved data');
{ const d = clone(base); const p0 = d.submissions.find(s => s.studentId === 'omar' && s.status === 'published'); p0.seenBy = { student: false, parent: false }; p0.notificationSeen = false;
  const legacy = N.notificationsFor(d, 'omar').filter(n => n.legacy);
  check('Results and replies saved before notifications existed still appear', legacy.length >= 1 && legacy.every(n => n.kind === 'result' || n.kind === 'result-updated' || n.kind === 'reply'), legacy.map(n => n.kind).join());
  const sub = d.submissions.find(s => s.id === legacy.find(n => n.submissionId)?.submissionId);
  const withRecord = N.addNotification(d, N.resultNotification(d, sub)).data;
  check('…but never twice once a saved notification covers the same result', N.notificationsFor(withRecord, 'omar').filter(n => n.submissionId === sub.id).length === 1);
  const read = N.markNotificationsRead(d, 'omar', undefined, NOW);
  check('Reading old items updates their source records (seen markers)', read.submissions.filter(s => s.studentId === 'omar' && s.status === 'published').every(s => s.seenBy.student) && read.helpRequests.filter(h => h.studentId === 'omar' && h.status === 'answered').every(h => h.responseSeen !== false));
  const old = clone(base); delete old.notifications; store[M.STORAGE_KEY] = JSON.stringify(old);
  check('Saved data without notifications loads unchanged', M.readAssessmentData().notifications === undefined);
  const saved = N.addNotification(clone(base), N.teacherNotification(base, { studentId: 'omar', kind: 'feedback', message: 'Hi' })).data; store[M.STORAGE_KEY] = JSON.stringify(saved);
  check('Saved notifications are kept after a reload', JSON.stringify(M.readAssessmentData().notifications) === JSON.stringify(saved.notifications)); }

console.log('\nPersonal message and corrections');
{ const pub = clone(base.submissions.find(s => s.status === 'published' && s.studentId === 'omar'));
  pub.overallFeedback = 'Well done!';
  const reopened = M.reopenSubmission(pub, 'fix', NOW);
  const edited = { ...reopened, overallFeedback: 'Changed during correction' };
  check('Cancelling a correction puts back the personal message that was shared', M.cancelReopen(edited).overallFeedback === 'Well done!');
  const none = M.cancelReopen({ ...M.reopenSubmission({ ...pub, overallFeedback: undefined }, '', NOW), overallFeedback: 'New text' });
  check('…and removes one added during the correction', none.overallFeedback === undefined); }

console.log('\nReview checks');
{ const sub = base.submissions.find(s => s.id === 'demo-omar-plants-review');
  const qs = M.getSubmissionQuestions(base, sub);
  const a0 = sub.answers.find(a => a.questionId === qs[0].id);
  const c0 = R.answerChecks(qs[0], a0);
  check('An answer the scan was unsure about is flagged as uncertain', c0.some(c => c.kind === 'uncertain' && !c.resolved), c0.map(c => c.kind).join());
  check('A very short answer is flagged as possibly incomplete', c0.some(c => c.kind === 'incomplete'));
  const verified = R.answerChecks(qs[0], M.approveAnswer(a0));
  check('Verifying the answer resolves its checks', verified.every(c => c.resolved));
  check('A changed suggestion needs a mark choice even after verifying', R.answerChecks(qs[0], { ...M.approveAnswer(a0), suggestionChanged: true }).some(c => c.kind === 'changed' && !c.resolved));
  const progress = R.reviewProgress(qs, sub, sub.language);
  check('Review progress counts checked answers and those needing attention', progress.reviewed === sub.answers.filter(a => a.verified && !a.suggestionChanged).length && progress.attention >= 1);
  check('Publishing is still blocked while answers are unverified (same gate)', M.getPublishBlockers(base, sub).some(b => b.kind === 'verify'));
  const fq = base.assessments.find(a => a.id === 'fractions').questions.en.find(q => q.id === 'compare-fractions');
  const wrong = R.answerChecks(fq, { questionId: fq.id, sourceText: '', extractedText: 'A quarter is bigger because 4 is more than 2.', ocrConfidence: 95, verified: false, aiScore: 0, teacherScore: 0, aiFeedback: '', teacherFeedback: '', confidence: 'high' });
  check('A known wrong idea is flagged for the teacher’s judgement', wrong.some(c => c.kind === 'wrong-idea'));
  const bd = R.markBreakdown(fq, { questionId: fq.id, extractedText: 'A half is bigger, the pieces are bigger.', aiMatchedTerms: ['Says one half is larger (2/2)', 'Explains piece size (1/2)'], aiMissingTerms: ['Explains piece size (partly)'] });
  check('The breakdown separates credited, part marks and missing ideas, and lists the criteria', bd.credited.length === 2 && bd.credited[1].partial && /Part marks/.test(bd.partialNote) && bd.missing.length === 0 && bd.criteria.length >= 2, JSON.stringify(bd.credited)); }

console.log('\nPredefined demo notifications');
{ const demo = (base.notifications || []).filter(n => n.demo);
  check('Four demo notifications ship with the demo, all for Omar only, marked demo', demo.length === 4 && demo.every(n => n.studentId === 'omar' && n.demo) && !(base.notifications || []).some(n => n.demo && n.studentId !== 'omar'));
  check('Titles, types and the 72% grade as specified', JSON.stringify(demo.map(n => n.title)) === JSON.stringify(["New assessment result!", "Let's practise fractions!", "A little tip for you!", "Your teacher is here to help!"]) && JSON.stringify(demo.map(n => n.label)) === JSON.stringify(['Grade', 'Learning Recommendation', 'Teacher Feedback', 'Additional Support']) && demo[0].grade === 72);
  check('Mixed read state: three unread, one read', demo.filter(n => !n.readAt).length === 3 && demo.filter(n => n.readAt).length === 1);
  check('Actions lead only to existing pages (results, the shared fractions result, Get help)', demo.every(n => ['results', 'result', 'practice', 'help'].includes(n.action.to)) && base.submissions.some(s => s.id === demo[2].action.submissionId && s.status === 'published' && s.studentId === 'omar') && base.assignments.some(a => a.studentId === 'omar' && a.assessmentId === demo[1].action.assessmentId));
  check('Omar’s unread count includes them; Lina gets none', N.unreadCount(N.notificationsFor(base, 'omar')) >= 3 && N.notificationsFor(base, 'lina').every(n => !n.demo));
  { const r = base.submissions.find(x => x.id === M.DEMO_RESULT_ID);
    check('The 72% demo result is a shared result among Omar’s results: 18/25 = 72%, built from the grade and topic, marked demo', r && r.studentId === 'omar' && r.status === 'published' && r.demo && M.getSubmissionProgress(base, r) === 72 && M.getSubmissionScore(base, r) === 18 && M.getSubmissionMaxScore(base, r) === 25 && r.resultHighlights.weakness === 'Fractions' && r.resultHighlights.recurringError === 'Incorrect comparison of fractions' && r.resultHighlights.support === 'Requires additional support in fractions' && r.learningGapDecisions['fraction-comparison'] === 'confirmed' && r.flags.some(f => f.decision === 'confirmed' && /additional support in fractions/.test(f.title)) && /no uploaded paper/.test(r.fileName));
    check('Its marks are teacher-approved; where they differ from the AI suggestion, the change is logged', r.answers.every(a => a.verified && a.markSource === 'teacher') && r.answers.filter(a => a.teacherScore !== a.aiScore).every(a => a.markHistory?.length === 1 && a.markHistory[0].aiScore === a.aiScore));
    check('Nothing is pending, so it never enters the review queue; publishing rules unchanged', M.getPublishBlockers(base, r).length === 0 && r.status === 'published');
    check('The grade notification opens exactly this result', demo[0].action.submissionId === r.id && demo[0].submissionId === r.id); }
  check('They never appear in the teacher’s "sent" list', N.sentTo(base, 'omar').every(n => !n.demo));
  const older = clone(base); delete older.notifications; delete older.demoNotificationsSeeded; store[M.STORAGE_KEY] = JSON.stringify(older);
  const once = M.readAssessmentData();
  check('Saved data from before: the four are added once', once.notifications.filter(n => n.demo).length === 4 && once.demoNotificationsSeeded === 1);
  store[M.STORAGE_KEY] = JSON.stringify(once);
  check('Loading again adds nothing more', M.readAssessmentData().notifications.filter(n => n.demo).length === 4);
  const readAll = N.markNotificationsRead(once, 'omar', undefined, NOW); store[M.STORAGE_KEY] = JSON.stringify(readAll);
  check('Read state of demo notifications is kept after a reload', M.readAssessmentData().notifications.filter(n => n.demo).every(n => n.readAt));
  store[M.STORAGE_KEY] = JSON.stringify({ ...clone(base), notifications: [] });
  check('Once added, they are not re-added (an emptied list stays empty)', M.readAssessmentData().notifications.length === 0);
  const half = clone(base); delete half.demoNotificationsSeeded; half.notifications = half.notifications.filter(n => n.id !== 'demo-note-tip'); store[M.STORAGE_KEY] = JSON.stringify(half);
  check('Older data with some of them gets only the missing one, without duplicates', M.readAssessmentData().notifications.filter(n => n.demo).length === 4); }

check('\nThe helpers never change the data they are given', JSON.stringify(base) === before);
console.log(fails ? `${fails} FAILED` : 'ALL PASSED');
