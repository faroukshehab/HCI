// MS4 study controls: relative due dates, the brief's feedback wording, and the version 6 upgrade of saved data.
let store = {};
global.window = { localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; }, key: i => Object.keys(store)[i] ?? null, get length() { return Object.keys(store).length; } } };
const path = require('path');
const OUT = path.join(__dirname, '../.out/');
const fresh = () => { delete require.cache[require.resolve(OUT + 'assessmentData.js')]; return require(OUT + 'assessmentData.js'); };
let M = fresh();
let fails = 0; const check = (n, ok, x = '') => { if (!ok) fails++; console.log(`${ok ? 'PASS' : 'FAIL'} ${n}${x ? '  — ' + x : ''}`); };
const clone = (x) => JSON.parse(JSON.stringify(x));
const BRIEF = 'Practice comparing fractions with different denominators.';
const OLD = 'Well done on fractions of a whole and of a group, Omar! Next, let’s practise comparing fractions together. I’ll help you.';
const today = new Date(); today.setHours(0, 0, 0, 0);
const days = (iso) => Math.round((new Date(iso + 'T00:00:00') - today) / 86400000);

console.log('Due dates');
const demo = M.createDemoData();
const due = Object.fromEntries(demo.assessments.map(a => [a.id, days(a.dueDate)]));
check('Built-in assessments are due 3, 5, 8 and 10 days from today (same order as before)', due.plants === 3 && due.fractions === 5 && due.weather === 8 && due.measurement === 10, JSON.stringify(due));
const open = demo.assignments.filter(a => !M.getAssignmentSubmission(demo, a));
check('No open seeded assignment is past due', open.every(a => days(a.dueDate ?? demo.assessments.find(x => x.id === a.assessmentId).dueDate) >= 0), String(open.length));
check('The sent demo assignment keeps its recorded date', demo.assignments.find(a => a.id === 'assignment-omar-fractions-check').dueDate === '2026-11-09');
check('Recorded results keep their dates', demo.submissions.filter(s => s.status === 'published').every(s => (s.publishedAt ?? s.uploadedAt) < '2026-11-15'));

console.log('\nBrief feedback wording');
const r = demo.submissions.find(s => s.id === M.DEMO_RESULT_ID);
check('The seeded 72% result contains the brief’s exact feedback wording', r.overallFeedback.includes(BRIEF) && r.overallFeedback.startsWith(OLD), r.overallFeedback);
check('The rest of that result is unchanged (72%, highlights, flag)', M.getSubmissionProgress(demo, r) === 72 && r.resultHighlights.recurringError === 'Incorrect comparison of fractions' && r.flags[0].title === 'Requires additional support in fractions');

console.log('\nVersion 6 upgrade of saved data');
check('Data version is 6', M.CURRENT_VERSION === 6);
const v5 = clone(demo); v5.version = 5; v5.submissions.find(s => s.id === M.DEMO_RESULT_ID).overallFeedback = OLD;
store = { [M.STORAGE_KEY]: JSON.stringify(v5) }; M = fresh();
const up = M.readAssessmentData();
check('Version 5 data loads as version 6, and the original is kept as a backup first', up.version === 6 && (M.STORAGE_KEY + '-backup-v5') in store && JSON.parse(store[M.STORAGE_KEY + '-backup-v5']).data === JSON.stringify(v5));
check('The untouched seeded message gets the brief’s wording', up.submissions.find(s => s.id === M.DEMO_RESULT_ID).overallFeedback.includes(BRIEF));
check('Nothing else in the saved data changed', JSON.stringify(up.submissions.filter(s => s.id !== M.DEMO_RESULT_ID)) === JSON.stringify(v5.submissions.filter(s => s.id !== M.DEMO_RESULT_ID)) && up.students.length === v5.students.length && up.assignments.length === v5.assignments.length);
const edited = clone(v5); edited.submissions.find(s => s.id === M.DEMO_RESULT_ID).overallFeedback = 'A teacher’s own words.';
store = { [M.STORAGE_KEY]: JSON.stringify(edited) }; M = fresh();
check('A message the teacher edited is never overwritten', M.readAssessmentData().submissions.find(s => s.id === M.DEMO_RESULT_ID).overallFeedback === 'A teacher’s own words.');
store = { [M.STORAGE_KEY]: JSON.stringify(demo) }; M = fresh();
check('Version 6 data loads unchanged (no second upgrade)', JSON.stringify(M.readAssessmentData().submissions) === JSON.stringify(demo.submissions));

console.log(fails ? `${fails} FAILED` : 'ALL PASSED');
