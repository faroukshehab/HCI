// Enhancement stage: Confidence vs. answer rules (src/insights.ts).
const M = require(__dirname + '/../.out/assessmentData.js');
const I = require(__dirname + '/../.out/insights.js');
let fails = 0; const check = (n, ok, x = '') => { if (!ok) fails++; console.log(`${ok ? 'PASS' : 'FAIL'} ${n}${x ? '  — ' + x : ''}`); };
const data = M.createDemoData();
const before = JSON.stringify(data);

console.log('Outcomes are kept separate');
check('4/4 is right', I.answerOutcome(4, 4) === 'right');
check('3/4 and 1/4 are partly right', I.answerOutcome(3, 4) === 'partly' && I.answerOutcome(1, 4) === 'partly');
check('0/4 is not yet right', I.answerOutcome(0, 4) === 'notyet');

console.log('\nGrid');
const all = I.confidenceRows(data);
const grid = I.confidenceGrid(all);
const sum = Object.values(grid).reduce((s, r) => s + r.right + r.partly + r.notyet, 0);
check('every answered question lands in exactly one cell', sum === all.length, sum + ' / ' + all.length);
check('processing scans are never counted', all.every(r => data.submissions.find(s => s.id === r.submissionId).status !== 'processing'));
const shared = I.confidenceRows(data, { sharedOnly: true });
check('sharedOnly keeps only published results', shared.length > 0 && shared.every(r => r.shared));

console.log('\nPattern rule: never from one answer or one assessment');
const row = (sub, topic, confidence, outcome) => ({ submissionId: sub, studentId: 's', assessmentId: 'a', questionId: 'q' + Math.random(), topicKey: topic, confidence, outcome, score: 0, maxScore: 4, shared: true });
check('one sure-but-not-right answer is not a pattern', I.confidencePatterns([row('a1', 't', 'high', 'notyet')]).length === 0);
check('two such answers in ONE assessment are not a pattern', I.confidencePatterns([row('a1', 't', 'high', 'notyet'), row('a1', 't', 'high', 'partly')]).length === 0);
const p = I.confidencePatterns([row('a1', 't', 'high', 'notyet'), row('a2', 't', 'high', 'partly'), row('a2', 't', 'high', 'right')]);
check('two answers in two assessments are a pattern', p.length === 1 && p[0].kind === 'sure-not-right' && p[0].answers === 2 && p[0].assessments === 2 && p[0].topicAnswers === 3);
check('different topics are never combined', I.confidencePatterns([row('a1', 't1', 'high', 'notyet'), row('a2', 't2', 'high', 'notyet')]).length === 0);
check('"right but not sure" needs the same evidence', I.confidencePatterns([row('a1', 't', 'low', 'right'), row('a2', 't', 'low', 'right')])[0]?.kind === 'unsure-right');
check('"a bit sure" never counts as either signal', I.confidencePatterns([row('a1', 't', 'medium', 'notyet'), row('a2', 't', 'medium', 'right')]).length === 0);

console.log('\nDemo data');
const pats = I.confidencePatterns(shared);
pats.forEach(x => console.log('   pattern:', x.studentId, x.topicKey, x.kind, x.answers + ' answers /', x.assessments + ' assessments'));
check('every reported pattern spans 2+ shared assessments', pats.every(x => x.assessments >= 2 && x.answers >= 2));
check('summary for a student result counts only that result', (() => { const s = data.submissions.find(x => x.id === 'demo-omar-weather'); const rows = I.confidenceRows(data, { submissionIds: [s.id] }); const sm = I.studentConfidenceSummary(rows); return rows.length === s.answers.length && sm.sureAndRight + sm.unsureButRight + sm.toLookAgain === rows.length; })());

console.log('\nRead-only');
check('no helper changes the data (marks, gaps, flags untouched)', JSON.stringify(data) === before);
console.log(`\n${fails ? fails + ' FAILED' : 'ALL PASSED'}`);
