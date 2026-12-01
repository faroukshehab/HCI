// Teacher override preservation. Mirrors exactly what the review screen calls.
const M = require(__dirname + '/../.out/assessmentData.js');
const data = M.createDemoData();
const Q = (id, lang) => { for (const a of data.assessments) { const f = a.questions[lang].find(x => x.id === id); if (f) return f; } };
let fails = 0; const check = (name, ok, extra = '') => { if (!ok) fails++; console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? '  — ' + extra : ''}`); };
const fresh = (q, lang, text) => { const g = M.gradeAnswer(q, text, lang); return { questionId: q.id, sourceText: text, extractedText: text, ocrConfidence: 80, verified: false, aiScore: g.score, teacherScore: g.score, aiFeedback: g.feedback, teacherFeedback: g.feedback, confidence: 'medium', markSource: 'ai', feedbackSource: 'ai' }; };
// App actions
const editText = (q, lang, a, text) => text !== a.extractedText ? M.applyExtractedText(q, lang, a, text, false) : a;                // leave box / switch question
const verifyText = (q, lang, a, text) => text !== a.extractedText ? M.applyExtractedText(q, lang, a, text, true) : M.approveAnswer(a); // Save & verify
const rerun = (q, lang, a, text) => M.applyExtractedText(q, lang, a, text, text === a.extractedText ? a.verified : false);        // Re-run AI
const setMark = (a, n) => ({ ...a, teacherScore: n, markSource: 'teacher', suggestionChanged: false });                          // mark buttons
const saveFb = (a, fb) => ({ ...a, teacherFeedback: fb, feedbackSource: 'teacher' });
const s = a => `AI ${a.aiScore}, teacher ${a.teacherScore} (${a.markSource}), verified ${a.verified}, notice ${!!a.suggestionChanged}`;
const q = Q('measure-weather', 'en'), qd = Q('measure-weather', 'de');

console.log('1. Untouched, unverified answer follows the AI');
let a = fresh(q, 'en', 'With a therrnometer.');
a = editText(q, 'en', a, 'With a thermometer.'); check('teacher mark follows new AI suggestion', a.aiScore === 2 && a.teacherScore === 2 && a.markSource === 'ai', s(a));
check('no review notice for an unapproved mark', !a.suggestionChanged);

console.log('\n2. Teacher verifies while ACCEPTING the AI mark (the case that failed before)');
a = verifyText(q, 'en', a, 'With a thermometer.'); check('verifying makes the mark teacher-approved', a.markSource === 'teacher' && a.feedbackSource === 'teacher' && a.teacherScore === 2, s(a));
a = rerun(q, 'en', a, 'With a thermometer.'); check('re-run with unchanged text keeps mark and verification', a.teacherScore === 2 && a.verified, s(a));
a = editText(q, 'en', a, 'nothing'); check('text wiped: AI drops to 0 but approved mark stays 2', a.aiScore === 0 && a.teacherScore === 2, s(a));
check('  review notice shown, answer needs re-verifying', a.suggestionChanged === true && a.verified === false);
a = editText(q, 'en', a, 'I read the thermometer and write it down.'); check('text changed again: AI 4, approved mark still 2', a.aiScore === 4 && a.teacherScore === 2 && a.suggestionChanged, s(a));
a = editText(q, 'en', a, 'With a thermometer.'); check('AI back to 2 = teacher mark: notice clears by itself', a.aiScore === 2 && a.teacherScore === 2 && !a.suggestionChanged, s(a));

console.log('\n3. Teacher clicks a mark EQUAL to the AI mark (explicit override that matches)');
a = fresh(qd, 'de', 'Mit einem Thermometer.'); a = setMark(a, 2);
for (const t of ['Ich weiß es nicht.', 'Ich lese das Thermometer ab und schreibe die Zahl auf.', 'Mit einem Thermometer messe ich.']) a = rerun(qd, 'de', a, t);
check('mark 2 kept through three regrades (AI 0 -> 4 -> 3)', a.teacherScore === 2 && a.aiScore === 3 && a.markSource === 'teacher', s(a));

console.log('\n4. Teacher sets a DIFFERENT mark and a comment');
a = fresh(q, 'en', 'With a thermometer.'); a = setMark(a, 3); a = saveFb(a, 'Good start, Omar. Tell me how you record it.');
a = verifyText(q, 'en', a, 'With a thermometer.');
for (const t of ['nothing at all', 'I read the thermometer and write the number down.', 'With a thermometer.', 'With a thermometer, I read it.']) a = verifyText(q, 'en', a, t);
check('mark 3 kept after four verify-and-regrade cycles', a.teacherScore === 3 && a.verified, s(a));
check('teacher comment kept word for word', a.teacherFeedback === 'Good start, Omar. Tell me how you record it.');
check('AI explanation matches the latest text', a.aiScore === 3 && /Reading or measuring described \(1\/1\)/.test(a.aiRationale), a.aiRationale);

console.log('\n5. Only an explicit teacher action changes an approved mark');
a = editText(q, 'en', a, 'I read the thermometer and write the number down.');
check('notice offers the new AI mark', a.suggestionChanged && a.aiScore === 4 && a.teacherScore === 3, s(a));
let b2 = setMark(a, a.aiScore); check('"Use AI suggestion" -> 4, notice cleared, still teacher-approved', b2.teacherScore === 4 && !b2.suggestionChanged && b2.markSource === 'teacher', s(b2));
let b3 = setMark(a, a.teacherScore); check('"Keep my mark" -> 3, notice cleared', b3.teacherScore === 3 && !b3.suggestionChanged, s(b3));

console.log('\n6. Gaps follow the teacher mark, never the AI mark alone');
const sub0 = data.submissions.find(x => x.id === 'demo-lina-fractions');
const qs = M.getSubmissionQuestions(data, sub0);
let sub = JSON.parse(JSON.stringify(sub0));
const i = sub.answers.findIndex(x => x.questionId === 'compare-fractions');
sub.answers[i] = setMark(sub.answers[i], 4); sub = M.reconcileLearningSignals(data, sub, 'fraction-comparison');
check('teacher marks the answer 4/4: gap and pending flag withdrawn', !sub.learningGaps.includes('fraction-comparison') && !sub.flags.some(f => f.decision === 'pending'));
sub.answers[i] = M.applyExtractedText(qs[1], 'en', sub.answers[i], 'One quarter is larger than one half.', false); sub = M.reconcileLearningSignals(data, sub);
check('text regraded to AI 0: teacher mark still 4, so no gap is invented', sub.answers[i].teacherScore === 4 && sub.answers[i].aiScore === 0 && !sub.learningGaps.includes('fraction-comparison'), s(sub.answers[i]));
check('  and the teacher is asked to look again', sub.answers[i].suggestionChanged === true);
sub.answers[i] = setMark(sub.answers[i], 0); sub = M.reconcileLearningSignals(data, sub, 'fraction-comparison');
check('teacher accepts 0: gap returns as a pending decision', sub.learningGaps.includes('fraction-comparison') && sub.learningGapDecisions['fraction-comparison'] === 'pending');

console.log('\n7. Explanations, marks and gaps agree for every demo record');
let incons = 0;
for (const sb of data.submissions) for (const ans of sb.answers) {
  const qq = M.getSubmissionQuestions(data, sb).find(x => x.id === ans.questionId);
  const g = M.gradeAnswer(qq, ans.extractedText, sb.language);
  if (g.score !== ans.aiScore || g.rationale !== ans.aiRationale || !ans.aiRationale.startsWith(`Suggested ${ans.aiScore} of`)) incons++;
  if ((ans.teacherScore / qq.maxScore < 0.75) !== sb.learningGaps.includes(qq.topicKey) && !M.getSubmissionQuestions(data, sb).some(o => o.topicKey === qq.topicKey && o.id !== qq.id)) incons++;
}
check('stored AI mark, explanation and gaps consistent', incons === 0, `${incons} inconsistencies`);
console.log(`\n${fails ? fails + ' FAILED' : 'ALL PASSED'}`);
