// Enhancement stage: Ask for Help content never gives the answer away.
const M = require(__dirname + '/../.out/assessmentData.js');
const H = require(__dirname + '/../.out/helpContent.js');
let fails = 0; const check = (n, ok, x = '') => { if (!ok) fails++; console.log(`${ok ? 'PASS' : 'FAIL'} ${n}${x ? '  — ' + x : ''}`); };
const data = M.createDemoData();
const all = data.assessments.flatMap(a => a.questions.en.filter(q => !q.custom).map(q => [a, q]));
const missing = all.filter(([, q]) => !H.questionHelp[q.id]);
check('Every question (24) has a small hint, a bigger hint and an example in English and German', all.length === 24 && missing.length === 0 && all.every(([, q]) => ['hint1', 'hint2', 'example'].every(s => ['en', 'de'].every(l => (H.getHelpText(q.id, s, l) ?? '').trim().length > 10))), missing.map(([, q]) => q.id).join(','));
const scores = [], leaks = [], promptCopies = [];
const norm = s => M.gradeAnswer ? s.toLowerCase().replace(/[^a-z0-9äöüß]+/g, ' ').trim() : s;
for (const [a, q] of all) for (const lang of ['en', 'de']) {
  const qq = a.questions[lang].find(x => x.id === q.id);
  for (const step of ['hint1', 'hint2', 'example']) {
    const text = H.getHelpText(q.id, step, lang);
    const score = M.gradeAnswer(qq, text, lang).score;
    scores.push({ id: q.id, lang, step, score });
    if (norm(text).includes(norm(qq.modelAnswer)) || norm(text).includes(norm(qq.sampleAnswer))) leaks.push(q.id + ' ' + lang + ' ' + step);
    if (step === 'example' && norm(text).includes(norm(qq.prompt))) promptCopies.push(q.id + ' ' + lang);
  }
}
const over = scores.filter(s => s.score > 1);
check('Copying any hint or example as an answer earns at most 1 of 4 marks', over.length === 0, over.map(s => `${s.id} ${s.lang} ${s.step}: ${s.score}`).join('; '));
const dist = scores.reduce((d, s) => (d[s.score] = (d[s.score] || 0) + 1, d), {});
console.log('   marks a copied help text would get:', JSON.stringify(dist), 'of', scores.length, 'texts');
check('No help text contains the model answer or the sample answer', leaks.length === 0, leaks.join('; '));
check('Examples use a different question (they never repeat the prompt)', promptCopies.length === 0 && all.every(([, q]) => ['en', 'de'].every(l => /^(Example|Beispiel)/.test(H.getHelpText(q.id, 'example', l)))), promptCopies.join('; '));
check('Bigger hint is different from the small hint', all.every(([, q]) => ['en', 'de'].every(l => H.getHelpText(q.id, 'hint1', l) !== H.getHelpText(q.id, 'hint2', l))));
check('Unknown questions get no invented help', H.getHelpText('no-such-question', 'hint1', 'en') === undefined);
console.log('\n"Check your answer" lists (polish stage)');
const scMissing = all.filter(([, q]) => !['en', 'de'].every(l => (H.getSelfCheck(q.id, l) ?? []).length >= 2));
check('Every question has a check list of 2+ items in English and German, same length in both', scMissing.length === 0 && all.every(([, q]) => H.getSelfCheck(q.id, 'en').length === H.getSelfCheck(q.id, 'de').length), scMissing.map(([, q]) => q.id).join(','));
const scOver = [], scLeak = [];
for (const [a, q] of all) for (const lang of ['en', 'de']) { const qq = a.questions[lang].find(x => x.id === q.id); const text = H.getSelfCheck(q.id, lang).join(' '); const sc = M.gradeAnswer(qq, text, lang).score; if (sc > 1) scOver.push(q.id + ' ' + lang + ': ' + sc); if (norm(text).includes(norm(qq.modelAnswer)) || norm(text).includes(norm(qq.sampleAnswer))) scLeak.push(q.id + ' ' + lang); }
check('Copying a whole check list as an answer earns at most 1 of 4 marks', scOver.length === 0, scOver.join('; '));
check('No check list contains the model or sample answer', scLeak.length === 0, scLeak.join('; '));

console.log('\nLadder rules');
const I = require(__dirname + '/../.out/insights.js');
const req = (kind, level, extra = {}) => ({ id: Math.random() + '', studentId: 'omar', assignmentId: 'a1', assessmentId: 'fractions', questionId: 'compare-fractions', language: 'en', kind, level, message: '', createdAt: '2026-11-01T00:00:00Z', status: 'answered', ...extra });
let st = I.ladderState([]);
check('Fresh question: only the small hint and "ask my teacher" are open', st.unlocked.has('hint1') && !st.unlocked.has('hint2') && !st.unlocked.has('example') && st.unlocked.has('teacher') && st.next === 'hint1');
st = I.ladderState([req('hint', 1)]);
check('After the small hint, the bigger hint opens (not the example yet)', st.unlocked.has('hint2') && !st.unlocked.has('example') && st.next === 'hint2');
st = I.ladderState([req('hint', 1), req('hint', 2)]);
check('After both hints, the example opens', st.unlocked.has('example') && st.next === 'example');
st = I.ladderState([], { hints: false, examples: true, teacher: true });
check('Hints turned off by the teacher: the example is the first step', st.unlocked.has('example') && !st.unlocked.has('hint1') && st.next === 'example');
st = I.ladderState([], { hints: true, examples: true, teacher: false });
check('"Ask the teacher" turned off: it is never open', !st.unlocked.has('teacher'));
check('Older hint records without a level count as the small hint', I.stepOf({ kind: 'hint' }) === 'hint1' && I.stepOf({ kind: 'hint', level: 2 }) === 'hint2');
const d2 = M.createDemoData();
const omarFrac = I.helpForQuestion(d2, { studentId: 'omar', assessmentId: 'fractions', questionId: 'compare-fractions', assignmentId: 'assignment-omar-fractions' });
check('Demo: Omar climbed small hint → bigger hint → example → teacher, oldest first', omarFrac.map(I.stepOf).join(',') === 'hint1,hint2,example,teacher', omarFrac.map(I.stepOf).join(','));
check('Help asked for another assignment is not mixed in', I.helpForQuestion(d2, { studentId: 'omar', assessmentId: 'fractions', questionId: 'compare-fractions', assignmentId: 'other' }).length === 0);
check('"before" keeps only help asked before the work was sent', I.helpForQuestion(d2, { studentId: 'omar', assessmentId: 'fractions', questionId: 'compare-fractions', before: '2026-11-03T09:07:00.000Z' }).length === 2);
const hrows = I.helpByQuestion(d2);
check('Insights: comparing fractions is the most-asked question, with its "didn’t help" count', hrows[0].questionId === 'compare-fractions' && hrows[0].notHelpful === 4, JSON.stringify({ q: hrows[0].questionId, n: hrows[0].notHelpful }));
console.log(`\n${fails ? fails + ' FAILED' : 'ALL PASSED'}`);
