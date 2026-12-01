// ---- Accessibility of the new teacher pages (same checks as the Stage 4 audit) ----
if (FEATURES.includes("flagsa11y")) {
  await send("Accessibility.enable");
  await size(1440, 900); await fresh();
  const unnamed = async () => { const tree = await send("Accessibility.getFullAXTree"); const roles = ["button", "link", "textbox", "combobox", "checkbox", "radio", "spinbutton", "searchbox", "tab"]; return (tree.result.nodes ?? []).filter((n) => !n.ignored && roles.includes(n.role?.value) && !(n.name?.value ?? "").trim()).length; };
  const pageJs = `
    const hs = [...document.querySelectorAll('main h1, main h2, main h3, main h4')].filter(h => h.getBoundingClientRect().width > 0).map(h => +h.tagName[1]);
    const unlabeled = [...document.querySelectorAll('main input, main select, main textarea')].filter(el => el.getBoundingClientRect().width > 0 && !el.labels?.length && !el.getAttribute('aria-label')).length;
    const lum = (c) => { const m = c.match(/[0-9.]+/g).map(Number); const [r, g, b] = m.slice(0, 3).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    const bgOf = (el) => { while (el) { const c = getComputedStyle(el).backgroundColor; const a = c.match(/[0-9.]+/g); if (a && (a.length < 4 || +a[3] > 0.95)) return c; el = el.parentElement; } return 'rgb(255,255,255)'; };
    const low = []; const w = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT); let n;
    while (n = w.nextNode()) { const t = n.textContent.trim(); if (!t) continue; const el = n.parentElement; if (!el.getBoundingClientRect().width || el.closest('.sr-only, [aria-hidden=true], button:disabled')) continue; const cs = getComputedStyle(el); const l1 = lum(cs.color), l2 = lum(bgOf(el)); const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); const size = parseFloat(cs.fontSize); if (ratio < (size >= 24 ? 3 : 4.5)) low.push(t.slice(0, 20) + ' ' + ratio.toFixed(2)); }
    return { h1: hs.filter(l => l === 1).length, skips: hs.filter((l, i) => i > 0 && l > hs[i - 1] + 1).length, unlabeled, low: low.slice(0, 4) };`;
  const views = [
    ["Flagged students list", `await go('Flagged students')`],
    ["Flag page with forms open", `await go('Flagged students'); btn('.flag-row', 'Omar').click(); await wait(150); btn('.decision-actions button', 'Record support').click(); btn('.decision-actions button', 'Dismiss with reason').click(); openAll(); await wait(100);`],
    ["Learning insights overview", `await go('Learning insights')`],
    ["Learning insights topic", `await go('Learning insights'); btn('.tabs button', 'Topics').click(); await wait(80); document.querySelector('.topic-row').click(); await wait(120);`],
    ["Learning insights students", `await go('Learning insights'); btn('.tabs button', 'Students').click(); await wait(80);`],
    ["Student profile support", `await go('Students'); btn('.student-link', 'Tarek').click(); await wait(150);`],
    ["Review question (redesigned)", `location.hash = '#/teacher/review/demo-omar-plants-review'; await wait(400); openAll(); await wait(80);`],
    ["Review summary (redesigned)", `location.hash = '#/teacher/review/demo-omar-plants-review/summary'; await wait(400); openAll(); await wait(80);`],
    ["Student bell open", `await role('Student'); document.querySelector('.notification').click(); await wait(150);`],
  ];
  for (const [name, steps] of views) {
    await js(steps); await sleep(150);
    const r = await js(pageJs); const u = await unnamed();
    check(`Accessibility · ${name}: one H1, no skipped heading level, every control named and every field labelled, text contrast AA`, r.h1 === 1 && r.skips === 0 && r.unlabeled === 0 && u === 0 && r.low.length === 0, JSON.stringify({ ...r, unnamed: u }));
  }
}
