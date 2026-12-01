// ---- Stage 4 step 4: demo reset ----
if (FEATURES.includes("reset")) {
  for (const [w, h] of [[1440, 900], [1280, 800]]) {
    const tag = w === 1440 ? "" : "-1280";
    await size(w, h); await fresh();
    // Make some teacher work: a draft question and an edited comment
    await js(`location.hash = '#/teacher/create/questions/new'; await wait(250);`); await js(helpers);
    await js(`setVal(field('Question text'), 'A question I wrote before the reset.'); await wait(60); btn('.question-check button', 'Save as draft').click(); await wait(200);`);
    await js(`await role('Student'); await go('Students').catch(() => {});`).catch(() => {});
    await js(`await role('Student'); await go('My results');`);
    await js(`btn('.demo-link', 'How the demo works').click(); await wait(150); btn('.demo-help-dialog details', 'Reset demo data').open = true; await wait(80); btn('.reset-panel button', 'Reset demo data').click(); await wait(100);`);
    check(`Reset asks for confirmation and explains the backup (${w})`, await js(`return /Before reset/.test(document.querySelector('.reset-confirm')?.innerText ?? '')`));
    await shot(`d1-reset-confirm${tag}`); await record(`Reset confirm ${w}`, { scan: true });
    await js(`btn('.reset-confirm button', 'Yes, reset').click();`).catch(() => {}); await sleep(1500); await js(helpers);
    const after = await js(`const d = JSON.parse(localStorage.getItem('${KEY}')); return { students: d.students.length, custom: (d.customQuestions ?? []).length, hash: location.hash, role: sessionStorage.getItem('brightpath-demo-role'), backups: Object.keys(localStorage).filter(k => k.includes('-before-restore-reset-')).length }`);
    check(`After the reset: fresh data with 18 students and only the demo result’s teacher question (${w})`, after.students === 18 && after.custom === 1, JSON.stringify(after));
    check(`The page reloaded on the same role's Home (${w})`, after.hash === '#/student' && after.role === 'Student', JSON.stringify(after));
    check(`One "Before reset" backup was kept (${w})`, after.backups === 1);
    await js(`btn('.demo-link', 'How the demo works').click(); await wait(150); btn('.demo-help-dialog details', 'Saved-data backup').open = true; await wait(80);`);
    check(`The backup panel lists it as "Before reset" (${w})`, await js(`return /Before reset \\(version [0-9]+\\)/.test(document.querySelector('.backup-panel').innerText)`));
    await shot(`d2-before-reset-listed${tag}`); await record(`Backup listed ${w}`, { scan: true });
    await js(`const row = btn('.backup-row', 'Before reset'); row.querySelector('button').click(); await wait(80); btn('.backup-row', 'Before reset').querySelector('.primary-button').click();`).catch(() => {}); await sleep(1500); await js(helpers);
    const restored = await js(`const d = JSON.parse(localStorage.getItem('${KEY}')); return (d.customQuestions ?? []).map(q => q.question.prompt)`);
    check(`Restoring "Before reset" brings the teacher's question back (${w})`, restored.includes('A question I wrote before the reset.'), JSON.stringify(restored));
    await js(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); await wait(80); await role('Teacher');`);
  }
}
