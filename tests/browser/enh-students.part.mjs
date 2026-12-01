// ---- 18 students and profiles ----
if (FEATURES.includes("students")) {
  for (const [w, h] of [[1440, 900], [1280, 800]]) {
    const tag = w === 1440 ? "" : "-1280";
    await size(w, h); await fresh();
    await js(`await go('Students')`);
    const rows = await js(`return document.querySelectorAll('.student-table-row:not(.head)').length`);
    check(`Students page lists 18 students (${w})`, rows === 18, String(rows));
    await shot(`s1-students-18${tag}`, true); await record(`Students 18 ${w}`);
    const profiles = await js(`const out = []; const names = [...document.querySelectorAll('.student-link')].map(b => b.textContent); for (const n of names) { btn('.student-link', n).click(); await wait(120); out.push({ n, h1: document.querySelector('main h1')?.textContent, crumbs: document.querySelector('.crumbs').innerText.replace(/\\n/g, ' '), facts: document.querySelectorAll('.profile-facts > div').length, subjects: document.querySelectorAll('.subject-card').length }); btn('.page-head button', 'Back to students').click(); await wait(100); } return out;`);
    check(`Every one of the 18 profiles opens with breadcrumbs and a summary (${w})`, profiles.length === 18 && profiles.every(p => p.h1 === p.n && /Students/.test(p.crumbs) && p.facts === 4 && p.subjects >= 1), JSON.stringify(profiles.filter(p => !(p.h1 === p.n && p.facts === 4 && p.subjects >= 1))));
    for (const [name, file] of [['Tarek Saleh', 's2-profile-tarek-developing'], ['Nour Ibrahim', 's3-profile-nour-strong'], ['Farida Mansour', 's4-profile-farida-mixed']]) {
      if (w === 1280 && name !== 'Tarek Saleh') continue;
      await js(`btn('.student-link', '${name}').click(); await wait(150); openAll(); await wait(60);`);
      await shot(`${file}${tag}`, true); await record(`Profile ${name} ${w}`);
      await js(`btn('.page-head button', 'Back to students').click(); await wait(100);`);
    }
    await js(`btn('.student-link', 'Tarek Saleh').click(); await wait(150); btn('.list-row', 'Fractions').querySelector('.primary-button').click(); await wait(250);`);
    check(`Profile "Review" opens that student's review page (${w})`, await js(`return /Tarek Saleh/.test(document.querySelector('.review-title')?.innerText ?? '')`));
    await js(`await go('Review submissions')`);
    check(`Review queue now has 8 submissions to review (${w})`, await js(`return document.querySelectorAll('.student-row').length`) >= 8);
    await js(`await role('Student'); await go('My results')`);
    check(`Omar's results are unchanged: 4 shared results plus the 72% demo result (${w})`, await js(`return document.querySelectorAll('.result-link').length === 5`));
    await js(`await role('Parent'); await go('Results')`);
    check(`Parent still sees only Omar's shared results (4 + the demo result) (${w})`, await js(`return document.querySelectorAll('.parent-result-row').length === 5`));
    await js(`await role('Teacher')`);
  }
  // Saved browser data from before (8 students) is extended safely on the next load
  await size(1440, 900); await fresh();
  const mig = await js(`
    const KEY = '${KEY}';
    const d = JSON.parse(localStorage.getItem(KEY));
    const added = new Set(['nour','ziad','laila','tarek','farida','yassin','malak','hamza','jana','ali']);
    const old = { ...d, students: d.students.filter(s => !added.has(s.id)), submissions: d.submissions.filter(s => !added.has(s.studentId)), assignments: d.assignments.filter(a => !added.has(a.studentId)), helpRequests: d.helpRequests.filter(r => !added.has(r.studentId)) };
    old.submissions.find(s => s.id === 'demo-lina-fractions').answers[0].teacherFeedback = 'Kept teacher comment';
    const raw = JSON.stringify(old);
    for (const k of Object.keys(localStorage)) if (k !== KEY) localStorage.removeItem(k);
    localStorage.setItem(KEY, raw);
    return { raw, students: old.students.length };`);
  await js(`location.reload()`).catch(() => {}); await sleep(1300); await js(helpers);
  const after = await js(`const KEY = '${KEY}'; const d = JSON.parse(localStorage.getItem(KEY)); const backups = Object.keys(localStorage).filter(k => k.startsWith(KEY + '-backup')); return { students: d.students.length, backups, backupMatches: backups.some(k => JSON.parse(localStorage.getItem(k)).data === ${JSON.stringify("__RAW__")}), comment: d.submissions.find(s => s.id === 'demo-lina-fractions').answers[0].teacherFeedback };`.replace(JSON.stringify("__RAW__"), JSON.stringify(mig.raw)));
  check(`Saved browser data with 8 students becomes 18 after reload`, mig.students === 8 && after.students === 18, JSON.stringify({ before: mig.students, after: after.students }));
  check(`The untouched saved data was kept as a backup first`, after.backups.length === 1 && after.backupMatches, after.backups.join(','));
  check(`A teacher comment in the saved data survived`, after.comment === 'Kept teacher comment');
  await js(`btn('.demo-link', 'How the demo works').click(); await wait(150); const d = document.querySelector('.demo-help-dialog details'); if (d) d.open = true; await wait(80);`);
  check(`The backup is listed in the restore panel`, await js(`return /backup|Backup/.test(document.querySelector('.demo-help-dialog')?.innerText ?? '') && document.querySelectorAll('.backup-row').length >= 1`));
  await shot(`s5-migration-backup-listed`);
  await js(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); await wait(100);`);
}
