// ---- Create assessment: built-in + own questions mixed, "Add your own question" from inside the builder ----
if (FEATURES.includes("create")) {
  const C = `
    window.panelOrder = () => [...document.querySelectorAll('.selected-list .sel-text > span')].map(s => s.textContent);
    window.panelLine = () => document.querySelector('.selected-panel p.muted').textContent;
    window.storeData = () => JSON.parse(localStorage.getItem('${KEY}'));
    window.toastText = () => document.querySelector('.toast')?.innerText ?? '';
    window.fillWind = async () => {
      setVal(field('Question text'), 'Name a tool that measures wind speed and say how it shows the speed.');
      setVal(field('Topic'), 'weather-observation'); btn('.question-editor .chip-filter button', 'Difficult').click();
      setVal(field('Expected answer'), 'An anemometer. Its cups spin faster when the wind is faster.'); await wait(80);
      const rows = document.querySelectorAll('.criterion-row');
      setVal(field('Criterion 1', rows[0]), 'Names an anemometer'); setVal(field('Accepted words', rows[0]), 'anemometer / wind meter');
      setVal(field('Criterion 2', rows[1]), 'Explains that it spins faster in stronger wind'); setVal(field('Accepted words', rows[1]), 'spin / turn / rotate'); await wait(120);
    };
  `;
  for (const [w, h] of [[1440, 900], [1280, 800]]) {
    const tag = w === 1440 ? "" : "-1280";
    await size(w, h); await fresh(); await js(C);
    await js(`await go('Create assessment'); setVal(field('Title'), 'Mixed weather check'); setVal(field('Unit'), 'weather'); await wait(100);
      btn('.bank-row', 'rain has fallen').querySelector('button').click(); await wait(60); btn('.bank-row', 'from a puddle').querySelector('button').click(); await wait(100);`);
    // Step 2 button opens the question editor, preset to this unit and language
    await js(`document.querySelector('.builder-step .step-head-action .add-own').click(); await wait(150);`);
    const ed = await js(`return { editor: !!document.querySelector('.question-editor'), unit: field('Unit', document.querySelector('.question-editor')).value, en: String(btn('.question-editor .language-choice button', 'English').classList.contains('selected')), back: document.querySelector('.back-line')?.innerText, tab: document.querySelector('.tabs button.selected')?.innerText }`);
    check(`"Add your own question" (step 2) opens the editor on the same unit and language (${w})`, ed.editor && ed.unit === 'weather' && ed.en === 'true' && /Back to “Mixed weather check”/.test(ed.back ?? '') && /Create/.test(ed.tab ?? ''), JSON.stringify(ed));
    await shot(`m1-add-own-editor${tag}`, true); await record(`Create add own editor ${w}`);
    await js(`btn('.back-line button', 'Back').click(); await wait(120);`);
    check(`"Back" returns to the assessment with nothing lost (${w})`, await js(`return field('Title').value === 'Mixed weather check' && panelOrder().length === 2`));
    // Panel button, complete the question, save
    await js(`document.querySelector('.selected-panel .add-own').click(); await wait(150); await fillWind();`);
    check(`From the panel button: the complete question passes every check (${w})`, await js(`return /Ready to use/.test(document.querySelector('.question-check .step-head').innerText) && !btn('.question-check .primary-button', 'Save question').disabled`));
    await js(`btn('.question-check .primary-button', 'Save question').click(); await wait(200);`);
    const back = await js(`const r = btn('.bank-row', 'wind speed'); return { toast: toastText(), line: panelLine(), order: panelOrder(), added: r.classList.contains('added'), badge: !!r.querySelector('.source-badge.yours'), mine: +btn('.tabs button', 'My questions').querySelector('.count').textContent, sel: document.querySelector('.selected-list li:last-child')?.innerText.replace(/\\n/g, ' ') }`);
    check(`Saving returns to the assessment and adds the new question automatically (${w})`, /saved and added to this assessment/.test(back.toast) && /^3 questions · 12 marks · English/.test(back.line) && /wind speed/.test(back.order[2]) && /yours/.test(back.sel ?? '') && back.added && back.badge && back.mine === 2, JSON.stringify(back));
    await shot(`m2-mixed-assessment${tag}`, true); await record(`Create mixed ${w}`);
    // Built-in / Yours filters on the mixed bank
    await js(`btn('.builder-filters .chip-filter button', 'Yours').click(); await wait(80);`);
    const yours = await js(`return [...document.querySelectorAll('.bank-row')].map(r => r.innerText.slice(0, 80))`);
    await js(`btn('.builder-filters .chip-filter button', 'Built-in').click(); await wait(80);`);
    const built = await js(`return [...document.querySelectorAll('.bank-row')].filter(r => r.querySelector('.source-badge.builtin')).length + '/' + document.querySelectorAll('.bank-row').length`);
    check(`Filters separate your question (1) from the built-in ones (6) (${w})`, yours.length === 1 && /wind speed/.test(yours[0]) && built === '6/6', JSON.stringify({ yours, built }));
    await js(`btn('.builder-filters .chip-filter button', 'All questions').click(); await wait(60);`);
    // Switching to German removes the English-only question, with a message
    await js(`btn('.builder-step fieldset .chip-filter button', 'German').click(); await wait(120);`);
    const de = await js(`return { toast: toastText(), order: panelOrder(), line: panelLine() }`);
    check(`Switching to German removes the English-only question and says why (${w})`, /1 question was removed: it isn’t available in German/.test(de.toast) && de.order.length === 2 && /German/.test(de.line), JSON.stringify(de));
    await js(`btn('.builder-step fieldset .chip-filter button', 'English').click(); await wait(100); btn('.bank-row', 'wind speed').querySelector('button').click(); await wait(100);`);
    // Put the own question first
    await js(`document.querySelector('[aria-label="Move question 3 up"]').click(); await wait(60); document.querySelector('[aria-label="Move question 2 up"]').click(); await wait(80);`);
    check(`Your question can be moved to the top (${w})`, await js(`return /wind speed/.test(panelOrder()[0])`));
    await js(`btn('.builder-step .step-head-action button', 'Preview as student').click(); await wait(120);`);
    check(`Preview starts with your question and hides "yours"/difficulty (${w})`, await js(`const p = document.querySelector('.builder-step .student-preview-paper'); return /wind speed/.test(p.querySelector('li').innerText) && !/yours|difficult|Built-in/i.test(p.innerText)`));
    await js(`btn('.builder-step .step-head-action button', 'Hide student preview').click(); await wait(60);`);
    // Assign to Omar; the student's paper follows the teacher's order
    await js(`btn('.builder-step .assign-student', 'Omar').querySelector('input').click(); await wait(60); btn('.builder-step .assign-panel .primary-button', 'Assign').click(); await wait(100);`);
    check(`Confirmation summary lists the 3 questions with your question first (${w})`, await js(`const li = document.querySelectorAll('.assign-confirm .assign-summary li'); return li.length === 3 && /wind speed/.test(li[0].innerText)`));
    await js(`btn('.assign-confirm button', 'Yes, assign').click(); await wait(200);`);
    const tpl = await js(`const t = storeData().templates.find(t => t.title === 'Mixed weather check'); return t && { ids: t.questionIds, lang: t.language }`);
    check(`Saved mixed assessment keeps the order: your question, then the built-in ones (${w})`, tpl && /^custom-/.test(tpl.ids[0]) && tpl.ids.length === 3 && tpl.lang === 'en', JSON.stringify(tpl));
    await js(`await role('Student'); await go('My work'); [...document.querySelectorAll('.work-card')].find(c => /Weather/.test(c.innerText) && /3 questions/.test(c.innerText)).querySelector('.primary-button').click(); await wait(150);`);
    const up = await js(`return { langs: [...document.querySelector('#exam-language').options].map(o => o.value), qs: [...document.querySelectorAll('.confidence-input > span')].map(s => s.textContent.slice(0, 40)) }`);
    check(`Student upload: English only, 3 questions, your question first (${w})`, JSON.stringify(up.langs) === '["en"]' && up.qs.length === 3 && /wind speed/.test(up.qs[0]), JSON.stringify(up));
    await js(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); await wait(80); await role('Teacher')`);
  }
  // Tablet widths: the panel moves above the steps; nothing overflows
  for (const [w, h] of [[1024, 768], [768, 1024]]) {
    await size(w, h); await fresh(); await js(C);
    await js(`await go('Create assessment'); setVal(field('Title'), 'Tablet check'); [...document.querySelectorAll('.bank-row button')].slice(0, 3).forEach(b => b.click()); await wait(150);`);
    const lay = await js(`const p = document.querySelector('.selected-panel').getBoundingClientRect(); const s = document.querySelector('.create-steps').getBoundingClientRect(); return { panelAbove: p.bottom <= s.top + 1, wide: document.documentElement.scrollWidth <= innerWidth }`);
    check(`Tablet ${w}px: one column, "Your assessment" above the steps, no sideways scroll`, lay.panelAbove && lay.wide, JSON.stringify(lay));
    await shot(`m3-create-tablet-${w}`, true); await record(`Create tablet ${w}`);
  }
  await size(1440, 900);
}
