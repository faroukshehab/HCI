// ---- Confidence vs. answer ----
if (FEATURES.includes("confidence")) {
  for (const [w, h] of [[1440, 900], [1280, 800]]) {
    const tag = w === 1440 ? "" : "-1280";
    await size(w, h); await fresh();
    await js(`await go('Learning insights'); btn('.tabs button', 'Confidence').click(); await wait(150);`);
    await shot(`c1-teacher-insights-confidence${tag}`, true); await record(`Insights confidence ${w}`);
    const ins = await js(`return { grid: !!document.querySelector('.conf-grid'), rows: [...document.querySelectorAll('main .list-row')].map(r => r.innerText.replace(/\\n/g, ' ')), note: [...document.querySelectorAll('main p.small')].map(p => p.innerText) }`);
    check(`Insights grid shown (${w})`, ins.grid);
    check(`Insights lists Omar's repeated plant-vocabulary pattern (${w})`, ins.rows.some(r => /Omar.*Plant vocabulary/.test(r)), ins.rows.join(' || '));
    await js(`btn('.inline-select select', '').value = 'lina'; btn('.inline-select select', '').dispatchEvent(new Event('change', { bubbles: true })); await wait(120);`);
    check(`Per-student filter: Lina has no pattern (${w})`, await js(`return !document.querySelector('main .list-row') && /No repeated pattern/.test(document.querySelector('main').innerText)`));
    await js(`await go('Review submissions'); [...document.querySelectorAll('.student-row')].find(r => r.textContent.includes('Omar')).click(); await wait(250);`);
    await js(`btn('details', 'Confidence and help used').open = true; await wait(100);`);
    check(`The answer view compares how the student felt with the mark (compact line; full comparison and help in "Confidence and help used") (${w})`, await js(`const p = document.querySelector('.compare-panel'); const f = document.querySelector('.grade-col .felt-line'); return !!p && /Omar felt/.test(p.innerText) && /Very sure|A bit sure|Not sure/.test(p.innerText) && !!p.querySelector('.outcome-pill') && /context only/.test(document.querySelector('.signal-row')?.innerText ?? '') && !!f && /Omar felt/.test(f.innerText) && !!f.querySelector('.conf-badge')`));
    check(`The grade column shows how sure the student felt beside the result (${w})`, await js(`const f = document.querySelector('.grade-col .felt-line'); return /Very sure|A bit sure|Not sure/.test(f?.innerText ?? '') && !!f.querySelector('.outcome-pill')`));
    check(`Every question in the list shows its mark coloured by result (felt levels are in the answer view and the Summary table, not repeated in the list) (${w})`, await js(`const items = [...document.querySelectorAll('.qnav-item')].filter(b => /Question/.test(b.textContent)); return items.length === 4 && items.every(b => /outcome-(right|partly|notyet)/.test(b.querySelector('.qnav-mark strong').className))`));
    await js(`btn('.qnav-item', 'Summary').click(); await wait(150); btn('details', 'Confidence vs. answer').open = true; await wait(60); btn('details', 'Grid and how patterns').open = true; await wait(120);`);
    await shot(`c2-teacher-review-summary-confidence${tag}`, true); await record(`Review summary confidence ${w}`);
    const sum = await js(`const d = document.querySelector('.confidence-card'); return { summary: d.querySelector('p.muted').innerText, lines: [...d.querySelectorAll('.confidence-table tbody tr')].map(l => l.innerText.replace(/\\n|\\t/g, ' ')), patterns: [...d.querySelectorAll('.pattern-note')].map(p => p.innerText), grid: !!d.querySelector('.conf-grid') }`);
    check(`Review summary separates right / partly / not yet (${w})`, sum.lines.length === 4 && sum.lines.some(l => /Partly right/.test(l)) && sum.lines.some(l => /Not yet right/.test(l)) && sum.grid, sum.lines.join(' | '));
    report.confidenceSummary = sum;
    // Student upload: nothing pre-selected, Next blocked until every question is rated.
    await js(`await role('Student'); await go('My work'); btn('.work-card button', 'Send my work').click(); await wait(150); btn('.dialog-actions button', 'sample').click(); await wait(80);`);
    check(`Upload: no confidence pre-selected (${w})`, await js(`return document.querySelectorAll('.face-option input:checked').length === 0`));
    check(`Upload: Next disabled until every question is rated (${w})`, await js(`return btn('.dialog-actions button', 'Next').disabled && !!document.querySelector('.hint-line')`));
    await js(`const groups = [...document.querySelectorAll('.confidence-input')]; groups.forEach((g, i) => g.querySelectorAll('.face-option input')[i % 3].click()); await wait(100);`);
    check(`Upload: Next enabled once all are rated (${w})`, await js(`return !btn('.dialog-actions button', 'Next').disabled`));
    await shot(`c3-student-upload-confidence${tag}`); await record(`Student upload confidence ${w}`, { scan: true });
    await js(`btn('.dialog-actions button', 'Next').click(); await wait(100);`);
    report.uploadPreview = await js(`return document.querySelector('.submission-preview').innerText.replace(/\\n/g, ' | ')`);
    await js(`btn('.dialog-actions button', 'Send to my teacher').click(); await wait(200);`);
    await js(`await go('My results'); document.querySelector('.result-link').click(); await wait(200);`);
    await shot(`c4-student-result-felt${tag}`, true); await record(`Student result felt ${w}`, { scan: true });
    report.feltLines = await js(`return document.querySelector('.felt-summary')?.innerText ?? null`);
    check(`Student result: encouraging confidence summary (${w})`, !!report.feltLines && !/wrong|mistake|misconception|overconfident/i.test(report.feltLines), report.feltLines);
    await js(`await role('Parent')`);
    for (const p of pages.Parent) { await js(`await go('${p}')`); const f = await js(`return ${parentForbidden}`); check(`Parent "${p}" shows no confidence or help data (${w})`, !f, f ?? ""); }
    await js(`await role('Teacher')`);
  }
}
