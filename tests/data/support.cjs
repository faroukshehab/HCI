// Flagged students and learning insights (src/support.ts): evidence rules, priority, status, before/after, consistency.
const store = {};
global.window = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; }, key: i => Object.keys(store)[i] ?? null, get length() { return Object.keys(store).length; } } };
const OUT = __dirname + '/../.out/';
const M = require(OUT + 'assessmentData.js');
const S = require(OUT + 'support.js');
const G = require(OUT + 'grading.js');
let fails = 0; const check = (n, ok, x = '') => { if (!ok) fails++; console.log(`${ok ? 'PASS' : 'FAIL'} ${n}${x ? '  — ' + x : ''}`); };
const clone = (x) => JSON.parse(JSON.stringify(x));
const base = M.createDemoData(); const before = JSON.stringify(base);

// A shared (or waiting) result with chosen teacher marks per question.
function result(data, { id, studentId, assessmentId, language = 'en', at, marks, status = 'published', gaps = [], texts = {} }) {
  const qs = data.assessments.find(a => a.id === assessmentId).questions[language].filter(q => !q.custom);
  const answers = qs.map(q => ({ questionId: q.id, sourceText: texts[q.id] ?? 'x', extractedText: texts[q.id] ?? 'x', ocrConfidence: 0.95, verified: true, aiScore: marks[q.id] ?? q.maxScore, teacherScore: marks[q.id] ?? q.maxScore, aiFeedback: '', teacherFeedback: '', confidence: 'medium', markSource: 'teacher', feedbackSource: 'teacher' }));
  return { id, studentId, assessmentId, language, fileName: 'x.pdf', uploadedAt: at, publishedAt: status === 'published' ? at : undefined, status, answers, learningGaps: gaps, learningGapDecisions: Object.fromEntries(gaps.map(g => [g, status === 'published' ? 'confirmed' : 'pending'])), flags: [], notificationSeen: true, questionIds: qs.map(q => q.id) };
}
const student = (data, id) => { data.students.push({ id, name: 'Test ' + id, initials: 'T', grade: 'Grade 4B', age: 9, color: 'blue' }); return data; };

console.log('Demo data');
const demoCases = base.supportCases;
check('Two simulated support records ship with the demo, each marked demo and labelled "Simulated demo"', demoCases.length === 2 && demoCases.every(c => c.demo && c.actions.every(a => a.demo && /^Simulated demo/.test(a.note)) && c.notes.every(n => n.demo && /^Simulated demo/.test(n.text))));
check('Every demo support record belongs to an existing student', demoCases.every(c => base.students.some(s => s.id === c.studentId)));

console.log('\nOne low result is never a flag');
for (const id of ['yassin', 'hana', 'youssef', 'hamza']) { const s = S.studentSupport(base, id); check(`${id}: one low shared result → not flagged, shown as an isolated note`, !s.priority && !s.status && s.isolatedLow && s.isolatedLow.percent < S.LOW_RESULT, JSON.stringify({ p: s.priority, iso: s.isolatedLow })); }
{ const d = student(clone(base), 'one'); d.submissions.push(result(d, { id: 'one-1', studentId: 'one', assessmentId: 'fractions', at: '2026-10-01T09:00:00.000Z', marks: { 'fraction-meaning': 0, 'compare-fractions': 0, 'fraction-model': 0, 'equivalent-fractions': 0, 'fraction-of-set': 0, 'add-fractions': 0 } }));
  const s = S.studentSupport(d, 'one'); check('A single 0% result alone gives no flag and no signal', !s.priority && s.signals.length === 0 && s.isolatedLow?.percent === 0, JSON.stringify(s.signals.map(x => x.kind))); }

