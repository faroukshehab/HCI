// Teacher-written questions: grading, validation, saving, loading, reuse, difficulty, backup/restore,
// and proof that every built-in question grades exactly as before.
let store = {};
global.window = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; }, key: i => Object.keys(store)[i] ?? null, get length() { return Object.keys(store).length; } } };
const KEY = /STORAGE_KEY = "([^"]+)"/.exec(require('fs').readFileSync(__dirname + '/../../src/assessmentData.ts', 'utf8'))[1];
const fresh = (p) => { delete require.cache[require.resolve(p)]; return require(p); };
let M = fresh(__dirname + '/../.out/assessmentData.js');
const I = require(__dirname + '/../.out/insights.js'); const D = require(__dirname + '/../.out/demoAnswers.js');
let fails = 0; const check = (n, ok, x = '') => { if (!ok) fails++; console.log(`${ok ? 'PASS' : 'FAIL'} ${n}${x ? '  — ' + x : ''}`); };
const clone = o => JSON.parse(JSON.stringify(o));

console.log('Built-in questions grade exactly as before the change');
const base = require(__dirname + '/baseline-marks.json'); const demo = M.createDemoData(); let diff = 0;
for (const b of base) { const q = demo.assessments.flatMap(a => a.questions[b.lang]).find(x => x.id === b.id); const r = M.gradeAnswer(q, D.demoAnswerFor(b.id, b.lang, b.lvl, b.v), b.lang); if (r.score !== b.score || r.rationale !== b.rationale || r.feedback !== b.feedback) diff++; }
check('All 288 built-in sample answers: identical mark, explanation and feedback', base.length === 288 && diff === 0, diff + ' differences');
const pp = demo.assessments[0].questions.en[0];
check('A rubric attached to a built-in question is ignored (the built-in table always wins)', M.gradeAnswer({ ...pp, rubric: { criteria: [{ id: 'x', label: 'x', marks: 4, ideas: ['banana'] }] } }, 'banana', 'en').score === M.gradeAnswer(pp, 'banana', 'en').score);

const draft = (over = {}) => ({ assessmentId: 'weather', language: 'en', topicKey: 'weather-observation', topicLabel: 'Weather observations', difficulty: 'difficult', maxScore: 4,
  prompt: 'Name a tool that measures wind speed and say how it shows the speed.', modelAnswer: 'An anemometer. Its cups spin faster when the wind is faster.', sampleAnswer: 'An anemometer.',
  rubric: { criteria: [{ id: 'c1', label: 'Names an anemometer', marks: 2, ideas: ['anemometer / wind meter'] }, { id: 'c2', label: 'Explains that it spins faster in stronger wind', marks: 2, ideas: ['spin / turn / rotate', 'fast / quick'], need: 2, partial: true }],
    wrongIdeas: [{ label: 'Names a thermometer', ideas: ['thermometer'], cap: 1 }] }, ...over });
const q = M.buildCustomQuestion(draft(), 'custom-test-1');
const g = (text, question = q, lang = 'en') => M.gradeAnswer(question, text, lang).score;
console.log('\nMarking with a teacher rubric (through the unchanged engine)');
check('Full marks for the expected answer', g(q.modelAnswer) === 4);
check('Partial marks: tool only → 2; tool + "spins" → 3 (part of a two-idea criterion)', g('An anemometer.') === 2 && g('An anemometer, it spins.') === 3, g('An anemometer, it spins.') + '');
check('Zero marks for an empty or unrelated answer', g('') === 0 && g('The wind is cold today.') === 0);
check('Negation is not credited: "It is not an anemometer"', g('It is not an anemometer.') === 0);
check('Wrong-idea cap: "A thermometer, it spins fast" is capped at 1', g('A thermometer, it spins fast.') === 1);
check('Word endings count ("rotates", "spinning")', g('An anemometer rotates and keeps spinning quickly.') === 4);
const qde = M.buildCustomQuestion(draft({ language: 'de', topicLabel: 'Wetterbeobachtung', prompt: 'Welches Gerät misst die Windgeschwindigkeit?', modelAnswer: 'Ein Windmesser. Er dreht sich schneller, wenn der Wind stärker ist.', sampleAnswer: '', rubric: { criteria: [{ id: 'c1', label: 'Windmesser genannt', marks: 2, ideas: ['Windmesser / Anemometer'] }, { id: 'c2', label: 'Dreht sich schneller', marks: 2, ideas: ['dreht / drehen', 'schneller / stärker'], need: 2 }] } }), 'custom-test-de');
check('German question: umlauts folded, same engine', g(qde.modelAnswer, qde, 'de') === 4 && g('Ein Windmesser. Er dreht sich nicht.', qde, 'de') === 2);
check('German end-of-clause "nicht" cancels the whole clause, exactly like built-in questions', g('Ein Windmesser dreht sich nicht.', qde, 'de') === 0);
const qfrac = M.buildCustomQuestion(draft({ assessmentId: 'fractions', topicKey: 'fraction-meaning', topicLabel: 'Understanding fractions', maxScore: 2, prompt: 'Write three quarters as a fraction.', modelAnswer: '3/4', rubric: { criteria: [{ id: 'c1', label: '3/4', marks: 2, ideas: ['3/4 / three quarters'] }] } }), 'custom-frac');
check('Teacher wording is plain text, not a pattern: "3/4" is one fraction; "3/40" and "(3/4" behave', g('3/4', qfrac) === 2 && g('3/40', qfrac) === 0 && g('(3/4)', qfrac) === 2 && g('three quarters', qfrac) === 2);
const odd = M.buildCustomQuestion(draft({ rubric: { criteria: [{ id: 'c1', label: 'x', marks: 4, ideas: ['a+b (c)', '.*'] , need: 1 }] } , modelAnswer: 'a+b (c)' }), 'custom-odd');
check('Special characters never break or widen matching', g('a+b (c)', odd) === 4 && g('anything at all', odd) === 0);

