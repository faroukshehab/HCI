// ---- Ask for Help ladder ----
if (FEATURES.includes("help")) {
  for (const [w, h] of [[1440, 900], [1280, 800]]) {
    const tag = w === 1440 ? "" : "-1280";
    await size(w, h); await fresh();
    const pick = (label, exact = false) => `const s = btn('.help-compose select', ''); s.value = [...s.options].find(o => ${exact} ? o.text === '${label}' : o.text.includes('${label}')).value; s.dispatchEvent(new Event('change', { bubbles: true })); await wait(120);`;
    await js(`await role('Student'); await go('Get help'); ${pick('Fractions')} btn('.q-chip', 'Q2').click(); await wait(120);`);
    const climbed = await js(`return [...document.querySelectorAll('.ladder-step')].map(l => l.className.replace('ladder-step', '').trim() || 'open')`);
    check(`Demo: Omar's comparing-fractions ladder shows every step used (${w})`, climbed.slice(0, 3).every(c => c.includes('used')), climbed.join(','));
    await shot(`h1-student-ladder-climbed${tag}`, true); await record(`Student help climbed ${w}`, { scan: true });
    await js(`btn('.q-chip', 'Q1').click(); await wait(120);`);
    check(`New question: only the small hint can be opened (${w})`, await js(`return !!btn('.ladder-step button', 'small hint') && ![...document.querySelectorAll('.ladder-step button')].some(b => /bigger hint|an example/.test(b.textContent))`));
    await js(`btn('.ladder-step button', 'small hint').click(); await wait(150);`);
    const hint = await js(`return document.querySelector('.ladder-step.used .help-response')?.innerText`);
    check(`Small hint appears and asks "Did this help?" (${w})`, !!hint && await js(`return !!document.querySelector('.did-help')`), hint);
    await js(`btn('.did-help button', 'Not yet').click(); await wait(120);`);
    check(`"Not yet" points to the bigger hint, which is now open (${w})`, await js(`return /bigger hint below/.test(document.querySelector('.did-help-answer').innerText) && !!btn('.ladder-step button', 'bigger hint')`));
    await js(`btn('.ladder-step button', 'bigger hint').click(); await wait(150);`); check(`The small hint's note still points to the bigger hint after it is used (${w})`, await js(`return /bigger hint below/.test(document.querySelector('.did-help-answer').innerText)`)); 
    check(`After the bigger hint, the example opens (${w})`, await js(`return !!btn('.ladder-step button', 'an example')`));
    await js(`document.querySelector('details.self-check').open = true; await wait(80);`);
    check(`"Check your answer" list is shown for the question in English (${w})`, await js(`return document.querySelectorAll('.self-check li').length >= 2 && /Did you/.test(document.querySelector('.self-check').innerText)`));
    await shot(`h2-student-ladder-progress${tag}`, true); await record(`Student help progress ${w}`, { scan: true });
    await js(`setVal(btn('.help-compose label.field', 'Language').querySelector('select'), 'de'); await wait(120); document.querySelector('details.self-check').open = true; await wait(60);`);
    check(`The same list in German when German is chosen (${w})`, await js(`return /Hast du/.test(document.querySelector('.self-check').innerText)`));
    await js(`setVal(btn('.help-compose label.field', 'Language').querySelector('select'), 'en'); await wait(120);`);
    await js(`btn('.ladder-step button', 'Ask my teacher').click(); await wait(100); const [tried, msg] = document.querySelectorAll('.ask-teacher-form textarea'); const set = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set; set.call(tried, 'I coloured 3 parts of a circle.'); tried.dispatchEvent(new Event('input', { bubbles: true })); set.call(msg, 'Which number is the whole?'); msg.dispatchEvent(new Event('input', { bubbles: true })); await wait(60); btn('.ask-teacher-form button', 'Send to my teacher').click(); await wait(150);`);
    check(`Asking the teacher shows "Waiting for your teacher" (${w})`, await js(`return /Waiting for your teacher/.test(document.querySelector('.teacher-note')?.innerText ?? '')`));
    // Teacher side
    await js(`await role('Teacher'); await go('Help requests');`);
    const item = await js(`const it = btn('.help-inbox-item', 'Which number is the whole'); return { ladder: it.querySelector('.help-ladder-used')?.innerText.replace(/\\n/g, ' '), tried: it.querySelector('.help-tried')?.innerText.replace(/\\n/g, ' ') }`);
    check(`Teacher sees the help the student used and what they tried (${w})`, /Small hint/.test(item.ladder ?? '') && /didn’t help/.test(item.ladder ?? '') && /Bigger hint/.test(item.ladder ?? '') && /coloured 3 parts/.test(item.tried ?? ''), JSON.stringify(item));
    await js(`const it = btn('.help-inbox-item', 'Which number is the whole'); btn('.quick-replies button', 'drawing').click(); await wait(80);`);
    check(`A reply starter fills the reply box (${w})`, await js(`return /Try drawing it first/.test(btn('.help-inbox-item', 'Which number is the whole').querySelector('textarea').value)`));
    await shot(`h3-teacher-help-request${tag}`, true); await record(`Teacher help requests ${w}`);
    await js(`btn('.help-inbox-item', 'Which number is the whole').querySelector('.help-reply-form .primary-button').click(); await wait(150);`);
    // Review page shows help used (context only)
    await js(`await go('Review submissions'); [...document.querySelectorAll('.student-row')].find(r => r.textContent.includes('Omar')).click(); await wait(250);`);
    const reviewHelp = await js(`btn('details', 'Confidence and help used').open = true; await wait(80); return document.querySelector('.signal-row')?.innerText.replace(/\\n/g, ' ')`);
    check(`Review: the Mark step shows the help used on that question (${w})`, /Help used: Small hint \(helped\)/.test(reviewHelp ?? ''), reviewHelp);
    await js(`await go('Learning insights'); btn('.tabs button', 'Help asked').click(); await wait(120);`);
    check(`Insights lists questions students asked help with (${w})`, await js(`return /Which is larger, 1\\/2 or 1\\/4/.test(document.querySelector('main .list')?.innerText ?? '')`));
    await shot(`h4-teacher-insights-help${tag}`, true); await record(`Insights help ${w}`);
    // Teacher turns hints off for a new assignment
    await js(`await go('Create assessment'); btn('.tabs button', 'Drafts').click(); await wait(100); btn('.saved-template', 'Fraction foundations').querySelector('.saved-template-actions .primary-button').click(); await wait(120); btn('.assign-student', 'Omar').querySelector('input').click(); document.querySelectorAll('.help-allowed input')[0].click(); await wait(80); btn('.assign-panel .primary-button', 'Assign').click(); await wait(100); btn('.assign-confirm button', 'Yes, assign').click(); await wait(150);`);
    await js(`await role('Student'); await go('Get help'); ${pick('Fraction foundations')}`);
    const off = await js(`return [...document.querySelectorAll('.ladder-step')].map(l => (l.className.includes('off') ? 'off' : 'on') + ':' + l.querySelector('strong').textContent)`);
    check(`Hints turned off by the teacher are shown as off; the example opens first (${w})`, off[0].startsWith('off') && off[1].startsWith('off') && await js(`return !!btn('.ladder-step button', 'an example')`), off.join(', '));
    await shot(`h5-student-hints-off${tag}`, true);
    // Teacher reply arrives for the student
    report.studentReplyTop = await js(`${pick('Math: Fractions in Everyday Life', true)} btn('.q-chip', 'Q1').click(); await wait(120); return document.querySelector('.teacher-note')?.innerText.replace(/\\n/g, ' ')`);
    check(`Student sees the teacher's reply on the ladder (${w})`, /Your teacher replied/.test(report.studentReplyTop ?? '') && /Try drawing it first/.test(report.studentReplyTop ?? ''), report.studentReplyTop);
    await js(`await role('Parent')`);
    for (const p of pages.Parent) { await js(`await go('${p}')`); const f = await js(`return ${parentForbidden}`); check(`Parent "${p}" shows no help use (${w})`, !f, f ?? ""); }
    await js(`await role('Teacher')`);
  }
}