console.log('\nWaiting reviews are never confirmed evidence');
{ const y = S.studentSupport(base, 'youssef'); check('Youssef: the 13% result waiting for review is not counted (1 shared result only)', y.results.length === 1 && y.waiting.length === 1 && !y.priority, JSON.stringify({ r: y.results.length, w: y.waiting.length })); check('…but a preview says it would be High priority if shared as marked', y.waitingPreview === 'high', y.waitingPreview);
  const d = clone(base); d.submissions.filter(s => s.studentId === 'youssef' && s.status !== 'published').forEach(s => s.answers.forEach(a => { a.teacherScore = 0; a.aiScore = 0; }));
  check('Changing marks in a waiting review does not change the confirmed priority', S.studentSupport(d, 'youssef').priority === y.priority && S.studentSupport(d, 'youssef').average === y.average);
  const shared = clone(base); const w = shared.submissions.find(s => s.studentId === 'youssef' && s.status !== 'published'); w.status = 'published'; w.publishedAt = '2026-11-14T09:00:00.000Z'; w.learningGapDecisions = Object.fromEntries(w.learningGaps.map(g => [g, 'confirmed']));
  const after = S.studentSupport(shared, 'youssef');
  check('Once the teacher shares it, Youssef becomes High priority with status New', after.priority === 'high' && after.status === 'new', JSON.stringify({ p: after.priority, st: after.status, sig: after.signals.map(x => x.kind) }));
  const reopened = clone(shared); const r = reopened.submissions.find(s => s.id === w.id); r.status = 'needs_review';
  check('A reopened (unshared again) result stops counting', S.studentSupport(reopened, 'youssef').priority === undefined); }

console.log('\nTopic severity is independent of the overall average');
{ const d = student(clone(base), 'topic'); const full = (low) => ({ 'fraction-meaning': 4, 'compare-fractions': low, 'fraction-model': 4, 'equivalent-fractions': 4, 'fraction-of-set': 4, 'add-fractions': 4 });
  d.submissions.push(result(d, { id: 't1', studentId: 'topic', assessmentId: 'fractions', at: '2026-10-01T09:00:00.000Z', marks: full(1), gaps: ['fraction-comparison'] }));
  d.submissions.push(result(d, { id: 't2', studentId: 'topic', assessmentId: 'fractions', at: '2026-10-20T09:00:00.000Z', marks: full(0), gaps: ['fraction-comparison'] }));
  const s = S.studentSupport(d, 'topic'); const sig = s.signals.find(x => x.kind === 'topic');
  check('Average 90% but comparing fractions 13% in 2 assessments → serious topic weakness, flagged', s.average >= 85 && sig && sig.weight === 3 && sig.topicKey === 'fraction-comparison' && s.priority === 'attention', JSON.stringify({ avg: s.average, sig, p: s.priority }));
  check('The topic signal lists the answers behind it', sig.evidence.length === 2 && sig.evidence.every(e => e.questionId === 'compare-fractions'));
  check('It recommends targeted practice in that topic, with the evidence', s.recommendations.some(r => r.kind === 'practice' && r.topicKey === 'fraction-comparison' && /13%/.test(r.because)));
  d.submissions.push(result(d, { id: 't3', studentId: 'topic', assessmentId: 'fractions', at: '2026-11-05T09:00:00.000Z', marks: full(4) }));
  check('After a secure result in that topic, the topic signal clears', !S.studentSupport(d, 'topic').signals.some(x => x.kind === 'topic')); }

console.log('\nRepeated wrong idea (English and German)');
{ const q = base.assessments.find(a => a.id === 'fractions').questions;
  check('German wording of the wrong idea is found', G.findWrongIdeas(q.de.find(x => x.id === 'compare-fractions'), 'Ein Viertel ist größer, weil 4 mehr ist.').length === 1);
  check('A negated statement is not a wrong idea', G.findWrongIdeas(q.en.find(x => x.id === 'compare-fractions'), 'A half is bigger. A quarter is not bigger.').length === 0);
  const d = student(clone(base), 'de'); const marks = (v) => ({ 'fraction-meaning': 4, 'compare-fractions': v, 'fraction-model': 4, 'equivalent-fractions': 4, 'fraction-of-set': 4, 'add-fractions': 4 });
  d.submissions.push(result(d, { id: 'de1', studentId: 'de', assessmentId: 'fractions', language: 'de', at: '2026-10-01T09:00:00.000Z', marks: marks(0), texts: { 'compare-fractions': 'Ein Viertel ist größer.' } }));
  d.submissions.push(result(d, { id: 'de2', studentId: 'de', assessmentId: 'fractions', language: 'de', at: '2026-10-20T09:00:00.000Z', marks: marks(1), texts: { 'compare-fractions': '1/4 ist größer als 1/2.' } }));
  const s = S.studentSupport(d, 'de');
  check('German results: the same wrong idea in 2 assessments is a signal with a re-teach and a visual recommendation', s.signals.some(x => x.kind === 'wrong-idea') && s.recommendations.some(r => r.kind === 'reteach') && s.recommendations.some(r => r.kind === 'visual'), JSON.stringify(s.signals.map(x => x.kind)));
  check('German results get the same topic signal as English ones would', s.signals.some(x => x.kind === 'topic' && x.topicKey === 'fraction-comparison'));
  const full = clone(d); full.submissions.find(x => x.id === 'de2').answers.find(a => a.questionId === 'compare-fractions').teacherScore = 4;
  check('A wrong idea only counts when the teacher mark agrees the answer is not fully right', !S.studentSupport(full, 'de').signals.some(x => x.kind === 'wrong-idea')); }

