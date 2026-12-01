// ---- Stage 4 step 3: review keyboard shortcuts ----
if (FEATURES.includes("keys")) {
  const press = (key, target = "document.body") => `${target}.dispatchEvent(new KeyboardEvent('keydown', { key: ${JSON.stringify(key)}, bubbles: true })); await wait(140);`;
  const pos = `return { hash: location.hash.split('/').pop(), head: document.querySelector('.question-head small')?.textContent ?? (document.querySelector('.summary-view') ? 'Summary' : '') }`;
  for (const [w, h] of [[1440, 900], [1280, 800]]) {
    const tag = w === 1440 ? "" : "-1280";
    await size(w, h); await fresh();
    await js(`await go('Review submissions'); [...document.querySelectorAll('.student-row')].find(r => r.textContent.includes('Omar')).click(); await wait(250);`);
    await js(press('j')); let p = await js(pos); check(`J → next question (${w})`, p.hash === 'q2' && /Question 2 of/.test(p.head), JSON.stringify(p));
    await js(press(']')); p = await js(pos); check(`] → next question (${w})`, p.hash === 'q3', JSON.stringify(p));
    await js(press('k')); p = await js(pos); check(`K → previous question (${w})`, p.hash === 'q2', JSON.stringify(p));
    await js(press('[')); p = await js(pos); check(`[ at question 1 → stays (${w})`, /Question 1 of/.test(p.head), JSON.stringify(p));
    await js(press('s')); p = await js(pos); check(`S → Summary (${w})`, p.hash === 'summary' && p.head === 'Summary', JSON.stringify(p));
    await js(press('k')); p = await js(pos); check(`K from Summary → last question (${w})`, /Question 4 of 4/.test(p.head), JSON.stringify(p));
    const before = await js(`return JSON.parse(localStorage.getItem('${KEY}')).submissions.find(s => s.id === 'demo-omar-plants-review').answers.map(a => a.teacherScore + ':' + a.verified + ':' + a.markSource).join(',')`);
    await js(`${press('3')} ${press('v')} ${press('Enter')} ${press('p')}`);
    const after = await js(`return JSON.parse(localStorage.getItem('${KEY}')).submissions.find(s => s.id === 'demo-omar-plants-review').answers.map(a => a.teacherScore + ':' + a.verified + ':' + a.markSource).join(',')`);
    check(`Number keys, V, Enter and P never set marks, verify or share (${w})`, before === after, `${before} → ${after}`);
    await js(`document.querySelector('#extraction-text').focus(); ${press('j', "document.querySelector('#extraction-text')")}`);
    p = await js(pos); check(`Typing "j" in the text box doesn't move (${w})`, /Question 4 of 4/.test(p.head), JSON.stringify(p));
    await js(`document.querySelector('#extraction-text').blur(); ${press('?')}`);
    check(`? opens the shortcut list (${w})`, await js(`return !!document.querySelector('.shortcuts-dialog')`));
    await shot(`k1-shortcuts${tag}`); await record(`Shortcuts ${w}`);
    await js(press('j')); p = await js(pos); check(`Shortcuts are off while a dialog is open (${w})`, /Question 4 of 4/.test(p.head), JSON.stringify(p));
    await js(press('Escape', "document.querySelector('#extraction-text')")); check(`Esc closes the list even when focus is in the text box behind it (${w})`, await js(`return !document.querySelector('.shortcuts-dialog')`));
    await js(`document.querySelector('.kbd-hint').click(); await wait(120);`); check(`The "Keyboard shortcuts" button opens it too (${w})`, await js(`return !!document.querySelector('.shortcuts-dialog')`));
    await js(`btn('.shortcuts-dialog button', 'Close').click(); await wait(100); await go('Students');`);
    await js(press('j')); check(`Shortcuts only work on the review page (${w})`, await js(`return location.hash === '#/teacher/students'`));
  }
}
