const M = require(__dirname + '/../.out/assessmentData.js');
let fails = 0; const check = (n, ok, x = '') => { if (!ok) fails++; console.log(`${ok ? 'PASS' : 'FAIL'} ${n}${x ? '  — ' + x : ''}`); };
const data = M.createDemoData();
const clone = o => JSON.parse(JSON.stringify(o));
const NOW = '2026-11-13T12:00:00.000Z', LATER = '2026-11-14T09:00:00.000Z';

console.log('Publish blockers');
let lina = clone(data.submissions.find(s => s.id === 'demo-lina-fractions'));
let bl = M.getPublishBlockers(data, lina);
check('unreviewed record lists verify, gap and flag blockers', ['verify', 'gap', 'flag'].every(k => bl.some(b => b.kind === k)), bl.map(b => b.kind).join(','));
check('publishSubmission refuses while blocked', M.publishSubmission(data, lina, NOW) === undefined);
const qs = M.getSubmissionQuestions(data, lina);
lina.answers = lina.answers.map(a => M.approveAnswer(a));
lina.learningGapDecisions = Object.fromEntries(lina.learningGaps.map(t => [t, 'confirmed']));
lina.flags = lina.flags.map(f => ({ ...f, decision: 'dismissed' }));
check('fully reviewed: no blockers', M.getPublishBlockers(data, lina).length === 0);
// changed-mark gate
const i = lina.answers.findIndex(a => a.questionId === 'fraction-model');
let changed = clone(lina); changed.answers[i] = M.applyExtractedText(qs[i], 'en', changed.answers[i], 'nothing', true);
bl = M.getPublishBlockers(data, changed);
check('verified but AI disagrees after text change: blocked by changed-mark', bl.length === 1 && bl[0].kind === 'changed-mark', bl[0]?.text);
check('  publishSubmission refuses it', M.publishSubmission(data, changed, NOW) === undefined);
check('  teacher mark untouched while blocked', changed.answers[i].teacherScore === lina.answers[i].teacherScore);
const keep = clone(changed); keep.answers[i] = { ...keep.answers[i], markSource: 'teacher', suggestionChanged: false };
check('"Keep my mark" unblocks with the teacher mark', M.getPublishBlockers(data, keep).length === 0 && keep.answers[i].teacherScore === 4);
const use = clone(changed); use.answers[i] = { ...use.answers[i], teacherScore: use.answers[i].aiScore, markSource: 'teacher', suggestionChanged: false };
check('"Use AI suggestion" unblocks with the AI mark', M.getPublishBlockers(data, use).length === 0 && use.answers[i].teacherScore === 0);

console.log('\nPublish → reopen → cancel / republish');
const pub = M.publishSubmission(data, lina, NOW);
check('publish sets status, date, unseen for both roles', pub.status === 'published' && pub.publishedAt === NOW && pub.seenBy.student === false && pub.seenBy.parent === false && !pub.resultUpdated);
check('a published result cannot be published again', M.publishSubmission(data, pub, LATER) === undefined);
const re = M.reopenSubmission(pub, '  Q3 deserves more  ', LATER);
check('reopen: back to review, reason trimmed, snapshot kept', re.status === 'needs_review' && re.reopened.reason === 'Q3 deserves more' && re.reopened.previous.publishedAt === NOW);
check('reopen on an unpublished record is refused', M.reopenSubmission(lina, 'x', LATER) === undefined);
const edited = clone(re); edited.answers[0] = { ...edited.answers[0], teacherScore: 1, teacherFeedback: 'changed' }; edited.flags[0].decision = 'confirmed';
const back = M.cancelReopen(edited);
const core = s => JSON.stringify({ a: s.answers, g: s.learningGaps, d: s.learningGapDecisions, f: s.flags, p: s.publishedAt, n: s.seenBy });
check('cancel restores the shared version exactly, edits discarded', back.status === 'published' && core(back) === core(pub) && !back.reopened);
check('cancel on a record that was not reopened is refused', M.cancelReopen(lina) === undefined);
const re2 = clone(edited); re2.answers[0].teacherScore = 3;
const repub = M.publishSubmission(data, re2, '2026-11-15T10:00:00.000Z');
check('republish: shared again, flagged as updated, unseen for both', repub.status === 'published' && repub.resultUpdated && !repub.seenBy.student && !repub.seenBy.parent && !repub.reopened);
check('revision history records the earlier version', repub.revisions.length === 1 && repub.revisions[0].publishedAt === NOW && repub.revisions[0].reason === 'Q3 deserves more' && repub.revisions[0].score === pub.answers.reduce((s, a) => s + a.teacherScore, 0), JSON.stringify(repub.revisions[0]));
const r3 = M.publishSubmission(data, M.reopenSubmission(repub, '', '2026-11-16T10:00:00.000Z'), '2026-11-16T11:00:00.000Z');
check('second correction appends, keeps the first', r3.revisions.length === 2 && r3.revisions[0].publishedAt === NOW);