console.log('\nStatus follows the teacher and the evidence');
{ const t = S.studentSupport(base, 'tarek');
  check('Tarek (demo): High priority, "Support given" (simulated record), no claim of improvement yet', t.priority === 'high' && t.status === 'support' && t.outcomes[0].outcome === 'no-evidence' && /Not enough evidence yet/.test(t.outcomes[0].summary) && t.outcomes[0].waitingAfter === 1, JSON.stringify({ p: t.priority, st: t.status, o: t.outcomes[0].summary }));
  const o = S.studentSupport(base, 'omar');
  check('Omar (demo): good average (84%) but weak topics (comparing fractions in 2 assessments, plant vocabulary again after support) → High priority; level 75% → 75% is not improvement', o.average >= 80 && o.priority === 'high' && o.signals.some(x => x.kind === 'topic' && x.topicKey === 'fraction-comparison') && o.outcomes[0].outcome === 'not-yet' && o.outcomes[0].gapStillOpen === true, JSON.stringify({ avg: o.average, p: o.priority, o: o.outcomes[0].summary }));
  // Share Tarek's waiting fractions result (50%): the support is then followed by a real rise.
  const d = clone(base); const w = d.submissions.find(s => s.studentId === 'tarek' && s.status !== 'published'); w.status = 'published'; w.publishedAt = '2026-11-14T10:00:00.000Z'; w.learningGapDecisions = Object.fromEntries(w.learningGaps.map(g => [g, 'confirmed']));
  const t2 = S.studentSupport(d, 'tarek'); const oc = t2.outcomes[0];
  check('After the next fractions result is shared, before/after is compared from shared results', oc.before !== undefined && oc.after !== undefined && oc.outcome === (oc.after >= oc.before + S.IMPROVED_BY || (oc.before < S.SECURE && oc.after >= S.SECURE) ? 'improved' : 'not-yet'), JSON.stringify(oc));
  check('Status is Improving only if that comparison shows improvement', (t2.status === 'improving') === (oc.outcome === 'improved'), t2.status + ' / ' + oc.outcome); }
{ const d = clone(base); const now = '2026-11-14T12:00:00.000Z';
  const setCase = (patch) => { const list = d.supportCases ?? []; const c = list.find(x => x.studentId === 'tarek'); Object.assign(c, patch); };
  setCase({ decision: 'dismissed', decidedAt: now, reason: 'Was ill that week', demo: false });
  check('Dismissed with a reason → status Dismissed', S.studentSupport(d, 'tarek').status === 'dismissed');
  d.submissions.push(result(d, { id: 'tarek-new', studentId: 'tarek', assessmentId: 'measurement', at: '2026-11-15T09:00:00.000Z', marks: { 'length-measure': 1, 'data-graph': 1, 'time-conversion': 0, perimeter: 1, 'grams-kilograms': 1, 'film-length': 0 } }));
  const back = S.studentSupport(d, 'tarek');
  check('New low evidence shared after a dismissal brings the flag back as New, saying why', back.status === 'new' && back.newEvidenceSinceDecision, back.status);
  setCase({ decision: 'resolved', decidedAt: '2026-11-16T09:00:00.000Z', reason: 'Secure now' });
  check('Resolved by the teacher → Resolved, until newer evidence arrives', S.studentSupport(d, 'tarek').status === 'resolved'); }
{ const d = student(clone(base), 'clear'); d.submissions.push(result(d, { id: 'c1', studentId: 'clear', assessmentId: 'fractions', at: '2026-09-01T09:00:00.000Z', marks: { 'fraction-meaning': 1, 'compare-fractions': 0, 'fraction-model': 1, 'equivalent-fractions': 0, 'fraction-of-set': 1, 'add-fractions': 0 } }));
  d.submissions.push(result(d, { id: 'c2', studentId: 'clear', assessmentId: 'weather', at: '2026-09-20T09:00:00.000Z', marks: { 'water-cycle': 1, 'measure-weather': 1, 'weather-patterns': 0, 'rain-gauge': 1, 'puddle-sun': 1, 'thunder-lightning': 0 } }));
  d.supportCases.push({ studentId: 'clear', decision: 'confirmed', decidedAt: '2026-09-21T09:00:00.000Z', history: [], notes: [], actions: [{ id: 'a', at: '2026-09-22T09:00:00.000Z', kind: 'one-to-one', note: 'x' }] });
  check('Low twice → flagged High priority, then support recorded → "Support given"', S.studentSupport(d, 'clear').priority === 'high' && S.studentSupport(d, 'clear').status === 'support');
  for (const [i, a] of [['c3', 'plants'], ['c4', 'measurement'], ['c5', 'fractions'], ['c6', 'weather']].entries()) d.submissions.push(result(d, { id: a[0], studentId: 'clear', assessmentId: a[1], at: `2026-10-0${i + 1}T09:00:00.000Z`, marks: {} }));
  const s = S.studentSupport(d, 'clear');
  check('After strong results, the student does not stay flagged: no priority, Improving, teacher invited to resolve', !s.priority && s.status === 'improving' && s.evidenceCleared, JSON.stringify({ p: s.priority, st: s.status, sig: s.signals.map(x => x.kind) })); }