console.log('\nValidation: nothing invalid can be used');
const v = (d) => M.validateCustomQuestion(M.buildCustomQuestion(d, 'custom-v'), d.language);
check('The complete question is valid', v(draft()).valid, v(draft()).errors.join(' | '));
check('No criteria → invalid', !v(draft({ rubric: { criteria: [] } })).valid);
check('Criteria marks must add up to the maximum', /add up to 2 marks/.test(v(draft({ rubric: { criteria: [draft().rubric.criteria[0]] } })).errors.join()));
check('A criterion without accepted wording → invalid', !v(draft({ rubric: { criteria: [{ ...draft().rubric.criteria[0], ideas: ['  '] }, draft().rubric.criteria[1]] } })).valid);
check('"Ideas needed" larger than the ideas listed → invalid', !v(draft({ rubric: { criteria: [draft().rubric.criteria[0], { ...draft().rubric.criteria[1], need: 3 }] } })).valid);
check('Expected answer that does not earn full marks → invalid, with a clear reason', /only earns 2 of 4/.test(v(draft({ modelAnswer: 'An anemometer.' })).errors.join()));
check('Wrong-idea cap must be below the maximum', !v(draft({ rubric: { ...draft().rubric, wrongIdeas: [{ label: 'x', ideas: ['thermometer'], cap: 4 }] } })).valid);
check('Missing text, topic or marks out of range → invalid', !v(draft({ prompt: '' })).valid && !v(draft({ topicKey: '', topicLabel: '' })).valid && !v(draft({ maxScore: 9 })).valid && !v(draft({ maxScore: 0 })).valid);

