// ---- Stage 4 step 7: accessibility checks and tablet/phone screenshots (report only; nothing is changed) ----
if (FEATURES.includes("a11y")) {
  const A = { pages: {}, dialogs: {}, keyboard: {}, responsive: {} };
  await send("Accessibility.enable");
  const axIssues = async () => {
    const tree = await send("Accessibility.getFullAXTree");
    const nodes = tree.result.nodes ?? [];
    const interactive = ["button", "link", "textbox", "combobox", "checkbox", "radio", "spinbutton", "searchbox", "tab", "menuitem", "slider", "ListBox", "listbox"];
    return nodes.filter((n) => !n.ignored && interactive.includes(n.role?.value) && !(n.name?.value ?? "").trim()).map((n) => `${n.role.value} without a name`);
  };
  const pageChecks = `
    const out = {};
    out.lang = document.documentElement.lang || '(missing)';
    out.title = document.title;
    const hs = [...document.querySelectorAll('main h1, main h2, main h3, main h4')].filter(h => h.getBoundingClientRect().width > 0).map(h => +h.tagName[1]);
    out.h1 = hs.filter(l => l === 1).length;
    out.skips = hs.filter((l, i) => i > 0 && l > hs[i - 1] + 1).length;
    const lum = (c) => { const m = c.match(/[\\d.]+/g).map(Number); const [r, g, b] = m.slice(0, 3).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    const bgOf = (el) => { while (el) { const c = getComputedStyle(el).backgroundColor; const a = c.match(/[\\d.]+/g); if (a && (a.length < 4 || +a[3] > 0.95)) return c; el = el.parentElement; } return 'rgb(255,255,255)'; };
    const low = new Map();
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
    while (n = w.nextNode()) { const t = n.textContent.trim(); if (!t) continue; const el = n.parentElement; const r = el.getBoundingClientRect(); if (!r.width || el.closest('.sr-only, [aria-hidden=true]')) continue; const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || +cs.opacity === 0) continue; const fg = cs.color; const l1 = lum(fg), l2 = lum(bgOf(el)); const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); const size = parseFloat(cs.fontSize), bold = +cs.fontWeight >= 700; const need = size >= 24 || (bold && size >= 18.66) ? 3 : 4.5; const disabled = el.closest('button:disabled, [aria-disabled=true], input:disabled'); if (ratio < need && !disabled) { const key = (el.className && typeof el.className === 'string' ? el.className.split(' ')[0] : el.tagName) + ' ' + ratio.toFixed(2); if (!low.has(key)) low.set(key, t.slice(0, 30)); } }
    out.lowContrast = [...low.entries()].slice(0, 8).map(([k, v]) => k + ' “' + v + '”');
    out.unlabelledFields = [...document.querySelectorAll('input:not([type=hidden]), select, textarea')].filter(f => f.getBoundingClientRect().width > 0 || f.type === 'radio' || f.type === 'checkbox').filter(f => !(f.labels?.length || f.getAttribute('aria-label') || f.getAttribute('aria-labelledby'))).map(f => f.tagName.toLowerCase() + (f.id ? '#' + f.id : '') + (f.placeholder ? ' (' + f.placeholder + ')' : '')).slice(0, 6);
    out.iconsNotHidden = [...document.querySelectorAll('svg')].filter(s => !s.closest('[aria-hidden=true]') && s.getAttribute('aria-hidden') !== 'true' && !s.getAttribute('role')).length;
    return out;`;
  const visit = async (label) => { await js(helpers); await js(`openAll(); await wait(60);`); A.pages[label] = { ...(await js(pageChecks)), noName: [...new Set(await axIssues())] }; };
  await size(1440, 900); await fresh();
  const all = { Teacher: ["Home", "Review submissions", "Students", "Create assessment", "Help requests", "Learning insights"], Student: ["Home", "My work", "My results", "Get help"], Parent: ["Home", "Results", "Teacher feedback", "Practise at home"] };
  for (const [r, list] of Object.entries(all)) { await js(`await role('${r}')`); for (const p of list) { await js(`await go('${p}')`); await visit(`${r} · ${p}`); } }
  await js(`await role('Teacher'); location.hash = '#/teacher/review/demo-omar-plants-review'; await wait(300);`); await visit('Teacher · Review page');
  await js(`location.hash = '#/teacher/review/demo-omar-plants-review/summary'; await wait(300);`); await visit('Teacher · Review summary');
  await js(`location.hash = '#/teacher/students/tarek'; await wait(300);`); await visit('Teacher · Student profile');
  await js(`location.hash = '#/teacher/create/questions/new'; await wait(300);`); await visit('Teacher · Add a question');
  await js(`location.hash = '#/student/results/demo-omar-weather'; await wait(300);`);
  await js(`await role('Student'); location.hash = '#/student/results/demo-omar-weather'; await wait(300);`); await visit('Student · Result detail');
  // Keyboard: skip link, Tab order and visible focus on Teacher Home
  const key = async (k, code, shift = false) => { const mods = shift ? 8 : 0; await send("Input.dispatchKeyEvent", { type: "keyDown", key: k, code, windowsVirtualKeyCode: k === "Tab" ? 9 : k === "Enter" ? 13 : k === "Escape" ? 27 : 0, modifiers: mods }); await send("Input.dispatchKeyEvent", { type: "keyUp", key: k, code, windowsVirtualKeyCode: k === "Tab" ? 9 : k === "Enter" ? 13 : k === "Escape" ? 27 : 0, modifiers: mods }); await sleep(60); };
  await js(`await role('Teacher'); await go('Home'); document.activeElement?.blur(); window.focus();`);
  await send("Page.bringToFront");
  await key("Tab", "Tab");
  A.keyboard.firstTab = await js(`return document.activeElement?.className + ' ' + document.activeElement?.textContent?.trim().slice(0, 20)`);
  await key("Enter", "Enter");
  A.keyboard.skipLinkMovesTo = await js(`return location.hash + ' focus:' + (document.activeElement?.id || document.activeElement?.tagName)`);
  await js(`location.hash = '#/teacher'; await wait(200); document.activeElement?.blur();`);
  const order = []; let noVisibleFocus = 0;
  for (let i = 0; i < 40; i++) { await key("Tab", "Tab"); const f = await js(`const el = document.activeElement; const cs = getComputedStyle(el); const visible = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0 || cs.boxShadow !== 'none'; return { name: (el.getAttribute('aria-label') || el.textContent || el.tagName).trim().replace(/\\s+/g, ' ').slice(0, 28), visible, body: el === document.body }`); order.push(f.name); if (!f.visible && !f.body) noVisibleFocus++; }
  A.keyboard.tabOrderTeacherHome = order;
  A.keyboard.focusWithoutVisibleRing = noVisibleFocus;
  // Dialogs: initial focus, Esc, focus return, and whether Tab can leave the dialog (focus trap = Stage 5)
  const dialogCheck = async (label, open, sel) => {
    await js(open); await js(`await wait(150)`);
    const info = await js(`const d = document.querySelector(${JSON.stringify(sel)}); return { open: !!d, focusInside: !!d && d.contains(document.activeElement) }`);
    let leaves = false; for (let i = 0; i < 25; i++) { await key("Tab", "Tab"); if (!(await js(`return !!document.querySelector(${JSON.stringify(sel)})?.contains(document.activeElement)`))) { leaves = true; break; } }
    await key("Escape", "Escape"); await js(`await wait(120)`);
    const closed = await js(`return !document.querySelector(${JSON.stringify(sel)})`);
    A.dialogs[label] = { ...info, tabCanLeave: leaves, escCloses: closed, focusAfterClose: await js(`return document.activeElement === document.body ? 'body (not returned to the button)' : (document.activeElement.textContent || '').trim().slice(0, 30)`) };
  };
  await dialogCheck('How the demo works', `btn('.demo-link', 'How the demo works').focus(); btn('.demo-link', 'How the demo works').click();`, '.demo-help-dialog');
  await js(`location.hash = '#/teacher/review/demo-omar-plants-review'; await wait(300);`);
  await dialogCheck('Keyboard shortcuts', `document.querySelector('.kbd-hint').focus(); document.querySelector('.kbd-hint').click();`, '.shortcuts-dialog');
  await js(`await role('Student'); await go('My work');`);
  await dialogCheck('Upload (student)', `const b = btn('.work-card', 'Plants').querySelector('.primary-button'); b.focus(); b.click();`, '.upload-dialog');
  // Tablet and phone screenshots of every page
  for (const [w, h, name, mobile] of [[768, 1024, 'tablet', false], [390, 844, 'phone', true]]) {
    await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile });
    await fresh();
    for (const [r, list] of Object.entries(all)) {
      await js(`await role('${r}')`).catch(() => {});
      for (const p of list) {
        await js(`await go('${p}')`).catch(async () => { await js(`document.querySelector('.sidebar') && (document.querySelector('.sidebar').style.display = '')`); });
        await sleep(150);
        const o = await js(`return { pageWider: document.documentElement.scrollWidth > innerWidth + 1 ? document.documentElement.scrollWidth + 'px' : '', overflow: overflow(), sidebarVisible: !!document.querySelector('.sidebar') && getComputedStyle(document.querySelector('.sidebar')).display !== 'none', smallTargets: [...document.querySelectorAll('main button, main a, main input, main select')].filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && (b.height < 32 || b.width < 32); }).length }`);
        A.responsive[`${name} ${w} · ${r} · ${p}`] = o;
        await shot(`m-${name}-${r.toLowerCase()}-${p.toLowerCase().replace(/[^a-z]+/g, '-')}`, true);
      }
    }
    await js(`await role('Teacher'); location.hash = '#/teacher/review/demo-omar-plants-review'; await wait(300);`);
    A.responsive[`${name} ${w} · Teacher · Review page`] = await js(`return { pageWider: document.documentElement.scrollWidth > innerWidth + 1 ? document.documentElement.scrollWidth + 'px' : '', overflow: overflow() }`);
    await shot(`m-${name}-teacher-review-page`, true);
    await js(`location.hash = '#/teacher/create/questions/new'; await wait(300);`);
    A.responsive[`${name} ${w} · Teacher · Add a question`] = await js(`return { pageWider: document.documentElement.scrollWidth > innerWidth + 1 ? document.documentElement.scrollWidth + 'px' : '', overflow: overflow() }`);
    await shot(`m-${name}-teacher-add-question`, true);
  }
  await size(1440, 900);
  writeFileSync(`${S}/a11y-report.json`, JSON.stringify(A, null, 2));
  check("Accessibility and tablet/phone data collected (report only)", true);
}
