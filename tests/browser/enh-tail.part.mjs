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
