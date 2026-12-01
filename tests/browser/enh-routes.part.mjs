// ---- Stage 4 step 1: addresses, Back/Forward, reload, role guard ----
if (FEATURES.includes("routes")) {
  const back = async () => { await js(`history.back(); await wait(250);`); await js(helpers); };
  const fwd = async () => { await js(`history.forward(); await wait(250);`); await js(helpers); };
  const reload = async () => { await js(`location.reload()`).catch(() => {}); await sleep(1300); await js(helpers); };
  const where = async () => js(`return { hash: location.hash, h1: document.querySelector('main h1')?.textContent ?? document.querySelector('.review-title h1, .review-title')?.textContent, crumbs: document.querySelector('.crumbs')?.innerText.replace(/\\n/g, ' ') }`);
  for (const [w, h] of [[1440, 900], [1280, 800]]) {
    const tag = w === 1440 ? "" : "-1280";
    await size(w, h); await fresh();
    let at = await where();
    check(`First visit gets the Teacher Home address (${w})`, at.hash === '#/teacher', at.hash);
    await js(`await go('Students'); btn('.student-link', 'Tarek Saleh').click(); await wait(150);`);
    at = await where(); check(`Profile has its own address (${w})`, at.hash === '#/teacher/students/tarek', at.hash);
    await back(); at = await where(); check(`Back returns to the Students list (${w})`, at.hash === '#/teacher/students' && /Students/.test(at.h1 ?? ''), JSON.stringify(at));
    await fwd(); at = await where(); check(`Forward returns to the profile (${w})`, at.hash === '#/teacher/students/tarek' && /Tarek/.test(at.h1 ?? ''), JSON.stringify(at));
    await reload(); at = await where(); check(`Reload stays on the profile (${w})`, at.hash === '#/teacher/students/tarek' && /Tarek/.test(at.h1 ?? ''), JSON.stringify(at));
    await back(); await back(); at = await where(); check(`Back twice reaches Home (${w})`, at.hash === '#/teacher', at.hash);
    // Review page: questions and Summary in the address; drafts saved when leaving with Back
    await js(`await go('Review submissions'); [...document.querySelectorAll('.student-row')].find(r => r.textContent.includes('Omar')).click(); await wait(250);`);
    at = await where(); check(`Review page address (${w})`, at.hash === '#/teacher/review/demo-omar-plants-review', at.hash);
    await js(`btn('.qnav-item', 'Question 3').click(); await wait(150);`); at = await where(); check(`Question 3 adds /q3 (${w})`, at.hash.endsWith('/q3'), at.hash);
    await js(`btn('.qnav-item', 'Summary').click(); await wait(150);`); at = await where(); check(`Summary adds /summary (${w})`, at.hash.endsWith('/summary'), at.hash);
    await back(); check(`Back returns to Question 3 (${w})`, await js(`return location.hash.endsWith('/q3') && /Question 3 of/.test(document.querySelector('.question-head small')?.textContent ?? '')`));
    await reload(); check(`Reload stays on Question 3 of the same review (${w})`, await js(`return location.hash.endsWith('/q3') && /Question 3 of/.test(document.querySelector('.question-head small')?.textContent ?? '') && /Omar Hassan/.test(document.querySelector('.review-title').innerText)`));
    await js(`setVal(document.querySelector('#extraction-text'), 'Draft text typed but not saved yet'); await wait(80);`);
    await back(); await back(); await js(helpers);
    at = await where();
    const saved = await js(`const d = JSON.parse(localStorage.getItem('${KEY}')); const s = d.submissions.find(x => x.id === 'demo-omar-plants-review'); return s.answers.map(a => a.extractedText).includes('Draft text typed but not saved yet')`);
    check(`Leaving the review with Back saved the unsaved extracted text (${w})`, saved && !/review\/demo-omar-plants-review/.test(at.hash), at.hash);
    // Create assessment tabs and "Add a question"
    await js(`location.hash = '#/teacher/create/questions/new'; await wait(250);`); await js(helpers);
    check(`#/teacher/create/questions/new opens the question editor (${w})`, await js(`return /Add a question/.test(document.querySelector('.editor-head')?.innerText ?? '')`));
    await js(`btn('.question-check button', 'Cancel').click(); await wait(150);`);
    check(`Cancel returns to My questions (${w})`, await js(`return location.hash === '#/teacher/create/questions' && !!document.querySelector('.my-questions-head')`));
    await back(); check(`Back opens the editor again (${w})`, await js(`return !!document.querySelector('.question-editor')`));
    // Not found and the role guard
    await js(`location.hash = '#/teacher/review/does-not-exist'; await wait(250);`);
    check(`Unknown record shows "Not found" with a way back (${w})`, await js(`return /Not found/.test(document.querySelector('main').innerText) && !!btn('.not-found button', 'Go to')`));
    await shot(`r1-not-found${tag}`);
    await js(`await role('Student');`);
    await js(`location.hash = '#/teacher/review/demo-omar-plants-review'; await wait(250);`); await js(helpers);
    at = await where();
    check(`Student opening a teacher address lands on Student Home; no teacher data (${w})`, at.hash === '#/student' && !/Approve|AI suggests|Extracted text/.test(await js(`return document.querySelector('main').innerText`)), at.hash);
    await js(`location.hash = '#/student/results/demo-omar-plants-review'; await wait(250);`);
    check(`Student opening an unshared result sees "Not found", nothing of the result (${w})`, await js(`return /Not found/.test(document.querySelector('main').innerText) && !/Pflanzen|Plants & Life/.test(document.querySelector('main').innerText)`));
    await js(`location.hash = '#/student/results/demo-lina-plants'; await wait(250);`);
    check(`Student opening another student's result sees "Not found" (${w})`, await js(`return /Not found/.test(document.querySelector('main').innerText)`));
    await js(`location.hash = '#/student/results/demo-omar-weather'; await wait(250);`);
    check(`Student opens their own shared result by address (${w})`, await js(`return /Weather & Water/.test(document.querySelector('main h1')?.textContent ?? '')`));
    await reload(); check(`Reload keeps the Student role and the result (${w})`, await js(`return location.hash === '#/student/results/demo-omar-weather' && document.querySelector('.role-switch .selected, .role-switch [aria-pressed=true]')?.textContent.includes('Student') !== false && /Weather/.test(document.querySelector('main h1')?.textContent ?? '')`));
    await js(`await role('Parent'); location.hash = '#/parent/feedback/demo-omar-plants-review'; await wait(250);`);
    check(`Parent opening an unshared result sees "Not found" (${w})`, await js(`return /Not found/.test(document.querySelector('main').innerText)`));
    await js(`location.hash = '#/teacher/students/omar'; await wait(250);`);
    check(`Parent opening a teacher address lands on Parent Home (${w})`, await js(`return location.hash === '#/parent' && /learning/.test(document.querySelector('main h1')?.textContent ?? '')`));
    await js(`location.hash = '#/parent/feedback/demo-omar-fractions'; await wait(250);`);
    check(`Parent opens a shared result's feedback by address, already expanded (${w})`, await js(`return /Fractions/.test(document.querySelector('details[open] summary')?.innerText ?? '')`));
    // Skip link is not a page change
    await js(`await role('Teacher'); await go('Students');`); const before = await js(`return location.hash`);
    await js(`document.querySelector('.skip-link').click(); await wait(150);`);
    check(`"Skip to content" doesn't navigate away (${w})`, await js(`return /Students/.test(document.querySelector('main h1')?.textContent ?? '')`), before);
    await js(`await go('Students')`);
  }
}
