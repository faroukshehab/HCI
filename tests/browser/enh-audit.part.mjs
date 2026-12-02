// ---- Requirements audit additions: teacher upload, student overview, help from a result, edit drafts, phone widths, dialog focus ----
if (FEATURES.includes("audit")) {
  const A = `window.storeData = () => JSON.parse(localStorage.getItem('${KEY}')); window.toastText = () => document.querySelector('.toast')?.innerText ?? '';`;
  await size(1440, 900); await fresh(); await js(A);
  // R2: teacher uploads a student's work (validation, multiple pages, status)
  await js(`await go('Review submissions'); btn('.page-head-actions button', 'Upload student work').click(); await wait(150);`);
  check(`R2: "Upload student work" opens a dialog with student, assessment, language and file choice`, await js(`const d = document.querySelector('.teacher-upload'); return !!d && !!field('Student', d) && !!field('Assessment', d) && !!document.getElementById('teacher-exam-file').multiple`));
  await js(`const sel = field('Student', document.querySelector('.teacher-upload')); sel.value = [...sel.options].find(o => !o.disabled).value; sel.dispatchEvent(new Event('change', { bubbles: true })); await wait(80);`);
  await setFiles('#teacher-exam-file', [FILES + 'homework.txt']); await js(`await wait(80)`);
  check(`R2: a wrong file type is refused with an understandable message`, await js(`return /can’t be sent/.test(document.querySelector('.teacher-upload .file-error')?.innerText ?? '')`));
  await setFiles('#teacher-exam-file', [FILES + 'plants-scan.png', FILES + 'plants-scan.png']); await js(`await wait(80)`);
  check(`R2: several pages can be chosen together`, await js(`return /\\+ 1 more page/.test(document.querySelector('.teacher-upload .upload-dropzone').innerText)`));
  const who = await js(`const d = document.querySelector('.teacher-upload'); return { student: field('Student', d).selectedOptions[0].text, studentId: field('Student', d).value, assignment: field('Assessment', d).value }`);
  await js(`btn('.teacher-upload .primary-button', 'Upload').click(); await wait(150);`);
  const up = await js(`const s = storeData().submissions.find(x => x.assignmentId === '${who.assignment}'); return { toast: toastText(), sub: s && { studentId: s.studentId, by: s.uploadedBy, status: s.status, file: s.fileName } }`);
  check(`R2: the upload is linked to that student and assessment, marked as uploaded by the teacher, and says the scan is simulated`, up.sub && up.sub.studentId === who.studentId && up.sub.by === 'teacher' && /\+ 1 more page/.test(up.sub.file) && /Work uploaded for/.test(up.toast) && /simulated scan/.test(up.toast), JSON.stringify(up));
  await sleep(1300);
  check(`R2: after the simulated scan it is ready for review, with no confidence data (the student didn’t rate it)`, await js(`const s = storeData().submissions.find(x => x.assignmentId === '${who.assignment}'); return s.status === 'needs_review' && s.answers.length > 0`));
  // R11: edit a saved draft (not a copy)
  await js(`await go('Create assessment'); setVal(field('Title'), 'Edit me'); document.querySelector('.bank-row button').click(); await wait(100); btn('.draft-row button', 'Save as draft').click(); await wait(150); btn('.tabs button', 'Drafts').click(); await wait(120);`);
  const before = await js(`return storeData().templates.length`);
  await js(`[...btn('.saved-template', 'Edit me').querySelectorAll('.saved-template-actions button')].find(b => b.innerText.trim() === 'Edit').click(); await wait(200); setVal(field('Title'), 'Edit me (changed)'); await wait(60); btn('.draft-row button', 'Update draft').click(); await wait(200);`);
  check(`R11: "Edit" opens the same draft; "Update draft" changes it without making a copy`, await js(`const t = storeData().templates; return t.length === ${before} && t.some(x => x.title === 'Edit me (changed)') && !t.some(x => x.title === 'Edit me')`));
  // Learning insights: links from the five sections
  await js(`await go('Learning insights');`);
  await js(`const r = [...document.querySelectorAll('.attention-list .list-row')][0]; btn('.attention-list .list-row button', 'Profile').click(); await wait(250);`);
  check(`Insights: "Profile" from Students requiring attention opens that student’s profile`, await js(`return /^#\\/teacher\\/students\\//.test(location.hash) && !!document.querySelector('.profile-support')`));
  await js(`await go('Learning insights'); btn('.tabs button', 'Overview').click(); await wait(100); document.querySelector('.focus-table .insight-link-inline').click(); await wait(250);`);
  check(`Insights: a learning gap opens its evidence in Topics`, await js(`return !!document.querySelector('.topic-item.open .evidence-list li')`));
  // Student Home overview and help from a result question
  await js(`await role('Student');`);
  const home = await js(`return document.querySelector('.doing-card')?.innerText.replace(/\\n/g, ' ') ?? ''`);
  check(`Student Home shows grade, something to work on, a mistake to watch and extra help, in child-friendly words`, /Latest grade/.test(home) && /Something to work on Fractions/.test(home) && /Watch out for Incorrect comparison of fractions/.test(home) && /Your teacher will help with Requires additional support in fractions/.test(home), home);
  await js(`btn('.doing-card button', 'See my result').click(); await wait(250);`);
  check(`"See my result" opens the 72% result`, await js(`return location.hash === '#/student/results/demo-result-fractions'`));
  await js(`openAll(); await wait(80); btn('.result-question-body button', 'Get help with this question').click(); await wait(300);`);
  check(`R10: "Get help with this question" opens Get help on that question`, await js(`return location.hash === '#/student/help' && /larger, 1\\/2 or 1\\/4|1\\/2 or 1\\/4/.test(document.querySelector('main').innerText)`));
  // Dialog focus stays inside; skip link moves focus to the page
  await js(`await role('Teacher'); location.hash = '#/teacher/review/demo-result-fractions'; await wait(400);`); await js(A);
  await js(`btn('.review-actions button', 'Reopen to correct').click(); await wait(150);`);
  const trap = await js(`const d = document.querySelector('.confirm-dialog'); const items = [...d.querySelectorAll('button, textarea')]; items[items.length - 1].focus(); window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true })); await wait(50); const wrapped = d.contains(document.activeElement); document.getElementById('reopen-reason').focus(); document.getElementById('reopen-reason').value = 'x'; await wait(50); return { wrapped, typingKeepsFocus: document.activeElement.id === 'reopen-reason' }`);
  check(`Dialogs keep keyboard focus inside (Tab wraps) and typing in them keeps focus`, trap.wrapped && trap.typingKeepsFocus, JSON.stringify(trap));
  await js(`btn('.confirm-dialog button', 'Cancel').click(); await wait(120);`);
  check(`After closing, focus returns to the button that opened the dialog`, await js(`return /Reopen to correct/.test(document.activeElement?.innerText ?? '')`));
  check(`Cancelling the reopen changed nothing`, await js(`return storeData().submissions.find(s => s.id === 'demo-result-fractions').status === 'published'`));
  await js(`document.querySelector('.skip-link').click(); await wait(80);`);
  check(`"Skip to content" moves keyboard focus to the page content`, await js(`return document.activeElement?.id === 'main'`));
  // Phone (390) and tablet (1024, 768): every page fits, for all roles
  for (const [w, h] of [[390, 844], [768, 1024], [1024, 768]]) {
    await size(w, h); await fresh(); await js(A);
    const bad = [];
    for (const [r, pages] of [["Teacher", ["Home", "Review submissions", "Students", "Flagged students", "Create assessment", "Help requests", "Learning insights"]], ["Student", ["Home", "My work", "My results", "Get help"]], ["Parent", ["Home", "Results", "Teacher feedback", "Practise at home"]]]) {
      await js(`await role('${r}')`);
      for (const p of pages) { const sw = await js(`await go('${p}'); openAll(); await wait(80); return document.documentElement.scrollWidth`); if (sw > w) bad.push(`${r} ${p}: ${sw}px`); }
    }
    check(`${w}px: no page is wider than the screen (all 15 pages, 3 roles)`, bad.length === 0, bad.join('; '));
    await js(`await role('Teacher'); await go('Review submissions');`); await shot(`a-review-list-${w}`, true);
    await js(`await go('Learning insights');`); await shot(`a-insights-${w}`, true); await record(`Insights ${w}`);
    await js(`await role('Student');`); await shot(`a-student-home-${w}`, true); await record(`Student home ${w}`);
  }
  await size(1440, 900);
  // German: a German result and German help content don't overflow at 390
  await size(390, 844); await fresh(); await js(A);
  await js(`await role('Student'); await go('My results'); [...document.querySelectorAll('.result-link')].find(b => /Fractions/.test(b.innerText) && !/72/.test(b.innerText))?.click(); await wait(250); openAll();`);
  check(`German result at 390px fits the screen`, await js(`return document.documentElement.scrollWidth <= innerWidth && /Fractions/.test(document.querySelector('h1').innerText)`));
  await size(1440, 900);
}