console.log('\nSaving, loading, reuse');
const rec = (id, status, question) => ({ id, assessmentId: question === qde ? 'weather' : 'weather', language: question === qde ? 'de' : 'en', status, createdAt: '2026-11-13T10:00:00.000Z', question: { ...question, id } });
let data = clone(M.createDemoData());
data.customQuestions = [rec('custom-ready', 'ready', q), rec('custom-draft', 'draft', q), rec('custom-ready-de', 'ready', qde), { ...rec('custom-broken', 'ready', q), question: { ...q, id: 'custom-broken', rubric: { criteria: [] } } }];
let merged = M.withCustomQuestions(data);
const weather = merged.assessments.find(a => a.id === 'weather');
check('A ready, valid question joins its assessment in its language only', weather.questions.en.some(x => x.id === 'custom-ready') && !weather.questions.de.some(x => x.id === 'custom-ready') && weather.questions.de.some(x => x.id === 'custom-ready-de'));
check('Drafts and invalid questions never join (so they cannot be graded or assigned)', !weather.questions.en.some(x => x.id === 'custom-draft' || x.id === 'custom-broken'));
check('Built-in questions are untouched and nothing is duplicated when merged twice', JSON.stringify(M.withCustomQuestions(merged).assessments) === JSON.stringify(merged.assessments) && weather.questions.en.filter(x => !x.custom).length === 6);
store = { [KEY]: JSON.stringify(merged) }; M = fresh(__dirname + '/../.out/assessmentData.js');
let loaded = M.readAssessmentData();
check('Saved and loaded: the list is kept and the ready question is back in its assessment', loaded.customQuestions.length === 4 && loaded.assessments.find(a => a.id === 'weather').questions.en.some(x => x.id === 'custom-ready'));
check('Loaded copy grades the same', M.gradeAnswer(loaded.assessments.find(a => a.id === 'weather').questions.en.find(x => x.id === 'custom-ready'), 'An anemometer, it spins.', 'en').score === 3);
const bank = I.questionBank(loaded.assessments.find(a => a.id === 'weather'));
check('Question bank lists English questions plus German-only teacher questions once', bank.length === 8 && bank.filter(x => x.id === 'custom-ready-de').length === 1);
check('Template languages: a template with the English-only question can only be English', JSON.stringify(I.languagesFor(loaded.assessments.find(a => a.id === 'weather'), ['water-cycle', 'custom-ready'])) === '["en"]' && I.languagesFor(loaded.assessments.find(a => a.id === 'weather'), ['custom-ready', 'custom-ready-de']).length === 0);
console.log('\nDifficulty Balancer');
check('The chosen difficulty is used', I.difficultyOf('custom-ready', {}, bank) === 'difficult' && I.difficultyCounts(['water-cycle', 'custom-ready'], {}, bank).difficult === 1);
check('A template override still wins', I.difficultyOf('custom-ready', { 'custom-ready': 'easy' }, bank) === 'easy');
const sug = I.balanceSuggestions(bank.filter(x => x.id !== 'custom-ready-de'), ['measure-weather', 'rain-gauge', 'water-cycle', 'puddle-sun'], { easy: 2, medium: 2, difficult: 1 });
check('Suggestions can offer the teacher question for a missing difficult slot', sug.some(s => s.addId === 'custom-ready' || s.addId === 'weather-patterns' || s.addId === 'thunder-lightning') && sug.length === 1, JSON.stringify(sug));
console.log('\nThrough the grading workflow');
loaded.templates.unshift({ id: 'template-custom', title: 'Wind check', assessmentId: 'weather', questionIds: ['water-cycle', 'custom-ready'], createdAt: '2026-11-13T10:00:00.000Z' });
loaded.assignments.unshift({ id: 'assignment-custom', studentId: 'lina', assessmentId: 'weather', templateId: 'template-custom' });
let sub = { id: 'upload-custom', studentId: 'lina', assessmentId: 'weather', assignmentId: 'assignment-custom', templateId: 'template-custom', questionIds: ['water-cycle', 'custom-ready'], language: 'en', fileName: 'x.pdf', uploadedAt: '2026-11-13T11:00:00.000Z', status: 'processing', answers: [], learningGaps: [], learningGapDecisions: {}, flags: [], notificationSeen: false, seenBy: { student: false, parent: false } };
sub = M.analyzeSubmission(loaded, sub);
const ca = sub.answers.find(a => a.questionId === 'custom-ready');
check('The upload grades the teacher question with its own rubric (simulated scan = sample answer)', !!ca && ca.sourceText === 'An anemometer.' && ca.aiScore === M.gradeAnswer(q, ca.extractedText, 'en').score && /Suggested \d of 4/.test(ca.aiRationale), ca && ca.aiRationale.slice(0, 60));
check('Publishing is still blocked until every answer is verified', M.getPublishBlockers(loaded, sub).some(b => b.kind === 'verify' && b.questionId === 'custom-ready'));
sub = { ...sub, answers: sub.answers.map(a => M.approveAnswer(a)), learningGapDecisions: Object.fromEntries(sub.learningGaps.map(t => [t, 'confirmed'])), flags: sub.flags.map(f => ({ ...f, decision: 'dismissed' })) };
const pub = M.publishSubmission(loaded, sub, '2026-11-13T12:00:00.000Z');
check('After the teacher approves everything it publishes as usual', !!pub && pub.status === 'published');
console.log('\nBackup and restore');
const withCustom = JSON.stringify(loaded), plain = JSON.stringify(M.createDemoData());
store = { [KEY]: withCustom, [KEY + '-backup-v4']: JSON.stringify({ fromVersion: 4, savedAt: '2026-11-01T00:00:00.000Z', data: plain }) };
M = fresh(__dirname + '/../.out/assessmentData.js');
check('Restoring an older backup keeps the data with teacher questions as a before-restore copy', M.restoreBackup(KEY + '-backup-v4') && Object.keys(store).some(k => k.startsWith(KEY + '-before-restore-') && JSON.parse(store[k]).data === withCustom));
const back = Object.keys(store).find(k => k.startsWith(KEY + '-before-restore-'));
check('Restoring that copy brings the teacher questions back', M.restoreBackup(back) && (M = fresh(__dirname + '/../.out/assessmentData.js'), M.readAssessmentData().customQuestions.length === 4));
console.log(`\n${fails ? fails + ' FAILED' : 'ALL PASSED'}`);
