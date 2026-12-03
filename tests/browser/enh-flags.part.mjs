// ---- Flagged students, Learning insights, profile support: actions, persistence after refresh, consistency, privacy ----
if (FEATURES.includes("flags")) {
  const F = `
    window.storeData = () => JSON.parse(localStorage.getItem('${KEY}'));
    window.caseOf = (id) => (storeData().supportCases || []).find(c => c.studentId === id);
    window.toastText = () => document.querySelector('.toast')?.innerText ?? '';
    window.caseStatus = () => document.querySelector('.flag-case .case-status')?.innerText.replace(/\\n/g, ' ') ?? '';
    window.flagRow = (name) => btn('.flag-row', name);
  `;
  const reload = async () => { await js(`location.reload()`).catch(() => {}); await sleep(1300); await js(helpers); await js(F); };
  for (const [w, h] of [[1440, 900], [1280, 800]]) {
    const tag = w === 1440 ? "" : "-1280";
    await size(w, h); await fresh(); await js(F);
    // Home and sidebar
    const home = await js(`return { card: btn('.shortcut', 'Flagged students').innerText.replace(/\\n/g, ' '), nav: !!btn('.nav-item', 'Flagged students') }`);
    check(`Home shows a Flagged students card with priorities; the sidebar has the page (${w})`, home.nav && /2 high priority/.test(home.card), home.card);
    // List
    await js(`await go('Flagged students')`);
    const list = await js(`return { tiles: [...document.querySelectorAll('.support-summary > span')].map(d => d.innerText.replace(/\\n/g, ' ')), rows: [...document.querySelectorAll('.flag-row')].map(r => r.innerText.replace(/\\n/g, ' ')), waiting: [...document.querySelectorAll('#waiting-title ~ ul .list-row')].map(r => r.innerText.replace(/\\n/g, ' ')), isolated: btn('details', 'One low result').innerText }`);
    report.flagList = list;
    check(`Tiles: 2 high priority (Tarek, and Omar after the 72% fractions result) (${w})`, /^2 high priority/.test(list.tiles[0]) && /^0 need attention/.test(list.tiles[1]), list.tiles.join(' | '));
    check(`Ordered by priority and strength of evidence: both High priority, each with reason, average and status (${w})`, list.rows.length === 2 && list.rows.every(r => /High priority/.test(r) && /Support given/.test(r)) && list.rows.some(r => /Tarek/.test(r) && /38%/.test(r)) && list.rows.some(r => /Omar/.test(r) && /84%/.test(r) && /comparing fractions/i.test(r)), list.rows.join(' || '));
    check(`Work waiting for review is shown separately and not counted (Youssef could become High priority) (${w})`, list.waiting.some(r => /Youssef/.test(r) && /not shared/.test(r) && /High priority/.test(r)) && !list.rows.some(r => /Youssef/.test(r)));
    check(`One low result is listed as "not flagged", never as a flag (${w})`, /One low result, not flagged/.test(list.isolated) && !list.rows.some(r => /Yassin|Hana/.test(r)));
    await shot(`g1-flagged-list${tag}`, true); await record(`Flagged list ${w}`);
    // Consistency across pages
    const avgs = {};
    await js(`await go('Students')`);
    avgs.students = await js(`return Object.fromEntries(['Tarek', 'Omar'].map(n => [n, btn('.student-table-row', n).querySelectorAll('[role=cell]')[2].innerText]))`);
    await js(`await go('Learning insights'); btn('.tabs button', 'Students').click(); await wait(100);`);
    avgs.insights = await js(`return Object.fromEntries(['Tarek', 'Omar'].map(n => [n, btn('.student-insight-row', n).querySelector('.flag-row-score').firstChild.textContent]))`);
    avgs.insightPills = await js(`return Object.fromEntries(['Tarek', 'Omar'].map(n => [n, btn('.student-insight-row', n).querySelector('.flag-pills').innerText.replace(/\\n/g, ' ')]))`);
    await js(`await go('Students'); btn('.student-link', 'Tarek').click(); await wait(150);`);
    avgs.profile = await js(`return { avg: document.querySelectorAll('.profile-facts strong')[1].innerText, support: document.querySelector('.profile-support .case-status').innerText.replace(/\\n/g, ' ') }`);
    check(`Same average and flag for Tarek on Flagged students, Students, Learning insights and the profile (${w})`, avgs.students.Tarek === '38%' && avgs.insights.Tarek === '38%' && avgs.profile.avg === '38%' && /High priority/.test(avgs.profile.support) && /High priority/.test(avgs.insightPills.Tarek) && /Support given/.test(avgs.insightPills.Tarek), JSON.stringify(avgs));
    check(`Omar: same 84% and "High priority" everywhere, despite the good average (weak topics, not the average) (${w})`, avgs.students.Omar === '84%' && avgs.insights.Omar === '84%' && /High priority/.test(avgs.insightPills.Omar), JSON.stringify(avgs));
    await shot(`g2-profile-support${tag}`, true); await record(`Profile support ${w}`);
    // Open the case from the profile
    await js(`btn('.profile-support button', 'Open in Flagged students').click(); await wait(200);`);
    const tcase = await js(`return { hash: location.hash, status: caseStatus(), outcome: document.querySelector('.outcome-list')?.innerText.replace(/\\n/g, ' '), demo: document.querySelectorAll('.flag-case .demo-tag').length, crumbs: document.querySelector('.crumbs, nav[aria-label=Breadcrumb]')?.innerText ?? '' }`);
    check(`"Open in Flagged students" opens Tarek’s page with its own address (${w})`, tcase.hash === '#/teacher/flagged/tarek' && /High priority/.test(tcase.status) && /Support given/.test(tcase.status), JSON.stringify(tcase));
    check(`Simulated demo records are labelled "Simulated demo" and make no claim of improvement (${w})`, tcase.demo >= 2 && /Simulated demo record/.test(tcase.outcome) && /Not enough evidence yet/.test(tcase.outcome), tcase.outcome);
    await shot(`g3-case-tarek${tag}`, true); await record(`Flag case ${w}`, { openAll: true });
    // Review answers from the evidence
    await js(`const d = [...document.querySelectorAll('.signal-list details')].find(x => /Repeated incomplete/.test(x.innerText)); d.open = true; await wait(80); d.querySelector('.evidence-list button').click(); await wait(300);`);
    const rv = await js(`return { hash: location.hash, title: document.querySelector('#question-title')?.textContent ?? '' }`);
    check(`"Review answer" opens that answer in the review (${w})`, rv.hash.startsWith('#/teacher/review/') && rv.title.length > 5, JSON.stringify(rv));
    await js(`history.back(); await wait(300);`);
    check(`Back returns to the student’s flag page (${w})`, await js(`return location.hash === '#/teacher/flagged/tarek' && !!document.querySelector('.flag-case')`));
    // Dismiss with reason (validation, persistence, reopen)
    await js(`btn('.decision-actions button', 'Dismiss with reason').click(); await wait(80); btn('.decision-form button', 'Dismiss flag').click(); await wait(80);`);
    check(`Dismissing needs a reason (${w})`, await js(`return /Give a reason/.test(document.querySelector('.field-error')?.innerText ?? '') && caseOf('tarek').decision === 'confirmed'`));
    await js(`setVal(document.querySelector('.decision-form textarea'), 'Was ill during both tests.'); await wait(60); btn('.decision-form button', 'Dismiss flag').click(); await wait(150);`);
    check(`Dismissed with the reason; the toast says it comes back only with new evidence (${w})`, await js(`return /Dismissed/.test(caseStatus()) && /new evidence/.test(toastText()) && caseOf('tarek').decision === 'dismissed' && caseOf('tarek').reason === 'Was ill during both tests.'`));
    await reload();
    const afterDismiss = await js(`return { page: !!document.querySelector('.flag-case'), status: caseStatus(), reason: document.querySelector('.decision-card')?.innerText ?? '' }`);
    check(`After a refresh: still Dismissed, with the reason shown (${w})`, afterDismiss.page && /Dismissed/.test(afterDismiss.status) && /Was ill during both tests/.test(afterDismiss.reason), JSON.stringify(afterDismiss));
    await js(`await go('Flagged students');`);
    check(`A dismissed flag leaves the Open list and appears under Dismissed (${w})`, await js(`const open = [...document.querySelectorAll('.flag-row')].map(r => r.innerText); btn('.flag-filter button', 'Dismissed').click(); await wait(80); const dis = [...document.querySelectorAll('.flag-row')].map(r => r.innerText); return !open.some(t => /Tarek/.test(t)) && dis.some(t => /Tarek/.test(t))`));
    await js(`flagRow('Tarek').click(); await wait(150); btn('.decision-actions button', 'Reopen flag').click(); await wait(150);`);
    check(`"Reopen flag" brings it back (${w})`, await js(`return /High priority/.test(caseStatus()) && !/Dismissed/.test(caseStatus()) && caseOf('tarek').decision === undefined && caseOf('tarek').history.map(h => h.decision).join() === 'confirmed,dismissed,reopened'`));
    // Omar: confirm, note, record support, resolve
    await js(`await go('Flagged students'); flagRow('Omar').click(); await wait(150);`);
    await js(`btn('.decision-actions button', 'Confirm flag').click(); await wait(150);`);
    check(`Confirm flag records the teacher’s decision (${w})`, await js(`return caseOf('omar').decision === 'confirmed' && /confirmed/i.test(toastText()) && !btn('.decision-actions button', 'Dismiss') .disabled && ![...document.querySelectorAll('.decision-actions button')].some(b => /Confirm flag/.test(b.innerText))`));
    await js(`setVal(field('Add a note'), 'Talked with Omar’s parents about plant words.'); await wait(60); btn('.note-form button', 'Save note').click(); await wait(150);`);
    check(`Add note saves it, teacher-only (${w})`, await js(`return /Talked with Omar/.test(document.querySelector('[aria-labelledby=notes-title]').innerText) && caseOf('omar').notes.some(n => /Talked with Omar/.test(n.text) && !n.demo)`));
    await js(`btn('.decision-actions button', 'Record support').click(); await wait(100); btn('.decision-form button', 'Save support').click(); await wait(80);`);
    check(`Record support needs a description (${w})`, await js(`return /Describe the support/.test(document.querySelector('.field-error')?.innerText ?? '')`));
    await js(`const f = document.getElementById('support-form'); setVal(field('Support', f), 'reteach'); setVal(field('Topic', f), 'plant-vocabulary'); setVal(field('Date', f), '2026-11-12'); setVal(field('What you did', f), 'Re-taught plant parts with real plants in class.'); await wait(80); btn('.decision-form button', 'Save support').click(); await wait(200);`);
    const sup = await js(`const c = caseOf('omar'); return { n: c.actions.length, last: c.actions[c.actions.length - 1], list: document.querySelector('.outcome-list').innerText.replace(/\\n/g, ' ') }`);
    check(`Record support saves it; with no shared result since, it says "Not enough evidence yet" (${w})`, sup.n === 2 && sup.last.kind === 'reteach' && sup.last.topicKey === 'plant-vocabulary' && !sup.last.demo && /Re-taught the concept · Plant vocabulary/.test(sup.list) && /Not enough evidence yet/.test(sup.list), JSON.stringify(sup));
    // Recommendation → prefilled support form
    await js(`const b = [...document.querySelectorAll('.recommendation-list button')].find(x => /Record as support/.test(x.innerText)); b.click(); await wait(120);`);
    check(`"Record as support" on a suggestion fills in the support form (${w})`, await js(`const f = document.getElementById('support-form'); return !!f && field('What you did', f).value.length > 5`));
    await js(`btn('#support-form button', 'Cancel').click(); await wait(60);`);
    await reload();
    const omarAfter = await js(`return { status: caseStatus(), notes: document.querySelector('[aria-labelledby=notes-title]').innerText, outcomes: document.querySelectorAll('.outcome-list > li').length, history: caseOf('omar').history.map(h => h.decision).join() }`);
    check(`After a refresh: Omar’s confirmation, note and support are all still there (${w})`, /Talked with Omar/.test(omarAfter.notes) && omarAfter.outcomes === 2 && omarAfter.history === 'confirmed', JSON.stringify(omarAfter));
    await js(`btn('.decision-actions button', 'Resolve').click(); await wait(100);`);
    check(`Resolve warns when the evidence still shows a concern (${w})`, await js(`return /still shows a concern/.test(document.querySelector('.decision-form').innerText)`));
    await js(`setVal(document.querySelector('.decision-form textarea'), 'Knows the plant parts in class now.'); await wait(60); btn('.decision-form button', 'Resolve flag').click(); await wait(150);`);
    await reload();
    check(`Resolve: status Resolved, kept after a refresh (${w})`, await js(`return /Resolved/.test(caseStatus()) && caseOf('omar').decision === 'resolved'`));
    await shot(`g4-case-omar-resolved${tag}`, true);
    // Assign practice from a flag
    await js(`await go('Flagged students'); flagRow('Tarek').click(); await wait(150); btn('.decision-actions button', 'Assign practice').click(); await wait(250);`);
    const pr = await js(`return { title: field('Title').value, unit: field('Unit').value, obj: [...document.querySelectorAll('.builder-step fieldset .chip-filter button.selected')].map(b => b.innerText), note: document.querySelector('.pattern-note')?.innerText ?? '', rows: document.querySelectorAll('.bank-row').length }`);
    check(`"Assign practice" opens Create set up for the topic: title, unit, objective, note (${w})`, /^Practice: /.test(pr.title) && pr.unit === 'fractions' && pr.obj.length === 2 && /Tarek/.test(pr.note) && pr.rows >= 1, JSON.stringify(pr));
    await js(`document.querySelector('.bank-row button').click(); await wait(150);`);
    check(`…and Tarek is preselected in the assign panel (${w})`, await js(`const t = btn('.builder-step .assign-student', 'Tarek').querySelector('input'); return t.checked && !t.disabled && /Assign to 1 student/.test(btn('.builder-step .assign-panel .primary-button', 'Assign').innerText)`));
    await shot(`g5-assign-practice${tag}`, true);
    // Learning insights: overview → topic → action
    // Design B (M28): leaving the unsaved practice assessment (a question was added) asks first; choose "Leave anyway".
    await js(`[...document.querySelectorAll('.nav-item')].find(b => b.textContent.includes('Learning insights')).click(); await wait(200); const leave = [...document.querySelectorAll('.confirm-dialog button')].find(b => /Leave anyway/.test(b.textContent)); if (leave) { leave.click(); await wait(250); }`);
    await js(`await go('Learning insights')`);
    const ov = await js(`return { line: document.querySelector('.glance-line')?.innerText ?? '', tiles: [...document.querySelectorAll('.glance-tiles > div')].map(d => d.innerText.replace(/\\n/g, ' ')), groups: [...document.querySelectorAll('.insight-overview > section > h2, .insight-overview .group-head h2')].map(h => h.innerText), focus: document.querySelectorAll('.focus-table tbody tr').length, who: document.querySelectorAll('.insight-group .list-row').length }`);
    check(`Overview has the five sections: class performance, common learning gaps, recurring mistakes, students requiring attention, recommended teaching actions (${w})`, /students have shared results/.test(ov.line) && /class average/.test(ov.line) && /improving/.test(ov.line) && /may need support/.test(ov.line) && ov.tiles.length === 4 && /Students analysed/.test(ov.tiles[0]) && /Class average [0-9]+%/.test(ov.tiles[1]) && /Improving/.test(ov.tiles[2]) && /May need support/.test(ov.tiles[3]) && JSON.stringify(ov.groups) === JSON.stringify(['Class performance overview', 'Common learning gaps', 'Recurring mistakes', 'Students requiring attention', 'Recommended teaching actions']) && ov.focus >= 1, JSON.stringify(ov));
    await shot(`g6-insights-overview${tag}`, true); await record(`Insights overview ${w}`);
    await js(`[...document.querySelectorAll('.insight-link')].find(b => /quarter/i.test(b.innerText)).click(); await wait(250);`);
    const tp = await js(`const open = document.querySelector('.topic-item.open'); return open ? { name: open.querySelector('.topic-row strong').innerText, students: open.querySelectorAll('.topic-detail .list-row').length, evidence: open.querySelectorAll('.evidence-list > li button').length, actions: open.querySelector('.recommendation-list').innerText.replace(/\\n/g, ' ') } : null`);
    check(`A repeated mistake opens its topic with students, the answers behind it and suggested actions with reasons (${w})`, tp && tp.name === 'Comparing fractions' && tp.students >= 3 && tp.evidence >= 1 && /Re-teach/.test(tp.actions) && /Because:/.test(tp.actions), JSON.stringify(tp));
    await shot(`g7-insights-topic${tag}`, true); await record(`Insights topic ${w}`);
    await js(`btn('.topic-item.open .recommendation-list button', 'Assign practice').click(); await wait(250);`);
    check(`Topic "Assign practice" opens Create for that topic with the students preselected once questions are added (${w})`, await js(`const ok1 = /Practice: Comparing fractions/.test(field('Title').value); document.querySelector('.bank-row button').click(); await wait(150); return ok1 && document.querySelectorAll('.builder-step .assign-student input:checked:not(:disabled)').length >= 2`));
    // German evidence
    await js(`await go('Learning insights'); btn('.tabs button', 'Topics').click(); await wait(100); btn('.topic-row', 'Time conversion').click(); await wait(150);`);
    check(`German answers count in the topic and show as German (${w})`, await js(`return [...document.querySelectorAll('.topic-item.open .evidence-list li')].some(li => /German/.test(li.innerText) && /Wie viele Minuten/.test(li.innerText))`));
    // New evidence after the teacher shares a waiting result (stored change + reload, as if shared in the review)
    await js(`const d = storeData(); const s = d.submissions.find(x => x.studentId === 'youssef' && x.status !== 'published'); s.status = 'published'; s.publishedAt = new Date().toISOString(); s.learningGapDecisions = Object.fromEntries(s.learningGaps.map(g => [g, 'confirmed'])); s.answers = s.answers.map(a => ({ ...a, verified: true, markSource: 'teacher', feedbackSource: 'teacher' })); s.flags = s.flags.map(f => ({ ...f, decision: 'confirmed' })); localStorage.setItem('${KEY}', JSON.stringify(d));`);
    await reload(); await js(`await go('Flagged students')`);
    check(`Once Youssef’s second low result is shared, he appears as High priority and New (${w})`, await js(`const r = flagRow('Youssef').innerText; return /High priority/.test(r) && /New/.test(r) && /Low marks/.test(r)`));
    // Students and parents never see flags, notes or analysis
    await js(`await role('Student')`);
    const leaks = [];
    for (const page of ['Home', 'My work', 'My results', 'Get help']) leaks.push(await js(`await go('${page}'); openAll(); await wait(60); const t = document.querySelector('main').innerText; return /flagged|high priority|needs attention|support given|simulated demo|Talked with Omar|Re-taught plant parts|Knows the plant parts/i.test(t) ? '${page}: ' + (t.match(/flagged|high priority|needs attention|support given|simulated demo|Talked with Omar|Re-taught plant parts|Knows the plant parts/i) || [])[0] : ''`));
    await js(`location.hash = '#/teacher/flagged/omar'; await wait(300);`);
    leaks.push(await js(`return /Flagged students/.test(document.querySelector('main').innerText) ? 'student opened teacher address' : ''`));
    await js(`await role('Parent')`);
    for (const page of ['Home', 'Results', 'Teacher feedback', 'Practise at home']) leaks.push(await js(`await go('${page}'); openAll(); await wait(60); const t = document.querySelector('main').innerText; return /flagged|high priority|needs attention|support given|simulated demo|Talked with Omar|Re-taught plant parts|Knows the plant parts/i.test(t) ? '${page}: ' + (t.match(/flagged|high priority|needs attention|support given|simulated demo|Talked with Omar|Re-taught/i) || [])[0] : ''`));
    check(`Students and parents see no flags, notes, support records or analysis, and can’t open the teacher address (${w})`, leaks.every(x => !x), leaks.filter(Boolean).join(' | '));
    await js(`await role('Teacher')`);
  }
  // Tablet: one column, no sideways scroll
  for (const [w, h] of [[1024, 768], [768, 1024]]) {
    await size(w, h); await fresh(); await js(F);
    await js(`await go('Flagged students'); flagRow('Tarek').click(); await wait(200);`);
    check(`Tablet ${w}px: flag page has no sideways scroll`, await js(`return document.documentElement.scrollWidth <= innerWidth`));
    await record(`Flag case tablet ${w}`);
    await js(`await go('Learning insights'); btn('.tabs button', 'Topics').click(); await wait(100); document.querySelector('.topic-row').click(); await wait(150);`);
    check(`Tablet ${w}px: insights topics have no sideways scroll`, await js(`return document.documentElement.scrollWidth <= innerWidth`));
    await record(`Insights topics tablet ${w}`); await shot(`g8-tablet-${w}`, true);
  }
  await size(1440, 900);
}
if (FEATURES.includes("overview")) {
  await size(1440, 900); await fresh();
  await js(`await go('Learning insights')`);
  check(`Overview "Open Flagged students" goes to Flagged students`, await js(`btn('.group-head button', 'Open Flagged students').click(); await wait(200); return location.hash === '#/teacher/flagged'`));
  await js(`await go('Learning insights'); btn('.focus-table .insight-link-inline', '').click(); await wait(250);`);
  check(`A focus topic opens it in Topics`, await js(`return !!document.querySelector('.topic-item.open') && /Topics/.test(document.querySelector('.tabs button.selected').innerText)`));
  await js(`await go('Learning insights'); btn('.tabs button', 'Overview').click(); await wait(120); btn('.group-head button', 'All topics').click(); await wait(150);`);
  check(`"All topics" opens the Topics tab`, await js(`return /Topics/.test(document.querySelector('.tabs button.selected').innerText)`));
  for (const [w, h] of [[1280, 800], [768, 1024]]) { await size(w, h); await js(`await go('Learning insights')`); await js(`btn('.tabs button', 'Overview').click(); await wait(120);`); check(`Overview at ${w}px: no sideways scroll`, await js(`return document.documentElement.scrollWidth <= innerWidth`)); await record(`Insights overview ${w}`); await shot(`o-overview-${w}`, true); }
  await size(1440, 900); await js(`await go('Learning insights'); btn('.tabs button', 'Overview').click(); await wait(120);`); await shot(`o-overview-1440`, true);
}
