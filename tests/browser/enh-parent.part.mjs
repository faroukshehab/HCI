// ---- Parent experience ----
if (FEATURES.includes("parent")) {
  for (const [w, h] of [[1440, 900], [1280, 800]]) {
    const tag = w === 1440 ? "" : "-1280";
    await size(w, h); await fresh();
    await js(`await role('Parent')`);
    const home = await js(`return { glance: document.querySelector('.glance')?.innerText.replace(/\\n/g, ' | '), shortcuts: [...document.querySelectorAll('.shortcut small')].map(s => s.innerText) }`);
    check(`Parent home: "At a glance" shows strengths and what is being worked on (${w})`, /Doing well/.test(home.glance ?? '') && /Working on/.test(home.glance ?? '') && /Plant vocabulary/.test(home.glance ?? ''), home.glance);
    await shot(`p1-parent-home${tag}`, true); await record(`Parent home ${w}`, { scan: true });
    await js(`await go('Results')`);
    const res = await js(`return { subjects: [...document.querySelectorAll('.subject-card h2')].map(h => h.innerText), chart: !!document.querySelector('.subject-card .score-line'), statuses: [...document.querySelectorAll('.topic-status-list li')].map(l => l.innerText.replace(/\\n/g, ' ')) }`);
    check(`Results: one card per subject, with a score chart and topic statuses (${w})`, res.subjects.length === 2 && res.chart && res.statuses.length >= 2, JSON.stringify(res.subjects));
    await shot(`p2-parent-results${tag}`, true); await record(`Parent results ${w}`, { scan: true });
    await js(`btn('.parent-result-row', 'Fractions').querySelector('.text-button').click(); await wait(200);`);
    check(`"Feedback" on a result opens that result in Teacher feedback (${w})`, await js(`return /Teacher feedback/.test(document.querySelector('.crumbs').innerText) && /Fractions/.test(document.querySelector('details[open] summary').innerText)`));
    check(`Feedback shows "In short" (${w})`, await js(`return /Full marks on \\d of \\d/.test(document.querySelector('details[open] .in-short')?.innerText ?? '')`));
    await js(`const d = document.querySelector('details[open]'); [...d.querySelectorAll('.parent-ack .text-button')].find(b => /with a note/.test(b.textContent)).click(); await wait(80); const ta = d.querySelector('.parent-ack textarea'); const set = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set; set.call(ta, 'We practised halves with a pizza.'); ta.dispatchEvent(new Event('input', { bubbles: true })); await wait(60);`);
    await shot(`p3-parent-feedback-note${tag}`, true); await record(`Parent feedback ${w}`, { scan: true });
    await js(`document.querySelector('details[open] .parent-ack .primary-button').click(); await wait(150);`);
    check(`Marking as read with a note shows a confirmation (${w})`, await js(`return /You marked this as read/.test(document.querySelector('details[open] .parent-ack.done')?.innerText ?? '') && /pizza/.test(document.querySelector('details[open] .parent-ack.done').innerText)`));
    await js(`await go('Practise at home')`);
    const pr = await js(`return [...document.querySelectorAll('.activity-card h2')].map(h => h.innerText)`);
    check(`Practise at home: one activity per topic the teacher chose (${w})`, pr.length >= 1 && pr.includes('Plant vocabulary'), pr.join(', '));
    await shot(`p4-parent-practise${tag}`, true); await record(`Parent practise ${w}`, { scan: true });
    await js(`const s = btn('.page-head select', ''); s.value = 'de'; s.dispatchEvent(new Event('change', { bubbles: true })); await wait(120);`);
    check(`Activities switch to German (${w})`, await js(`const a = document.querySelector('.activity'); return a.getAttribute('lang') === 'de' && /Sie brauchen/.test(a.innerText) && a.open && !document.querySelectorAll('.activity')[1]?.open`));
    await shot(`p5-parent-practise-german${tag}`, true);
    await js(`btn('.activity-card', 'Plant vocabulary').querySelector('.activity-foot button').click(); await wait(150);`);
    check(`"We practised this" is counted (${w})`, await js(`return /Practised 2×/.test(btn('.activity-card', 'Plant vocabulary').querySelector('.activity-foot').innerText)`));
    // Teacher sees the note and the practice; nothing else changes
    await js(`await role('Teacher'); await go('Help requests')`);
    const notes = await js(`return [...document.querySelectorAll('.parent-note')].map(n => n.innerText.replace(/\\n/g, ' '))`);
    check(`Teacher sees the parent's note as new, with "Mark as seen" (${w})`, notes.some(n => /pizza/.test(n) && /Mark as seen/.test(n)), notes.join(' || '));
    await js(`btn('.parent-note', 'pizza').querySelector('button').click(); await wait(120);`);
    check(`"Mark as seen" works (${w})`, await js(`return /Seen/.test(btn('.parent-note', 'pizza').innerText)`));
    await shot(`p6-teacher-parent-notes${tag}`, true); await record(`Teacher parent notes ${w}`);
    await js(`await go('Students')`);
    check(`Students page shows home practice (${w})`, await js(`return /practised at home 2×/.test(btn('.student-table-row', 'Omar').innerText)`));
    // Publishing still works the same; the parent then sees "Since your last visit"
    await js(`await go('Review submissions'); [...document.querySelectorAll('.student-row')].find(r => r.textContent.includes('Omar')).click(); await wait(250);
      for (const n of [1,2,3,4]) { btn('.qnav-item', 'Question ' + n).click(); await wait(100); btn('.verification-actions .primary-button', 'verify').click(); await wait(100); }
      btn('.qnav-item', 'Summary').click(); await wait(120); [...document.querySelectorAll('.decision-actions button')].filter(b => /Confirm/.test(b.textContent)).forEach(b => b.click()); await wait(150);`);
    const canPublish = await js(`return !document.querySelector('.review-actions .primary-button').disabled`);
    check(`Publishing gate unchanged: share becomes possible only after every check and decision (${w})`, canPublish);
    await js(`document.querySelector('.review-actions .primary-button').click(); await wait(120); btn('.dialog-actions button', 'Share results').click(); await wait(200);`);
    await js(`await role('Parent')`);
    check(`Parent home: "Since your last visit · 1 new" after sharing (${w})`, await js(`return /Since your last visit · 1 new/i.test(document.querySelector('.parent-latest .latest-kicker').innerText)`));
    await js(`await role('Teacher')`);
  }
}
