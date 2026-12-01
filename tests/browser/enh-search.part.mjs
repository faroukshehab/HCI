// ---- Stage 4 step 2: search ----
if (FEATURES.includes("search")) {
  const type = (text) => `setVal(document.querySelector('.search-box input'), ${JSON.stringify(text)}); await wait(150);`;
  for (const [w, h] of [[1440, 900], [1280, 800]]) {
    const tag = w === 1440 ? "" : "-1280";
    await size(w, h); await fresh();
    await js(`await go('Review submissions')`);
    const len0 = await js(`return history.length`);
    await js(`${type('b')} ${type('br')} ${type('bruche')}`);
    const r = await js(`return { hash: location.hash, rows: [...document.querySelectorAll('.student-row')].map(x => x.innerText.replace(/\\n/g, ' ')), len: history.length }`);
    check(`"bruche" (no umlaut) finds the German Brüche work (${w})`, r.rows.length >= 1 && r.rows.every(x => /Fractions|Brüche/i.test(x)), r.rows.join(' || '));
    check(`Search text is in the address, and typing doesn't add a history entry per letter (${w})`, r.hash === '#/teacher/review?q=bruche' && r.len === len0, `${r.hash} history ${len0}→${r.len}`);
    await shot(`f1-search-queue${tag}`); await record(`Search queue ${w}`);
    await js(`location.reload()`).catch(() => {}); await sleep(1300); await js(helpers);
    check(`Reload keeps the search and its results (${w})`, await js(`return document.querySelector('.search-box input').value === 'bruche' && document.querySelectorAll('.student-row').length >= 1`));
    await js(`document.querySelector('.student-row').click(); await wait(250); history.back(); await wait(300);`); await js(helpers);
    check(`Back from a review returns to the search results (${w})`, await js(`return location.hash === '#/teacher/review?q=bruche' && document.querySelector('.search-box input').value === 'bruche'`));
    await js(`${type('lina weather')}`);
    const nm = await js(`return { empty: document.querySelector('.no-matches')?.innerText.replace(/\\n/g, ' '), elsewhere: document.querySelector('.search-elsewhere')?.innerText.replace(/\\n/g, ' ') }`);
    check(`No matches in this tab: a clear message, and matches in other tabs are offered (${w})`, /No matches for “lina weather”/.test(nm.empty ?? '') && /1 in Shared/.test(nm.elsewhere ?? ''), JSON.stringify(nm));
    await shot(`f2-search-no-matches${tag}`); await record(`Search no matches ${w}`);
    await js(`btn('.search-elsewhere button', 'Shared').click(); await wait(150);`);
    check(`"1 in Shared" switches to Shared and shows it (${w})`, await js(`return document.querySelectorAll('.student-row').length === 1 && /Lina/.test(document.querySelector('.student-row').innerText)`));
    await js(`${type('nothing-like-this')} btn('.no-matches button', 'Clear search').click(); await wait(150);`);
    check(`"Clear search" empties the box and the address (${w})`, await js(`return document.querySelector('.search-box input').value === '' && location.hash === '#/teacher/review'`));
    await js(`await go('Students'); ${type('fractions tarek')}`);
    check(`Students: words can match the name and the assessments (${w})`, await js(`return document.querySelectorAll('.student-table-row:not(.head)').length === 1 && /Tarek/.test(document.querySelector('.student-table-row:not(.head)').innerText)`));
    await js(`${type('zzz')}`);
    check(`Students: "No students match" with Clear search (${w})`, await js(`return /No students match/.test(document.querySelector('.student-table').innerText) && !!btn('.no-matches button', 'Clear')`));
    await js(`await go('Help requests'); await go('Students');`);
    check(`Search still clears when you change page (${w})`, await js(`return document.querySelector('.search-box input').value === '' && document.querySelectorAll('.student-table-row:not(.head)').length === 18`));
  }
}