console.log('\nOne submission per assignment');
// The predefined demo result answers its own demo assignment on purpose; older history records must not.
const omarA = data.assignments.filter(a => a.studentId === 'omar' && a.id !== 'assignment-omar-fractions-check');
check('demo history records do not count as submissions for current assignments', omarA.every(a => !M.getAssignmentSubmission(data, a)));
const d2 = clone(data);
d2.submissions.unshift({ id: 'upload-1', studentId: 'omar', assessmentId: 'plants', language: 'en', fileName: 'a.pdf', uploadedAt: NOW, status: 'processing', answers: [], learningGaps: [], flags: [], notificationSeen: false, assignmentId: 'assignment-omar-plants' });
check('linked upload found for its assignment only', M.getAssignmentSubmission(d2, omarA[0])?.id === 'upload-1' && !M.getAssignmentSubmission(d2, omarA[1]));
const d3 = clone(data);
d3.submissions.unshift({ id: 'upload-2', studentId: 'omar', assessmentId: 'fractions', language: 'de', fileName: 'b.pdf', uploadedAt: NOW, status: 'needs_review', answers: [], learningGaps: [], flags: [], notificationSeen: false });
check('older upload without a link matched by assessment + template', M.getAssignmentSubmission(d3, omarA.find(a => a.id === 'assignment-omar-fractions'))?.id === 'upload-2' && !M.getAssignmentSubmission(d3, omarA.find(a => a.id === 'assignment-omar-plants')));

console.log('\nFile checks');
const v = (name, type, size) => M.validateExamFile({ name, type, size });
check('PDF, JPG, JPEG, PNG accepted (any letter case)', [v('a.pdf','application/pdf',1000), v('b.JPG','image/jpeg',1000), v('c.jpeg','image/jpeg',5), v('d.png','image/png',5), v('e.PDF','',5)].every(x => x === undefined));
check('.txt rejected with a child-friendly reason', /because it is a \.txt file/.test(v('homework.txt','text/plain',10) ?? ''), v('homework.txt','text/plain',10));
check('.heic, .docx, .gif, no extension rejected', [v('p.heic','image/heic',5), v('w.docx','application/vnd',5), v('g.gif','image/gif',5), v('noext','',5)].every(x => !!x));
check('renamed file (png name, text content type) rejected', !!v('fake.png','text/plain',5), v('fake.png','text/plain',5));
check('empty file rejected', /empty/.test(v('a.pdf','application/pdf',0) ?? ''));
check('over 20 MB rejected, exactly 20 MB accepted', /too big \(20\.1 MB\)/.test(v('a.pdf','application/pdf',20.1*1024*1024) ?? '') && v('a.pdf','application/pdf',20*1024*1024) === undefined);
console.log(`\n${fails ? fails + ' FAILED' : 'ALL PASSED'}`);
