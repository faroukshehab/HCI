// Enhancement stage: Difficulty Balancer and Template Builder helpers (src/insights.ts).
const M = require(__dirname + '/../.out/assessmentData.js');
const I = require(__dirname + '/../.out/insights.js');
let fails = 0; const check = (n, ok, x = '') => { if (!ok) fails++; console.log(`${ok ? 'PASS' : 'FAIL'} ${n}${x ? '  — ' + x : ''}`); };
const data = M.createDemoData(); const before = JSON.stringify(data);
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);

console.log('Target mix');
check('Balanced, 6 questions → 2/2/2', eq(I.targetCounts(I.BALANCE_PRESETS.balanced, 6), { easy: 2, medium: 2, difficult: 2 }));
check('Gentle, 6 → 3/2/1; Challenging, 6 → 1/2/3', eq(I.targetCounts(I.BALANCE_PRESETS.gentle, 6), { easy: 3, medium: 2, difficult: 1 }) && eq(I.targetCounts(I.BALANCE_PRESETS.challenging, 6), { easy: 1, medium: 2, difficult: 3 }));
check('Targets always add up to the number of questions', [0,1,2,3,4,5,6].every(n => Object.values(I.BALANCE_PRESETS).every(r => Object.values(I.targetCounts(r, n)).reduce((a, b) => a + b, 0) === n)));
check('Every built-in assessment is 2 easy / 2 medium / 2 difficult', data.assessments.every(a => eq(I.difficultyCounts(a.questions.en.filter(q => !q.custom).map(q => q.id)), { easy: 2, medium: 2, difficult: 2 })));

console.log('\nTeacher overrides');
check('An override changes the level used for counting', I.difficultyOf('plant-parts', { 'plant-parts': 'difficult' }) === 'difficult' && I.difficultyCounts(['plant-parts'], { 'plant-parts': 'difficult' }).difficult === 1);
check('Without an override the built-in level is used', I.difficultyOf('plant-parts') === M.getQuestionDifficulty('plant-parts'));

console.log('\nSuggestions');
const plants = data.assessments.find(a => a.id === 'plants').questions.en;
const s1 = I.balanceSuggestions(plants, ['plant-parts', 'plant-needs', 'pollination', 'life-cycle'], I.targetCounts(I.BALANCE_PRESETS.balanced, 4));
check('2 easy + 2 medium, target 2/1/1 → one swap of a medium for a difficult question', s1.length === 1 && s1[0].kind === 'swap' && M.getQuestionDifficulty(s1[0].removeId) === 'medium' && M.getQuestionDifficulty(s1[0].addId) === 'difficult', JSON.stringify(s1));
// Exhaustive: every subset of every assessment, every preset. Applying suggestions must reach the target when it can be reached.
let rounds = 0, unreachable = 0, badSuggestion = 0, notReached = 0;
for (const a of data.assessments) {
  const qs = a.questions.en;
  for (let mask = 1; mask < 64; mask++) for (const preset of Object.keys(I.BALANCE_PRESETS)) {
    let sel = qs.filter((_, i) => mask & (1 << i)).map(q => q.id);
    const target = I.targetCounts(I.BALANCE_PRESETS[preset], sel.length);
    const reachable = ['easy', 'medium', 'difficult'].every(l => qs.filter(q => M.getQuestionDifficulty(q.id) === l).length >= target[l]);
    if (!reachable) { unreachable++; continue; }
    for (let r = 0; r < 6 && !I.isBalanced(I.difficultyCounts(sel), target); r++) {
      const sug = I.balanceSuggestions(qs, sel, target); rounds++;
      if (!sug.length) break;
      for (const s of sug) {
        if ((s.addId && sel.includes(s.addId)) || (s.removeId && !sel.includes(s.removeId))) badSuggestion++;
        sel = sel.filter(id => id !== s.removeId).concat(s.addId ? [s.addId] : []);
      }
    }
    if (!I.isBalanced(I.difficultyCounts(sel), target)) notReached++;
  }
}
check('Suggestions never add a chosen question or remove an unchosen one', badSuggestion === 0, badSuggestion + ' bad');
check('Following the suggestions always reaches a reachable target', notReached === 0, `${notReached} not reached; ${unreachable} targets unreachable with this bank (skipped)`);
check('A balanced selection gets no suggestions', I.balanceSuggestions(plants, plants.map(q => q.id), { easy: 2, medium: 2, difficult: 2 }).length === 0);

console.log('\nDuplicates and assignments');
const t = data.templates[0];
check('Same title (any letter case) is detected', I.templateDuplicates(data.templates, { title: t.title.toUpperCase() + '  ', assessmentId: 'plants', questionIds: ['plant-parts'] }).sameTitle?.id === t.id);
check('Same questions in another order are detected', I.templateDuplicates(data.templates, { title: 'New name', assessmentId: t.assessmentId, questionIds: [...t.questionIds].reverse() }).sameQuestions?.id === t.id);
check('Same question ids in a different assessment are not a duplicate', !I.templateDuplicates(data.templates, { title: 'x', assessmentId: 'weather', questionIds: t.questionIds }).sameQuestions);
const st = I.assignmentState(data, 'template-plants-short');
check('Omar already has "Plant life quick check"; Lina does not', st.find(x => x.student.id === 'omar').assigned && !st.find(x => x.student.id === 'lina').assigned);

console.log('\nClass averages (shared results only)');
const avgs = data.assessments.flatMap(a => a.questions.en.map(q => [q.id, I.classAverage(data, q.id)]));
check('Every question, old and new, has shared results in the demo data', avgs.every(([, v]) => v && v.answers > 0), avgs.filter(([, v]) => !v).map(([id]) => id).join(', '));
check('Averages are percentages from 0 to 100', avgs.every(([, v]) => !v || (v.percent >= 0 && v.percent <= 100)));
const unpublishedOnly = JSON.parse(JSON.stringify(data)); unpublishedOnly.submissions = unpublishedOnly.submissions.filter(s => s.status !== 'published');
check('Unshared work is never averaged', unpublishedOnly.assessments.every(a => a.questions.en.every(q => !I.classAverage(unpublishedOnly, q.id))));
check('Helpers do not change the data', JSON.stringify(data) === before);
console.log(`\n${fails ? fails + ' FAILED' : 'ALL PASSED'}`);