console.log('\nThe same numbers everywhere');
{ const o = S.classOverview(base); const f = S.flaggedStudents(base);
  check('Overview counts match the flagged list', o.high === f.filter(x => x.priority === 'high' && !['resolved', 'dismissed'].includes(x.status)).length && o.needSupport === f.filter(x => x.priority && !['resolved', 'dismissed'].includes(x.status)).length);
  check('A student’s average is the mean of their shared results (as on Students and the profile)', base.students.every(st => { const s = S.studentSupport(base, st.id); const pub = base.submissions.filter(x => x.studentId === st.id && x.status === 'published'); return s.average === (pub.length ? Math.round(pub.reduce((a, x) => a + M.getSubmissionProgress(base, x), 0) / pub.length) : undefined); }));
  check('Flagged list is ordered High → Needs attention → Monitoring', f.filter(x => x.priority).map(x => ({ high: 0, attention: 1, monitoring: 2 })[x.priority]).every((v, i, a) => i === 0 || a[i - 1] <= v));
  check('Topic insights only use shared answers', S.topicInsights(base).reduce((a, t) => a + t.answers, 0) === S.answerRows(base, base.submissions.filter(x => x.status === 'published')).length);
  check('Doing well + needing support never overlap', o.all.filter(s => s.priority).every(s => !(s.results.length && !s.priority && (s.average ?? 0) >= S.SECURE))); }

console.log('\nSaved data');
{ const legacy = clone(base); delete legacy.supportCases; store[M.STORAGE_KEY] = JSON.stringify(legacy);
  const loaded = M.readAssessmentData();
  check('Saved data from before this feature keeps everything and gets only the simulated demo records', loaded.submissions.length === legacy.submissions.length && loaded.supportCases.length === 2 && loaded.supportCases.every(c => c.demo));
  const mine = clone(base); mine.supportCases = [{ studentId: 'lina', decision: 'dismissed', decidedAt: '2026-11-14T09:00:00.000Z', reason: 'Fine', history: [], notes: [{ id: 'n', at: '2026-11-14T09:00:00.000Z', text: 'Teacher note' }], actions: [] }];
  store[M.STORAGE_KEY] = JSON.stringify(mine);
  const kept = M.readAssessmentData();
  check('Saved teacher records are kept exactly; demo records are not added back', JSON.stringify(kept.supportCases) === JSON.stringify(mine.supportCases));
  store[M.STORAGE_KEY] = JSON.stringify({ ...clone(base), supportCases: [] });
  check('An empty saved list stays empty', M.readAssessmentData().supportCases.length === 0);
  check('Storage key and data version are as expected for this branch', /^brightpath-/.test(M.STORAGE_KEY) && M.CURRENT_VERSION === 6); }

check('\nThe support helpers never change the data', JSON.stringify(base) === before);
console.log(fails ? `${fails} FAILED` : 'ALL PASSED');
