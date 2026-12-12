// ---- Polish stage: "after" screenshots matching the "before" ones ----
if (FEATURES.includes("after")) {
  for (const [w, h] of [[1440, 900], [1280, 800]]) {
    const tag = w === 1440 ? "" : "-1280";
    await size(w, h); await fresh();
    await js(`location.hash = '#/teacher/review/demo-omar-plants-review'; await wait(300);`); await js(helpers);
    await shot(`after-review-question${tag}`, true);
    await js(`btn('.qnav-item', 'Question 2').click(); await wait(150);`); await shot(`after-review-question2${tag}`, true);
    await js(`location.hash = '#/teacher/review/demo-omar-plants-review/summary'; await wait(300);`); await shot(`after-review-summary${tag}`, true);
    await js(`await role('Student'); await go('Get help'); btn('.q-chip', 'Q2').click(); await wait(100); btn('.ladder-step button', 'small hint').click(); await wait(150); document.querySelector('details.self-check').open = true; await wait(80);`);
    await shot(`after-help-english${tag}`, true);
    await js(`btn('.did-help button', 'Not yet').click(); await wait(100); btn('.ladder-step button', 'bigger hint').click(); await wait(150); btn('.ladder-step button', 'an example').click(); await wait(150);`);
    await shot(`after-help-english-ladder${tag}`, true);
    await js(`await role('Teacher')`);
  }
}
