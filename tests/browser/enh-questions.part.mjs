// ---- Add a question: write, check, preview, save, reuse, balance, assign, grade ----
if (FEATURES.includes("questions")) {
  for (const [w, h] of [[1440, 900], [1280, 800]]) {
    const tag = w === 1440 ? "" : "-1280";
    await size(w, h); await fresh();
    await js(`await go('Create assessment'); btn('.tabs button', 'My questions').click(); await wait(120);`);
    await shot(`q1-my-questions-empty${tag}`); await record(`My questions empty ${w}`);
    await js(`btn('.my-questions-head button', 'Add a question').click(); await wait(150);
      setVal(field('Assessment'), 'weather'); await wait(80);
      setVal(field('Question text'), 'Name a tool that measures wind speed and say how it shows the speed.');
      setVal(field('Topic'), 'weather-observation'); btn('.question-editor .chip-filter button', 'Difficult').click();
      setVal(field('Expected answer'), 'An anemometer. Its cups spin faster when the wind is faster.');
      setVal(field('Sample student answer'), 'An anemometer, it spins round.'); await wait(80);
      const rows = document.querySelectorAll('.criterion-row');
      setVal(field('Criterion 1', rows[0]), 'Names an anemometer'); setVal(field('Accepted words', rows[0]), 'anemometer / wind meter'); await wait(80);`);
    const partial = await js(`return { disabled: btn('.question-check .primary-button', 'Save question').disabled, errors: [...document.querySelectorAll('.question-check .blocker-list li')].map(l => l.textContent) }`);
    check(`Incomplete criteria: "Save question" is disabled and the reasons are listed (${w})`, partial.disabled && partial.errors.length >= 1, partial.errors.join(' | '));
    await shot(`q2-add-question-incomplete${tag}`, true); await record(`Add question incomplete ${w}`);
    await js(`const rows = document.querySelectorAll('.criterion-row'); setVal(field('Criterion 2', rows[1]), 'Explains that it spins faster in stronger wind'); setVal(field('Accepted words', rows[1]), 'spin / turn / rotate\\nfast / quick'); await wait(100);
      setVal(field('Ideas needed', document.querySelectorAll('.criterion-row')[1]), '2'); await wait(60); document.querySelectorAll('.criterion-row')[1].querySelector('.check-label input').click(); await wait(60);
      const wrong = btn('.question-editor details', 'Wrong ideas'); wrong.open = true; await wait(60); btn('.question-editor details button', 'Add a wrong idea').click(); await wait(80);
      const wr = wrong.querySelector('.criterion-row'); setVal(field('Wrong idea 1', wr), 'Names a thermometer'); setVal(field('Wording that shows it', wr), 'thermometer'); setVal(field('Mark cap', wr), '1'); await wait(80);
      setVal(field('Test the marking'), 'An anemometer, it spins.'); await wait(120);`);
    const valid = await js(`return { ready: /Ready to use/.test(document.querySelector('.question-check .step-head').innerText), enabled: !btn('.question-check .primary-button', 'Save question').disabled, test: document.querySelector('.test-result')?.innerText.replace(/\\n/g, ' '), sample: [...document.querySelectorAll('.question-editor p.small')].map(p => p.textContent).find(t => /sample answer/.test(t)) }`);
    check(`Complete question passes every check; "Save question" enabled (${w})`, valid.ready && valid.enabled);
    check(`"Test the marking" gives a partial mark with the reason (${w})`, /Suggested mark: 3 of 4/.test(valid.test ?? ''), valid.test);
    await shot(`q3-add-question-complete${tag}`, true); await record(`Add question complete ${w}`);
    await js(`btn('.editor-head button', 'Preview as student').click(); await wait(120);`);
    check(`Student preview shows only the question and marks (${w})`, await js(`const p = document.querySelector('.question-editor .student-preview-paper'); return !!p && /wind speed/.test(p.innerText) && !/anemometer|criteria|Difficult/i.test(p.innerText)`));
    await shot(`q4-add-question-preview${tag}`, true);
    await js(`btn('.editor-head button', 'Back to editing').click(); await wait(100); btn('.question-check .primary-button', 'Save question').click(); await wait(200);`);
    const list = await js(`return [...document.querySelectorAll('.custom-q-row')].map(r => r.innerText.replace(/\\n/g, ' '))`);
    check(`Saved: listed as Ready with its difficulty (${w})`, (() => { const r = list.find(t => /wind speed/.test(t)); return list.length === 2 && !!r && /Ready/.test(r) && /Difficult/.test(r) && /English only/.test(r); })(), list.join(' | '));
    await shot(`q5-my-questions-saved${tag}`); await record(`My questions saved ${w}`);
    // A draft without criteria can be kept, but never reaches the builder
    await js(`btn('.my-questions-head button', 'Add a question').click(); await wait(120); setVal(field('Question text'), 'Draft question without criteria yet.'); await wait(60); btn('.question-check button', 'Save as draft').click(); await wait(150);`);
    check(`An incomplete question can only be saved as a draft (${w})`, await js(`return /Draft/.test(btn('.custom-q-row', 'Draft question').innerText)`));
    // Use it in an assessment made only of your own questions
    await js(`btn('.tabs button', 'Create').click(); await wait(100); setVal(field('Unit'), 'weather'); await wait(100); btn('.builder-filters .chip-filter button', 'Yours').click(); await wait(80);`);
    const builder = await js(`const rows = [...document.querySelectorAll('.bank-row')]; const r = rows.find(r => /wind speed/.test(r.innerText)); return { n: rows.length, listed: !!r, level: r?.querySelector('select').value, badge: !!r?.querySelector('.source-badge.yours'), draft: rows.some(r => /Draft question/.test(r.innerText)) }`);
    check(`"Yours" lists the saved question with its badge and difficulty; the draft is not offered (${w})`, builder.n === 1 && builder.listed && builder.level === 'difficult' && builder.badge && !builder.draft, JSON.stringify(builder));
    await js(`btn('.bank-row', 'wind speed').querySelector('button').click(); await wait(100); setVal(field('Title'), 'Wind check'); await wait(80);`);
    const own = await js(`return { line: document.querySelector('.selected-panel p.muted').textContent, counts: [...document.querySelectorAll('.balance-count')].map(c => c.innerText), lang: [...document.querySelectorAll('.review-summary > div')].map(d => d.innerText.replace(/\\n/g, ' ')) }`);
    check(`Own-questions-only assessment: 1 question, 4 marks, English, counted as difficult, marked "yours" (${w})`, /^1 question · 4 marks · English/.test(own.line) && /^1 of/.test(own.counts[2]) && /English/.test(own.lang[1]) && /yours/.test(own.lang[2]), JSON.stringify(own));
    await shot(`q6-builder-with-own-question${tag}`, true); await record(`Builder own question ${w}`);
    await js(`btn('.builder-step .assign-student', 'Omar').querySelector('input').click(); await wait(60); btn('.builder-step .assign-panel .primary-button', 'Assign').click(); await wait(100); btn('.assign-confirm button', 'Yes, assign').click(); await wait(200);`);
    check(`It is assigned and saved as "Wind check" (${w})`, await js(`const d = JSON.parse(localStorage.getItem('${KEY}')); const t = d.templates.find(t => t.title === 'Wind check'); return !!t && t.language === 'en' && t.questionIds.length === 1 && d.assignments.some(a => a.templateId === t.id && a.studentId === 'omar')`));
    // Student: only English offered; the teacher question is in the paper
    await js(`await role('Student'); await go('My work'); [...document.querySelectorAll('.work-card')].find(c => /Weather/.test(c.innerText) && /1 question(?!s)/.test(c.innerText)).querySelector('.primary-button').click(); await wait(150);`);
    const up = await js(`return { langs: [...document.querySelector('#exam-language').options].map(o => o.value), hasQ: /wind speed/.test(document.querySelector('.confidence-input-list').innerText) }`);
    check(`Upload offers only English and includes the teacher question (${w})`, JSON.stringify(up.langs) === '["en"]' && up.hasQ, JSON.stringify(up));
    await js(`btn('.dialog-actions button', 'sample').click(); await wait(60); document.querySelectorAll('.confidence-input').forEach(g => g.querySelector('.face-option input').click()); await wait(80); btn('.dialog-actions button', 'Next').click(); await wait(80); btn('.dialog-actions button', 'Send to my teacher').click(); await wait(1300);`);
    await js(`await go('Get help'); const s = btn('.help-compose select', ''); setVal(s, [...s.options].find(o => /Wind check/.test(o.text)).value); await wait(120); [...document.querySelectorAll('.q-chip')].pop().click(); await wait(100);`);
    check(`Help page: no invented hints for a teacher question; "Ask my teacher" stays open (${w})`, await js(`return /no written hint/.test(document.querySelector('.help-ladder').innerText) && !!btn('.ladder-step button', 'Write to my teacher')`));
    // Teacher reviews it: graded with the teacher's own criteria, same approval rules
    await js(`await role('Teacher'); await go('Review submissions'); document.querySelector('.student-row').click(); await wait(250); for (const b of [...document.querySelectorAll('.qnav-item')].filter(b => /Question/.test(b.textContent))) { b.click(); await wait(120); if (/wind speed/.test(document.querySelector('#question-title')?.textContent ?? '')) break; } btn('details', 'Why the AI').open = true; await wait(80);`);
    const rev = await js(`return { prompt: document.querySelector('#question-title')?.textContent, ai: document.querySelector('.ai-hint')?.innerText, why: btn('details', 'Why the AI').innerText.replace(/\\n/g, ' ').slice(0, 900), publish: document.querySelector('.review-actions .primary-button').disabled }`);
    check(`Review: the teacher question is graded with its own criteria and still needs approval (${w})`, /wind speed/.test(rev.prompt ?? '') && /AI suggests\s+[0-4] \/ 4/.test(rev.ai ?? '') && /Names an anemometer|anemometer/.test(rev.why) && rev.publish, JSON.stringify(rev));
    await shot(`q7-review-own-question${tag}`, true); await record(`Review own question ${w}`);
    await js(`setVal(document.querySelector('#extraction-text'), 'An anemometer, it spins round.'); document.querySelector('#extraction-text').blur(); await wait(150); btn('.verification-actions .primary-button', 'verify').click(); await wait(150);`);
    const fixed = await js(`return document.querySelector('.ai-hint')?.innerText.split(String.fromCharCode(10)).join(' ')`);
    check(`After the teacher corrects the scanned text, the teacher criteria give 3 / 4 (${w})`, /3 \/ 4/.test(fixed ?? ''), fixed);
    await js(`await go('Create assessment'); btn('.tabs button', 'My questions').click(); await wait(100);`);
    check(`Once students have answered it, the question can only be duplicated, not edited (${w})`, await js(`return /Duplicate/.test(btn('.custom-q-row', 'wind speed').innerText)`));
  }
}
