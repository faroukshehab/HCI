// ---- The four predefined demo notifications for the demo student ----
if (FEATURES.includes("demonotes")) {
  const D = `window.entry = (t) => [...document.querySelectorAll('.notification-entry')].find(e => e.innerText.includes(t)); window.openBell = async () => { document.querySelector('.notification').click(); await wait(150); };`;
  const reload = async () => { await js(`location.reload()`).catch(() => {}); await sleep(1300); await js(helpers); await js(D); };
  for (const [w, h] of [[1440, 900], [1280, 800], [390, 844]]) {
    const tag = w === 1440 ? "" : `-${w}`;
    await size(w, h); await fresh(); await js(D);
    await js(`await role('Student'); await openBell();`);
    const st = await js(`const titles = ["New assessment result!", "Let's practise fractions!", "A little tip for you!", "Your teacher is here to help!"]; return { badge: document.querySelector('.notification span')?.innerText, unreadEntries: document.querySelectorAll('.notification-entry.is-unread').length, found: titles.map(t => { const e = entry(t); return e ? (e.classList.contains('is-unread') ? 'U' : 'R') + ':' + e.innerText.replace(/\\n/g, ' ') : null; }) }`);
    report.demoNotes = st;
    check(`Student dashboard: all four demo notifications are there straight away, labelled as demo examples (${w})`, st.found.every(Boolean) && st.found.every(t => /Demo example/.test(t)), JSON.stringify(st.found));
    check(`Types, grade and actions are shown (${w})`, /Grade/.test(st.found[0]) && /72%/.test(st.found[0]) && /Open Results/.test(st.found[0]) && /Learning Recommendation/.test(st.found[1]) && /Practise Fractions/.test(st.found[1]) && /Teacher Feedback/.test(st.found[2]) && /Incorrect comparison of fractions/.test(st.found[2]) && /Review Fractions/.test(st.found[2]) && /Additional Support/.test(st.found[3]) && /Get Help/.test(st.found[3]));
    check(`Three unread, one read; the badge shows the unread count (${w})`, st.found.filter(t => t.startsWith('U')).length === 3 && st.found[2].startsWith('R') && +st.badge === st.unreadEntries && st.unreadEntries >= 3, JSON.stringify({ badge: st.badge, unread: st.unreadEntries }));
    await shot(`d1-demo-notifications${tag}`); await record(`Demo notifications ${w}`);
    await js(`entry('New assessment result!').querySelector('.notification-item').click(); await wait(250);`);
    const dr = await js(`return { hash: location.hash, h2: [...document.querySelectorAll('main h2')].map(h => h.innerText), note: document.querySelector('.demo-note')?.innerText ?? '', text: document.querySelector('main').innerText }`);
    check(`"Open Results" opens the 72% demo result: grade, weakness, recurring error and support in separate sections, marked as a demo (${w})`, dr.hash === '#/student/results/demo-result-fractions' && dr.h2.some(t => /Something to work on: Fractions/.test(t)) && dr.h2.some(t => /A mistake that came back: Incorrect comparison of fractions/.test(t)) && dr.h2.some(t => /Extra help for you/.test(t)) && /Requires additional support in fractions/.test(dr.text) && /Your grade: 72%/.test(dr.text) && /18 \/ 25 marks/.test(dr.text) && /comes with the demo/.test(dr.note) && /wasn’t made from a paper you uploaded/.test(dr.note) && /Let’s keep practising/.test(dr.text), JSON.stringify(dr.h2));
    await shot(`d2-demo-result${tag}`, true); await record(`Demo result ${w}`, { scan: true });
    await js(`btn('.demo-section button', 'Practise fractions').click(); await wait(300);`);
    check(`"Practise fractions" on the result opens Get help on comparing fractions (${w})`, await js(`return location.hash === '#/student/help' && /1\\/2 or 1\\/4/.test(document.querySelector('main').innerText)`));
    await js(`await go('My results');`);
    check(`My results lists the 72% fractions result with Omar’s other results and in the progress chart (${w})`, await js(`const cards = [...document.querySelectorAll('.work-list .result-link')]; const c = cards.find(x => /Fractions/.test(x.innerText) && /72/.test(x.innerText)); const chart = document.querySelector('.growth-bars')?.getAttribute('aria-label') ?? ''; return !!c && cards.length >= 5 && /72%/.test(chart)`), await js(`return document.querySelector('.growth-bars')?.getAttribute('aria-label')`));
    await js(`[...document.querySelectorAll('.work-list .result-link')].find(x => /72/.test(x.innerText)).click(); await wait(200);`); await reload();
    check(`After a refresh the demo result is still shown at its address (${w})`, await js(`return location.hash === '#/student/results/demo-result-fractions' && /Something to work on: Fractions/.test(document.querySelector('main').innerText) && /72/.test(document.querySelector('.result-summary').innerText)`));
    await js(`await openBell(); entry("Let's practise fractions!").querySelector('.notification-item').click(); await wait(300);`);
    const pr = await js(`const sel = [...document.querySelectorAll('.help-compose select')].map(s => s.selectedOptions[0]?.text ?? ''); return { hash: location.hash, sel, page: document.querySelector('main').innerText.slice(0, 600) }`);
    check(`"Practise Fractions" opens Get help on the fractions assessment and the comparing-fractions question (${w})`, pr.hash === '#/student/help' && pr.sel.some(t => /Fractions/.test(t)) && /larger, 1\/2 or 1\/4|1\/2 or 1\/4/.test(pr.page), JSON.stringify(pr.sel));
    await js(`await openBell(); entry('A little tip for you!').querySelector('.notification-item').click(); await wait(300);`);
    check(`"Review Fractions" opens Omar’s shared fractions result (${w})`, await js(`return location.hash === '#/student/results/demo-omar-fractions' && /Fractions/.test(document.querySelector('h1').innerText)`));
    await js(`await openBell(); entry('Your teacher is here to help!').querySelector('.notification-item').click(); await wait(300);`);
    check(`"Get Help" opens Get help (${w})`, await js(`return location.hash === '#/student/help'`));
    await reload(); await js(`await openBell();`);
    check(`After a refresh all four are still listed and now read; no duplicates (${w})`, await js(`const titles = ["New assessment result!", "Let's practise fractions!", "A little tip for you!", "Your teacher is here to help!"]; return titles.every(t => [...document.querySelectorAll('.notification-entry')].filter(e => e.innerText.includes(t)).length === 1 && entry(t).classList.contains('is-read'))`));
    await js(`await openBell(); await role('Parent'); await openBell();`);
    check(`The parent and the teacher don’t get them (${w})`, await js(`const p = document.querySelector('.notification-panel')?.innerText ?? ''; return !/practise fractions|little tip|here to help/i.test(p)`) && await js(`await openBell(); await wait(200); await role('Teacher'); await go('Students'); btn('.student-link', 'Omar').click(); await wait(200); btn('details', 'Send Omar a message').open = true; await wait(80); return !/little tip|here to help/i.test(document.querySelector('.send-form').innerText)`));
  }
  await size(1440, 900);
}
