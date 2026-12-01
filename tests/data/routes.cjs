// Stage 4: page addresses, the role guard and search matching.
const R = require(__dirname + '/../.out/routes.js'); const Q = require(__dirname + '/../.out/search.js'); const M = require(__dirname + '/../.out/assessmentData.js');
let fails = 0; const check = (n, ok, x = '') => { if (!ok) fails++; console.log(`${ok ? 'PASS' : 'FAIL'} ${n}${x ? '  — ' + x : ''}`); };
const data = M.createDemoData();
console.log('Every page has an address that reads back to the same page');
let bad = [];
for (const role of R.ROLES) for (const page of Object.keys(R.PAGE_SLUGS[role])) { const h = R.formatRoute({ role, page }); const p = R.parseRoute(h); if (!p || p.page !== page || p.role !== role || !p.known) bad.push(h); }
check('All 14 pages round-trip', bad.length === 0, bad.join(','));
const samples = [{ role: 'Teacher', page: 'Review submissions', id: 'demo-lina-fractions', sub: 'q3' }, { role: 'Teacher', page: 'Review submissions', id: 'x', sub: 'summary' }, { role: 'Teacher', page: 'Students', id: 'tarek' }, { role: 'Teacher', page: 'Create assessment', sub: 'questions/new' }, { role: 'Student', page: 'My results', id: 'demo-omar-weather' }, { role: 'Parent', page: 'Teacher feedback', id: 'demo-omar-fractions' }, { role: 'Teacher', page: 'Review submissions', query: 'Brüche & co' }];
check('Records, review questions, tabs and search text round-trip', samples.every(r => { const p = R.parseRoute(R.formatRoute(r)); return p.known && ['role', 'page', 'id', 'sub', 'query'].every(k => (p[k] ?? undefined) === (r[k] ?? undefined)); }), samples.map(r => R.formatRoute(r)).join(' '));
check('Search text with ü, spaces and & is encoded safely', R.formatRoute(samples[6]) === '#/teacher/review?q=Br%C3%BCche%20%26%20co');
check('Not Brightpath addresses ("#main", empty) are left alone', R.parseRoute('#main') === undefined && R.parseRoute('') === undefined);
check('Unknown page, unknown role, extra parts and bad review steps are "not known"', !R.parseRoute('#/teacher/nonsense').known && R.parseRoute('#/admin') === undefined && !R.parseRoute('#/teacher/students/tarek/extra').known && !R.parseRoute('#/teacher/review/x/q99x').known && !R.parseRoute('#/teacher/create/whatever').known);
check('A broken %-sequence does not crash', R.parseRoute('#/teacher/students/%E0%A4%A').known === true);

console.log('\nRole guard');
// Same rules as the app: teacher sees every record; a student only Omar's shared results; a parent only teacher-approved shared results.
const approved = new Set(data.submissions.filter(s => s.studentId === 'omar' && s.status === 'published' && s.answers.every(a => a.verified) && s.flags.every(f => f.decision !== 'pending')).map(s => s.id));
const canSee = role => (page, id) => role === 'Teacher' ? (page === 'Students' ? data.students.some(s => s.id === id) : data.submissions.some(s => s.id === id)) : role === 'Student' ? data.submissions.some(s => s.id === id && s.studentId === 'omar' && s.status === 'published') : approved.has(id);
const g = (hash, role) => R.guardRoute(R.parseRoute(hash), role, canSee(role));
check('A student opening a teacher review address goes to Student Home (role unchanged)', (() => { const r = g('#/teacher/review/demo-omar-plants-review', 'Student'); return r.kind === 'redirect' && r.route.role === 'Student' && r.route.page === 'Home'; })());
check('A parent opening a student or teacher address goes to Parent Home', ['#/student/results/demo-omar-weather', '#/teacher/students/omar'].every(h => { const r = g(h, 'Parent'); return r.kind === 'redirect' && r.route.role === 'Parent' && r.route.page === 'Home'; }));
check('A student cannot open an unshared result (shown as not found)', g('#/student/results/demo-omar-plants-review', 'Student').kind === 'not-found');
check("A student cannot open another student's shared result", g('#/student/results/demo-lina-plants', 'Student').kind === 'not-found');
check('A parent cannot open an unshared result', g('#/parent/feedback/demo-omar-plants-review', 'Parent').kind === 'not-found');
check('Missing and hidden records look exactly the same (no hint that a record exists)', JSON.stringify(Object.keys(g('#/student/results/nope', 'Student'))) === JSON.stringify(Object.keys(g('#/student/results/demo-omar-plants-review', 'Student'))) && g('#/student/results/nope', 'Student').kind === 'not-found');
check('Allowed records open', g('#/student/results/demo-omar-weather', 'Student').kind === 'ok' && g('#/parent/feedback/demo-omar-weather', 'Parent').kind === 'ok' && g('#/teacher/review/demo-omar-plants-review/summary', 'Teacher').kind === 'ok' && g('#/teacher/students/hamza', 'Teacher').kind === 'ok');
check('Unknown page of the right role goes to Home', g('#/teacher/nonsense', 'Teacher').kind === 'redirect');

console.log('\nSearch');
check('Letter case and accents are ignored', Q.matchesSearch('BRUCHE', ['Omar · Brüche · Oktober.pdf']) && Q.matchesSearch('brüche', ['Bruche']) && Q.matchesSearch('strasse', ['Straße']));
check('Every word must match somewhere (name + subject)', Q.matchesSearch('lina fractions', ['Lina Adel', 'Math: Fractions in Everyday Life']) && !Q.matchesSearch('lina weather', ['Lina Adel', 'Math: Fractions in Everyday Life']));
check('Empty search matches everything', Q.matchesSearch('   ', ['x']));
console.log(`\n${fails ? fails + ' FAILED' : 'ALL PASSED'}`);
