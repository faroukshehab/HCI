// ---- Old suite s1 (rewritten for headless Chrome): grading, OCR edits, gaps/flags, upload recovery, notifications, visibility ----
if (FEATURES.includes("s1")) {
  const P = (n) => `S1 ${n}`;
  const T = (sel = 'main') => js(`return (document.querySelector(${JSON.stringify(sel)})?.innerText ?? '').replace(/\\n+/g, ' | ')`);
  const ai = () => js(`return document.querySelector('.ai-hint')?.innerText.replace(/\\s+/g, ' ')`);
  const bell = () => js(`return document.querySelector('.icon-button.notification span')?.textContent ?? '0'`);
  const stored = (id) => js(`return JSON.parse(localStorage.getItem('${KEY}')).submissions.find(s => s.id === ${JSON.stringify(id)})`);
  await size(1440, 900); await fresh();
  // A. insights labels
  await js(`await go('Learning insights'); openAll(); await wait(80);`);
  const ins = await T();
  check(P('insights use English topic names only'), !/Brüche|Pflanzen|Daten lesen|Samen|Wetter/.test(ins));
  const seedRow = await js(`const r = [...document.querySelectorAll('.insight-row')].find(x => /^Seed dispersal/.test(x.innerText)); return r ? r.innerText : ''`);
  check(P('no seed-dispersal pattern attributed to Omar'), !/Omar/.test(seedRow), seedRow.slice(0, 120));
  // B. Omar's review: recurrence, OCR loop, overrides, negation, full marks
  await js(`await go('Review submissions'); [...document.querySelectorAll('.student-row')].find(r => r.textContent.includes('Omar')).click(); await wait(250); btn('.qnav-item', 'Summary').click(); await wait(150); openAll(); await wait(60);`);
  const sum = await T('.summary-view');
  check(P('recurrence count is exact (2 earlier shared results)'), /Teacher-confirmed in 2 earlier shared results/.test(sum), (sum.match(/Teacher-confirmed in \d earlier/) || [''])[0]);
  check(P('only the supported gap is listed (no seed dispersal)'), !/Seed dispersal|Samenverbreitung/.test(await js(`return [...document.querySelectorAll('.summary-view .step-card')].find(c => /Learning gaps/.test(c.innerText))?.innerText ?? ''`)));
  await js(`btn('.qnav-item', 'Question 1').click(); await wait(150);`);
  check(P('OCR slip visible with an uncertainty hint'), await js(`return document.querySelector('#extraction-text').value === 'der Sfängel' && /Unsure about/.test(document.querySelector('.ocr-uncertain')?.innerText ?? '')`), await js(`return document.querySelector('#extraction-text').value`));
  const g0 = await ai();
  await js(`document.querySelector('#extraction-text').focus(); setVal(document.querySelector('#extraction-text'), 'der Stängel'); await wait(60); document.querySelector('#extraction-text').dispatchEvent(new FocusEvent('focusout', { bubbles: true })); await wait(150); btn('.qnav-item', 'Question 2').click(); await wait(150); btn('.qnav-item', 'Question 1').click(); await wait(150);`);
  check(P('edited OCR text survives switching questions'), await js(`return document.querySelector('#extraction-text').value === 'der Stängel'`));
  const g1 = await ai();
  check(P('AI suggestion re-run for the corrected text (0/4 → 1/4)'), /0 \/ 4/.test(g0) && /1 \/ 4/.test(g1), `${g0} → ${g1}`);
  check(P('teacher mark follows the AI while not overridden'), /AI draft · not approved yet/.test(await T('.mark-editor')) && (await stored('demo-omar-plants-review')).answers[0].teacherScore === 1);
  check(P('answer still unverified after auto-save'), /Not checked|to check/.test(await T('.qnav-item.active')));
  check(P('uncertainty hint cleared after correction'), await js(`return !document.querySelector('.ocr-uncertain')`));
  await js(`document.querySelectorAll('.mark-buttons button')[3].click(); await wait(100); document.querySelector('#extraction-text').focus(); setVal(document.querySelector('#extraction-text'), 'der Stängel und die Wurzel'); await wait(60); document.querySelector('#extraction-text').dispatchEvent(new FocusEvent('focusout', { bubbles: true })); await wait(150);`);
  const g2 = await ai();
  check(P('teacher override (3) kept when the AI suggestion changes (→ 2)'), /2 \/ 4/.test(g2) && /Approved by you|Changed by you/.test(await T('.mark-editor')) && (await stored('demo-omar-plants-review')).answers[0].teacherScore === 3, g2);
  await js(`btn('.qnav-item', 'Question 2').click(); await wait(150); document.querySelector('#extraction-text').focus(); setVal(document.querySelector('#extraction-text'), 'Bienen tragen keinen Pollen und es entstehen keine Samen.'); await wait(60); document.querySelector('#extraction-text').dispatchEvent(new FocusEvent('focusout', { bubbles: true })); await wait(150); btn('details', 'Why the AI').open = true; await wait(80);`);
  check(P('negated answer is explained as negated'), /negates an expected idea/.test(await T('.answer-review')));
  await js(`btn('.qnav-item', 'Question 4').click(); await wait(150); document.querySelector('#extraction-text').focus(); setVal(document.querySelector('#extraction-text'), 'Pflanzen brauchen Wasser, Sonnenlicht, Luft und Nährstoffe aus dem Boden.'); await wait(60); document.querySelector('#extraction-text').dispatchEvent(new FocusEvent('focusout', { bubbles: true })); await wait(150); btn('details', 'Why the AI').open = true; await wait(80);`);
  check(P('full-mark answer: 4/4 and "Nothing missing"'), /4 \/ 4/.test(await ai()) && /Nothing missing/.test(await T('.idea-list')));
  await js(`await go('Students'); await go('Review submissions'); [...document.querySelectorAll('.student-row')].find(r => r.textContent.includes('Omar')).click(); await wait(250);`);
  check(P('work kept after leaving the review'), await js(`return document.querySelector('#extraction-text').value === 'der Stängel und die Wurzel'`));
  // C. Lina: gap and flag follow the teacher mark
  await js(`await go('Review submissions'); [...document.querySelectorAll('.student-row')].find(r => r.textContent.includes('Lina') && /Fractions/.test(r.textContent)).click(); await wait(250); btn('.qnav-item', 'Question 2').click(); await wait(120); document.querySelector('#extraction-text').focus(); setVal(document.querySelector('#extraction-text'), '1/4 is bigger because 4 is bigger than 2.'); await wait(60); document.querySelector('#extraction-text').dispatchEvent(new FocusEvent('focusout', { bubbles: true })); await wait(150); btn('details', 'Why the AI').open = true; await wait(80);`);
  check(P('wrong fraction answer: AI 0/4 with a misconception note'), /0 \/ 4/.test(await ai()) && /misconception/i.test(await T('.answer-review')));
  await js(`document.querySelectorAll('.mark-buttons button')[4].click(); await wait(120); btn('.qnav-item', 'Summary').click(); await wait(150);`);
  const r2 = await T('.summary-view');
  check(P('raising the mark withdraws the gap and its pending flag'), /No gaps suggested/.test(r2) && /No flags were raised/.test(r2), r2.slice(0, 200));
  await js(`btn('.qnav-item', 'Question 2').click(); await wait(120); document.querySelectorAll('.mark-buttons button')[0].click(); await wait(120); btn('.qnav-item', 'Summary').click(); await wait(150);`);
  check(P('lowering it again restores a pending gap decision'), /Comparing fractions/.test(await T('.summary-view')) && /Decide learning gaps \| 1 left/.test(await T('.publish-checklist')));
  // D. Upload, reload while it is being read
  await js(`await role('Student'); await go('My work'); btn('.work-card', 'Fractions').querySelector('.primary-button').click(); await wait(150); btn('.upload-dialog button', 'sample').click(); await wait(60); document.querySelectorAll('.confidence-input').forEach(g => g.querySelectorAll('.face-option input')[1].click()); await wait(60); btn('.dialog-actions button', 'Next').click(); await wait(60); btn('.dialog-actions button', 'Send to my teacher').click(); await wait(80);`);
  await js(`location.reload()`).catch(() => {}); await sleep(1500); await js(helpers);
  check(P('upload no longer stuck after a reload while it was being read'), /waiting for your teacher/.test(await T('[aria-labelledby="sent-title"] .work-list')), (await T('[aria-labelledby="sent-title"] .work-list')).slice(0, 160));
  const up = await js(`return JSON.parse(localStorage.getItem('${KEY}')).submissions.find(s => s.id.startsWith('upload-'))`);
  check(P('recovered upload has answers, OCR text and a grade'), up.status === 'needs_review' && up.answers.length >= 4 && up.answers.every(a => a.extractedText && a.aiRationale));
  // E. Publish it properly; notifications per role
  await js(`await role('Teacher'); await go('Review submissions'); document.querySelector('.student-row').click(); await wait(250);
    for (const b of [...document.querySelectorAll('.qnav-item')].filter(b => /Question/.test(b.textContent))) { b.click(); await wait(100); btn('.verification-actions .primary-button', 'verify').click(); await wait(100); }
    btn('.qnav-item', 'Summary').click(); await wait(120); [...document.querySelectorAll('.decision-actions button')].filter(b => /Confirm/.test(b.textContent)).forEach(b => b.click()); await wait(150);`);
  check(P('publish enabled only after all checks'), await js(`return !document.querySelector('.review-actions .primary-button').disabled`));
  await js(`document.querySelector('.review-actions .primary-button').click(); await wait(120); btn('.dialog-actions button', 'Share results').click(); await wait(200);`);
  await js(`await role('Parent'); document.querySelector('.icon-button.notification').click(); await wait(100); document.querySelector('.notification-item').click(); await wait(150);`);
  await js(`await role('Student');`);
  check(P("parent opening a result does not clear the student's notice (badge = 1 result + 3 unread demo notifications)"), (await bell()) === '4');
  await js(`await role('Parent');`); check(P('parent notice stays cleared for the parent'), (await bell()) === '0');
  // F. Help request, teacher reply and the reply notification
  await js(`await role('Student'); await go('Get help'); const s = btn('.help-compose select', ''); setVal(s, [...s.options].find(o => /Weather/.test(o.text)).value); await wait(120); btn('.q-chip', 'Q2').click(); await wait(100); btn('.ladder-step button', 'Ask my teacher').click(); await wait(80); setVal(field('What feels confusing'), 'Where does the yellow dust go?'); await wait(60); btn('.ask-teacher-form button', 'Send to my teacher').click(); await wait(150);`);
  check(P('the teacher request shows as waiting'), /Waiting for your teacher/.test(await T('.teacher-note')));
  await js(`await role('Teacher');`);
  const tb = await bell(); const listed = await js(`document.querySelector('.icon-button.notification').click(); await wait(100); return { n: document.querySelectorAll('.notification-item').length, head: document.querySelector('.notification-heading strong')?.innerText ?? '', more: document.querySelector('.notification-more')?.innerText ?? '' }`);
  // Design B (M11): the badge counts all waiting work; when the list is shorter it says "Showing n of N".
  check(P('teacher bell count equals all waiting work, and a shorter list says so'), listed.head.includes(`(${tb})`) && (String(listed.n) === tb || listed.more.includes(`Showing ${listed.n} of ${tb}`)), `${tb} vs ${JSON.stringify(listed)}`);
  await js(`[...document.querySelectorAll('.notification-item')].find(n => /asked for help/.test(n.innerText)).click(); await wait(150);`);
  check(P('help notification opens Help requests'), /Help requests/.test(await T('main h1')));
  await js(`const it = btn('.help-inbox-item', 'yellow dust'); setVal(it.querySelector('textarea'), 'The yellow dust is pollen. Read page 12 again.'); await wait(60); it.querySelector('.help-reply-form .primary-button').click(); await wait(150);`);
  await js(`await role('Student');`);
  check(P('student is notified of the reply'), Number(await bell()) >= 1);
  await js(`document.querySelector('.icon-button.notification').click(); await wait(100); [...document.querySelectorAll('.notification-item')].find(n => /replied/.test(n.innerText)).click(); await wait(200);`);
  const visibleReply = await js(`return /yellow dust is pollen/.test(document.querySelector('main').innerText)`);
  check(P('reply notification opens Get help with the reply visible'), visibleReply, await js(`return location.hash`));
  check(P('reply notice cleared once read (result notice + 3 unread demo notifications remain)'), (await bell()) === '4');
  // G. Visibility
  await js(`await go('My results'); openAll();`);
  const prog = await T();
  check(P('unpublished Omar review never visible to the student'), !/Sfängel|der Stängel und die Wurzel/.test(prog));
  await js(`await role('Parent'); await go('Practise at home');`);
  check(P('parent topics never list seed dispersal'), !/Seed dispersal/.test(await T()));
  await js(`await role('Teacher')`);
}
