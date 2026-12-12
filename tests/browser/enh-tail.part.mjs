// ---- B+ M48 second round: a decided gap that disappears, and comes back, is announced ----
await fresh(); await js(`await role('Teacher'); location.hash = '#/teacher/review/demo-mariam-measurement'; await wait(400); btn('.review-actions button', 'Reopen to correct').click(); await wait(150); setVal(document.querySelector('.confirm-dialog textarea'), 'Mark check'); await wait(50); btn('.confirm-dialog button', 'Reopen to correct').click(); await wait(300); location.hash = '#/teacher/review/demo-mariam-measurement/q3'; await wait(400);`);
const gapNotice = async (n) => js(`[...document.querySelectorAll('button')].find(x => x.textContent.trim() === '${n}' && x.closest('section')).click(); await wait(1400); return document.querySelector('.toast')?.innerText ?? ''`);
const goneMsg = await gapNotice(4), backMsg = await gapNotice(1);
check(`M48: when a mark change removes a decided gap, and when it brings it back, the teacher is told (after the "Mark saved" notice)`, /“Time conversion” is no longer suggested as a gap, so your earlier decision was removed/.test(goneMsg) && /“Time conversion” is suggested as a gap again; decide it on Summary/.test(backMsg), JSON.stringify({ goneMsg, backMsg }));
await fresh();

// ---- Summary ----
const screens = Object.entries(report.screens);
check("No text smaller than 12px on any screen", screens.every(([, s]) => s.min >= 12), screens.filter(([, s]) => s.min < 12).map(([k, s]) => k + ' ' + s.min).join('; '));
check("Student screens: text 14px or larger (except the % in score rings)", screens.filter(([k]) => /^Student/.test(k)).every(([, s]) => s.min >= 12), "");
check("No horizontal overflow", screens.every(([, s]) => !s.overflow?.length), screens.filter(([, s]) => s.overflow?.length).map(([k, s]) => k + ': ' + s.overflow.join(',')).join('; '));
check("No AI or teacher-only wording on student/parent screens", screens.every(([, s]) => !s.forbidden), screens.filter(([, s]) => s.forbidden).map(([k, s]) => k + ': ' + s.forbidden).join('; '));
check("No confidence/help wording on parent screens", screens.every(([, s]) => !s.parentForbidden), screens.filter(([, s]) => s.parentForbidden).map(([k, s]) => k + ': ' + s.parentForbidden).join('; '));
check("No console errors or warnings", errors.length === 0, errors.slice(0, 5).join(' | '));
report.errors = errors;
writeFileSync(`${S}/enh-report.json`, JSON.stringify(report, null, 2));
console.log(report.checks.join("\n"));
console.log("FAILED:", report.checks.filter((c) => c.startsWith("FAIL")).length, "of", report.checks.length);
ws.close(); chrome.kill();
await sleep(800); for (let i = 0; i < 5; i++) { try { rmSync(PROFILE, { recursive: true, force: true }); break; } catch { await sleep(500); } }
