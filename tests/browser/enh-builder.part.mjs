// ---- Create assessment (three steps): built-in questions, filters, reorder/remove, balance, preview, draft, assign ----
if (FEATURES.includes("builder")) {
  const B = `
    window.row = (text) => btn('.bank-row', text);
    window.rowBtn = (text) => row(text).querySelector('button');
    window.panelOrder = () => [...document.querySelectorAll('.selected-list .sel-text > span')].map(s => s.textContent);
    window.panelLine = () => document.querySelector('.selected-panel p.muted').textContent;
    window.storeData = () => JSON.parse(localStorage.getItem('${KEY}'));
    window.toastText = () => document.querySelector('.toast')?.innerText ?? '';
    window.PROMPT = { 'plant-parts': 'Name two parts', 'pollination': 'pollination', 'seed-dispersal': 'seeds travel', 'plant-needs': 'need to grow', 'dark-cupboard': 'dark cupboard', 'life-cycle': 'bean plant' };
    window.idsMatch = (ids, texts) => ids.length === texts.length && ids.every((id, i) => texts[i].toLowerCase().includes(PROMPT[id].toLowerCase()));
  `;
  for (const [w, h] of [[1440, 900], [1280, 800]]) {
    const tag = w === 1440 ? "" : "-1280";
    await size(w, h); await fresh(); await js(B);
    await js(`await go('Create assessment')`);
    const start = await js(`return { tabs: [...document.querySelectorAll('.tabs button')].map(b => b.innerText.replace(/\\n/g, ' ')), stepOwn: !!document.querySelector('.builder-step .step-head-action .add-own'), panelOwn: !!document.querySelector('.selected-panel .add-own'), panel: panelLine(), empty: document.querySelector('.empty-step')?.textContent, rows: document.querySelectorAll('.bank-row').length, added: document.querySelectorAll('.bank-row.added').length }`);
    check(`Create starts empty, shows all 6 questions and the steps (${w})`, start.rows === 6 && start.added === 0 && /^0 questions · 0 marks · English/.test(start.panel) && /Add a title and at least one question/.test(start.empty ?? ''), JSON.stringify(start));
    check(`"Add your own question" is visible in step 2 and in the "Your assessment" panel (${w})`, start.stepOwn && start.panelOwn && /Create/.test(start.tabs[0]) && /Drafts and saved/.test(start.tabs[1]) && /My questions/.test(start.tabs[2]), start.tabs.join(' | '));
    await shot(`c1-create-empty${tag}`, true); await record(`Create empty ${w}`);
    // Step 1: details
    await js(`setVal(field('Title'), 'Plant life check'); setVal(field('Description'), 'A short check after our plant lessons.'); await wait(60);`);
    // Objectives filter the bank
    await js(`btn('.builder-step fieldset .chip-filter button', 'Plant needs').click(); await wait(100);`);
    const obj = await js(`return { rows: [...document.querySelectorAll('.bank-row .bank-meta')].map(m => m.innerText), topic: field('Topic').selectedOptions[0].text }`);
    check(`Learning objectives filter the bank to those topics (${w})`, obj.rows.length === 2 && obj.rows.every(r => /Plant needs/.test(r)) && obj.topic === 'Your objectives', JSON.stringify(obj));
    await js(`setVal(field('Topic'), 'all'); await wait(80);`);
    check(`"All topics" shows every question again (${w})`, await js(`return document.querySelectorAll('.bank-row').length === 6`));
    await js(`btn('.builder-filters .chip-filter button', 'Difficult').click(); await wait(80);`);
    check(`Difficulty filter shows only that level (${w})`, await js(`const rows = [...document.querySelectorAll('.bank-row')]; return rows.length === 2 && rows.every(r => r.querySelector('select').value === 'difficult')`));
    await js(`btn('.builder-filters .chip-filter button', 'All levels').click(); btn('.builder-filters .chip-filter button', 'Yours').click(); await wait(80);`);
    check(`"Yours" with no own questions shows an empty state with "Add your own question" (${w})`, await js(`const e = document.querySelector('.empty-bank'); return document.querySelectorAll('.bank-row').length === 0 && /haven’t written an English question/.test(e?.innerText ?? '') && !!e.querySelector('.add-own')`));
    await js(`btn('.builder-filters .chip-filter button', 'Built-in').click(); await wait(80);`);
    check(`"Built-in" shows the 6 built-in questions, each marked Built-in with its marks (${w})`, await js(`const rows = [...document.querySelectorAll('.bank-row')]; return rows.length === 6 && rows.every(r => r.querySelector('.source-badge.builtin') && /4 marks/.test(r.innerText))`));
    await js(`btn('.builder-filters .chip-filter button', 'All questions').click(); await wait(60);`);
    // Step 2: add built-in questions; no duplicates
    await js(`const b = rowBtn('Name two parts'); b.click(); b.click(); await wait(100);`);
    check(`Clicking "Add" twice adds the question once (${w})`, await js(`return storeData() && panelOrder().length === 1 && /^1 question · 4 marks/.test(panelLine())`), await js(`return panelLine()`));
    await js(`rowBtn('pollination').click(); await wait(60); rowBtn('seeds travel').click(); await wait(60); rowBtn('need to grow').click(); await wait(120);`);
    const sel = await js(`const a = row('pollination'); const n = row('dark cupboard'); return { line: panelLine(), order: panelOrder(), added: document.querySelectorAll('.bank-row.added').length, bgDiffer: getComputedStyle(a).backgroundColor !== getComputedStyle(n).backgroundColor || getComputedStyle(a).borderColor !== getComputedStyle(n).borderColor, btn: rowBtn('pollination').innerText.trim(), label: rowBtn('pollination').getAttribute('aria-label') }`);
    check(`Selected questions look different and say "Added"; the panel counts them and their marks (${w})`, sel.added === 4 && sel.bgDiffer && sel.btn === 'Added' && /^Remove/.test(sel.label) && /^4 questions · 16 marks · English/.test(sel.line), JSON.stringify(sel));
    await shot(`c2-create-questions-added${tag}`, true); await record(`Create questions added ${w}`);
    // Reorder and remove
    await js(`document.querySelector('[aria-label="Move question 1 down"]').click(); await wait(80); document.querySelector('[aria-label="Move question 4 up"]').click(); await wait(80);`);
    const order = await js(`return panelOrder()`);
    check(`Moving questions up and down changes the order (${w})`, /pollination/.test(order[0]) && /parts/.test(order[1]) && /need to grow/.test(order[2]) && /seeds travel/.test(order[3]), order.join(' | '));
    check(`The first "up" and last "down" buttons are disabled (${w})`, await js(`return document.querySelector('[aria-label="Move question 1 up"]').disabled && document.querySelector('[aria-label="Move question 4 down"]').disabled`));
    await js(`document.querySelector('[aria-label="Remove question 4"]').click(); await wait(100);`);
    check(`Removing a question takes it out of the panel and un-marks it in the bank (${w})`, await js(`return panelOrder().length === 3 && !row('seeds travel').classList.contains('added') && /^3 questions · 12 marks/.test(panelLine())`));
    await js(`rowBtn('pollination').click(); await wait(80);`);
    check(`Selecting "Added" in the bank also removes it (${w})`, await js(`return panelOrder().length === 2 && !panelOrder().some(t => /pollination/.test(t))`));
    await js(`rowBtn('pollination').click(); await wait(80);`);
    // Difficulty balance: 2 easy + 1 medium against a balanced target of 1/1/1
    const bal = await js(`return { status: document.querySelector('.balance-status')?.innerText.replace(/\\n/g, ' '), counts: [...document.querySelectorAll('.balance-count')].map(c => c.innerText), suggestions: [...document.querySelectorAll('.suggestion-list li')].map(l => l.innerText.replace(/\\n/g, ' ')) }`);
    report.createBalance = bal;
    check(`Balance shows chosen vs target and suggestions with Accept and Dismiss (${w})`, /To match the target/.test(bal.status ?? '') && bal.counts[0].startsWith('2 of') && bal.suggestions.length >= 1 && bal.suggestions.every(s => /Accept/.test(s) && /Dismiss/.test(s)), JSON.stringify(bal));
    await shot(`c3-create-balance-suggestions${tag}`, true);
    const nBefore = bal.suggestions.length;
    await js(`btn('.suggestion-list li', 'Dismiss').querySelector('.text-button').click(); await wait(80);`);
    const afterDismiss = await js(`return { n: document.querySelectorAll('.suggestion-list li').length, again: !!document.querySelector('.balance-status .text-button') && /Show them again/.test(document.querySelector('.balance-status').innerText), order: panelOrder().length }`);
    check(`"Dismiss" hides a suggestion and changes nothing else (${w})`, (afterDismiss.n === nBefore - 1 || (nBefore === 1 && afterDismiss.again)) && afterDismiss.order === 3, JSON.stringify(afterDismiss));
    if (afterDismiss.n === 0) await js(`btn('.balance-status .text-button', 'Show them again').click(); await wait(80);`);
    await js(`document.querySelector('.suggestion-list li .secondary-button').click(); await wait(120);`);
    check(`"Accept" applies the suggestion and the mix matches the target (${w})`, await js(`return !!document.querySelector('.balance-status.ok') && panelOrder().length === 3`), await js(`return [...document.querySelectorAll('.balance-count')].map(c => c.innerText).join(' / ') + ' · ' + panelOrder().join(' | ')`));
    // Manual override
    await js(`setVal(row('pollination').querySelector('select'), 'easy'); await wait(100);`);
    const ov = await js(`return { changed: /Changed by you/.test(row('pollination').innerText), mix: document.querySelector('.panel-mix').innerText.replace(/\\n/g, ' '), warn: !!document.querySelector('.balance-status.warn') }`);
    check(`Changing a difficulty is marked "Changed by you" and updates the mix (${w})`, ov.changed && ov.warn && /2 easy/.test(ov.mix), JSON.stringify(ov));
    await js(`setVal(row('pollination').querySelector('select'), 'medium'); await wait(80);`);
    check(`Setting it back removes the change (${w})`, await js(`return !/Changed by you/.test(row('pollination').innerText) && !!document.querySelector('.balance-status.ok')`));
    // Step 3: preview and review summary
    await js(`btn('.builder-step .step-head-action button', 'Preview as student').click(); await wait(120);`);
    const prev = await js(`const p = document.querySelector('.builder-step .student-preview-paper'); return p ? { items: [...p.querySelectorAll('li p')].map(x => x.textContent.slice(0, 20)), panel: panelOrder().map(t => t.slice(0, 20)), leaks: (p.innerText.match(/easy|medium|difficult|class average|topic|Built-in|Yours/i) || [null])[0], langs: [...document.querySelectorAll('.builder-step .student-preview select option')].map(o => o.value) } : null`);
    check(`Student preview shows the questions in the chosen order, without teacher data, in the chosen language only (${w})`, prev && prev.items.length === 3 && prev.items.every((t, i) => prev.panel[i].startsWith(t.slice(0, 15))) && !prev.leaks && JSON.stringify(prev.langs) === '["en"]', JSON.stringify(prev));
    await shot(`c4-create-preview${tag}`, true);
    await js(`btn('.builder-step .step-head-action button', 'Hide student preview').click(); await wait(80);`);
    const rev = await js(`return [...document.querySelectorAll('.review-summary > div')].map(d => d.innerText.replace(/\\n/g, ' '))`);
    check(`Review summary lists title, language, questions in order, total marks, topics and difficulty (${w})`, rev.length === 6 && /Plant life check/.test(rev[0]) && /short check/.test(rev[0]) && /English/.test(rev[1]) && /12/.test(rev[3]) && /Plant/.test(rev[4]) && /1 easy/.test(rev[5]) && /1 medium/.test(rev[5]) && /1 difficult/.test(rev[5]), rev.join(' || '));
    // Save as draft (with the duplicate-name check first)
    const draftsBefore = await js(`return +btn('.tabs button', 'Drafts').querySelector('.count').textContent`);
    await js(`setVal(field('Title'), 'plant life quick check'); await wait(80);`);
    check(`A name that already exists shows a warning (${w})`, await js(`return /already exists/.test(document.querySelector('.dup-warning')?.innerText ?? '')`));
    await js(`btn('.draft-row button', 'Save as draft').click(); await wait(120);`);
    check(`First save asks to confirm a duplicate; nothing is saved yet (${w})`, await js(`return !!btn('.draft-row button', 'Save anyway') && +btn('.tabs button', 'Drafts').querySelector('.count').textContent === ${draftsBefore}`));
    await js(`setVal(field('Title'), 'Plant life check'); await wait(80);`);
    check(`Changing the name clears the warning (${w})`, await js(`return !document.querySelector('.dup-warning') && !!btn('.draft-row button', 'Save as draft')`));
    await js(`btn('.draft-row button', 'Save as draft').click(); await wait(150);`);
    const saved = await js(`const d = storeData(); const t = d.templates.find(t => t.title === 'Plant life check'); return { match: !!t && idsMatch(t.questionIds, panelOrder()), count: +btn('.tabs button', 'Drafts').querySelector('.count').textContent, toast: toastText(), t, order: panelOrder(), button: document.querySelector('.draft-row button').innerText }`);
    check(`"Save as draft" saves it with description, language, objectives and the chosen order (${w})`, saved.count === draftsBefore + 1 && saved.t && saved.t.language === 'en' && /short check/.test(saved.t.description) && JSON.stringify(saved.t.objectives) === '["plant-needs"]' && saved.match && /Update draft/.test(saved.button), JSON.stringify({ ...saved, t: saved.t && { ...saved.t, createdAt: undefined } }));
    await js(`document.querySelector('[aria-label="Move question 3 up"]').click(); await wait(60); btn('.draft-row button', 'Update draft').click(); await wait(120);`);
    check(`"Update draft" keeps one draft and saves the new order (${w})`, await js(`const d = storeData(); const ts = d.templates.filter(t => t.title === 'Plant life check'); return ts.length === 1 && idsMatch(ts[0].questionIds, panelOrder()) && +btn('.tabs button', 'Drafts').querySelector('.count').textContent === ${draftsBefore + 1}`));
    // Assign from the builder: confirmation with summary, Cancel, double-click assigns once
    await js(`btn('.assign-students-head button', 'Select everyone').click(); await wait(60); document.querySelectorAll('.builder-step .help-allowed input')[1].click(); setVal(document.querySelector('.builder-step .assign-options input[type=date]'), '2026-12-01'); await wait(80);`);
    const label = await js(`return btn('.builder-step .assign-panel .primary-button', 'Assign').innerText`);
    await js(`btn('.builder-step .assign-panel .primary-button', 'Assign').click(); await wait(120);`);
    const conf = await js(`const c = document.querySelector('.assign-confirm'); return c ? { text: c.innerText.replace(/\\n/g, ' '), items: c.querySelectorAll('.assign-summary li').length } : null`);
    check(`Assign confirmation names the assessment, 18 students, due date, help turned off, and summarises title, language, questions, marks, difficulty and topics (${w})`, conf && /Assign “Plant life check” to 18 students\?/.test(conf.text) && /due/.test(conf.text) && /Turned off: examples/.test(conf.text) && /English/.test(conf.text) && conf.items === 3 && /12 marks/.test(conf.text) && /1 easy, 1 medium, 1 difficult/.test(conf.text) && /Topics:/.test(conf.text), JSON.stringify(conf));
    await shot(`c5-create-assign-confirm${tag}`, true); await record(`Create assign confirm ${w}`);
    await js(`btn('.assign-confirm button', 'Cancel').click(); await wait(80);`);
    check(`Cancel closes the confirmation and assigns nothing (${w})`, await js(`return !document.querySelector('.assign-confirm') && storeData().assignments.filter(a => storeData().templates.find(t => t.id === a.templateId)?.title === 'Plant life check').length === 0`));
    await js(`btn('.builder-step .assign-panel .primary-button', 'Assign').click(); await wait(100); const b = btn('.assign-confirm button', 'Yes, assign'); b.click(); b.click(); await wait(250);`);
    const after = await js(`const d = storeData(); const t = d.templates.find(t => t.title === 'Plant life check'); const as = d.assignments.filter(a => a.templateId === t.id); return { toast: toastText(), n: as.length, students: new Set(as.map(a => a.studentId)).size, due: as.filter(a => a.dueDate === '2026-12-01' && a.help && a.help.examples === false).length, templates: d.templates.filter(x => x.title === 'Plant life check').length, tab: document.querySelector('.tabs button.selected')?.innerText, savedRow: btn('.saved-template', 'Plant life check').innerText.replace(/\\n/g, ' ') }`);
    check(`"Yes, assign" clicked twice assigns once: 18 assignments, one per student, with due date and help settings (${w})`, /18 students/.test(label) && after.n === 18 && after.students === 18 && after.due === 18 && after.templates === 1 && /18 students/.test(after.toast), JSON.stringify(after));
    check(`After assigning, "Drafts and saved" opens and lists it as assigned to 18 students (${w})`, /Drafts and saved/.test(after.tab ?? '') && /assigned to 18 students/.test(after.savedRow), after.savedRow);
    await shot(`c6-drafts-and-saved${tag}`); await record(`Drafts and saved ${w}`);
    await js(`btn('.tabs button', 'Create').click(); await wait(100);`);
    check(`The Create tab starts fresh for the next assessment (${w})`, await js(`return panelOrder().length === 0 && field('Title').value === ''`));
    // Assign a saved template from "Drafts and saved" (the builder's own draft is not touched)
    await js(`btn('.tabs button', 'Drafts').click(); await wait(80); btn('.saved-template', 'Plant life quick check').querySelector('.saved-template-actions .primary-button').click(); await wait(120);`);
    check(`Saved template: students who already have it are marked (${w})`, await js(`const omar = btn('.assign-student', 'Omar'); return omar.querySelector('input').disabled && /Already assigned/.test(omar.innerText)`));
    const tplBefore = await js(`return storeData().templates.length`);
    await js(`btn('.saved-template .assign-students-head button', 'Select everyone').click(); await wait(60); btn('.saved-template .assign-panel .primary-button', 'Assign').click(); await wait(80); const b = btn('.assign-confirm button', 'Yes, assign'); b.click(); b.click(); await wait(200);`);
    const sv = await js(`const d = storeData(); return { n: d.assignments.filter(a => a.templateId === 'template-plants-short').length, templates: d.templates.length, ids: d.templates.map(t => t.title) }`);
    check(`Assigning a saved template adds the 15 missing students and no extra template (${w})`, sv.n === 18 && sv.templates === tplBefore, JSON.stringify(sv));
    // The student sees it, in the teacher's order, with the due date
    await js(`await role('Student'); await go('My work')`);
    const stu = await js(`const card = [...document.querySelectorAll('.work-card')].find(c => /Plants/.test(c.innerText) && /3 questions/.test(c.innerText)); const txt = card.innerText.replace(/\\n/g, ' '); card.querySelector('.primary-button').click(); await wait(150); const qs = [...document.querySelectorAll('.confidence-input > span')].map(x => x.textContent); const t = storeData().templates.find(t => t.title === 'Plant life check'); return { txt, qs, ordered: idsMatch(t.questionIds, qs) }`);
    report.createStudentCard = stu;
    check(`Student "My work" shows it with the due date; the upload lists the questions in the teacher's order (${w})`, /Due/.test(stu.txt) && stu.qs.length === 3 && stu.ordered, JSON.stringify(stu));
    await js(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); await wait(80); await role('Teacher')`);
  }
}
