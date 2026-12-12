// Enhancement stage: headless Chrome (throwaway profile) sweep + feature checks. Usage: node --experimental-websocket enh.mjs <outdir> <features,...>
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";

const S = process.env.BP_TMP ?? (await import("node:os")).tmpdir() + "/brightpath-browser-tests";
const KEY = process.env.BP_KEY ?? "brightpath-ms3-assessment-v1";
const OUT = process.argv[2];
const URL = process.env.BP_URL ?? "http://localhost:8555/";
const PROFILE = S + "/chrome-profile";
rmSync(PROFILE, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const chrome = spawn(process.env.BP_CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless=new", "--remote-debugging-port=9333", `--user-data-dir=${PROFILE}`, "--no-first-run", "--no-default-browser-check", "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets;
for (let i = 0; i < 50; i++) { try { targets = await (await fetch("http://127.0.0.1:9333/json/list")).json(); break; } catch { await sleep(200); } }
const page = targets.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pending = new Map(); const errors = [];
ws.addEventListener("message", (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  if (msg.method === "Runtime.exceptionThrown") errors.push(msg.params.exceptionDetails.exception?.description ?? msg.params.exceptionDetails.text);
  if (msg.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(msg.params.type)) errors.push(msg.params.type + ": " + msg.params.args.map((a) => a.value ?? a.description).join(" "));
});
const send = (method, params = {}) => new Promise((resolve) => { const n = ++id; pending.set(n, resolve); ws.send(JSON.stringify({ id: n, method, params })); });
const js = async (expression) => { const r = await send("Runtime.evaluate", { expression: `(async () => { ${expression} })()`, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) throw new Error(expression.slice(0, 80) + " → " + JSON.stringify(r.result.exceptionDetails.exception?.description)); return r.result.result.value; };
const size = async (width, height) => send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
const shot = async (name, full = false) => {
  await sleep(250);
  let clip;
  let restore;
  if (full) { const h = Math.min(2400, await js(`return Math.max(document.documentElement.scrollHeight, innerHeight)`)); const w = await js(`return innerWidth`); restore = await js(`return innerHeight`); await size(w, h); await sleep(200); }
  const r = await send("Page.captureScreenshot", { format: "png" });
  if (restore) { const w = await js(`return innerWidth`); await size(w, restore); await sleep(100); }
  writeFileSync(`${OUT}/${name}.png`, Buffer.from(r.result.data, "base64"));
};
await send("Page.enable"); await send("Runtime.enable"); await send("DOM.enable");
const setFiles = async (selector, files) => { const doc = await send("DOM.getDocument", { depth: 1 }); const q = await send("DOM.querySelector", { nodeId: doc.result.root.nodeId, selector }); await send("DOM.setFileInputFiles", { nodeId: q.result.nodeId, files }); await sleep(200); };
const FILES = process.env.BP_FILES ?? S + "/files/";
const helpers = `
  window.wait = (ms) => new Promise(r => setTimeout(r, ms));
  window.btn = (sel, text) => { const el = [...document.querySelectorAll(sel)].find(b => b.textContent.includes(text)); if (!el) throw new Error('missing ' + sel + ' ' + text); return el; };
  // Design B (M28): leaving an unsaved assessment or question asks first; tests that navigate away choose "Leave anyway".
  window.go = async (text) => { btn('.nav-item', text).click(); await wait(200); const leave = [...document.querySelectorAll('.confirm-dialog button')].find(b => /Leave anyway/.test(b.textContent)); if (leave) { leave.click(); await wait(200); } };
  // Design B+ (M01): an unsaved text edit is saved first ("Save correction"), and verifying text the scan is unsure about asks first; tests that verify on purpose choose "Verify anyway" and count the prompts.
  window.verifyQ = async (ms = 150) => { const save = [...document.querySelectorAll('.verification-actions .primary-button')].find(b => /Save correction/.test(b.textContent)); if (save) { save.click(); await wait(ms); } btn('.verification-actions .primary-button', 'verify').click(); await wait(ms); const ok = [...document.querySelectorAll('.confirm-dialog button')].find(b => /Verify anyway/.test(b.textContent)); if (ok) { window.__unsurePrompts = (window.__unsurePrompts ?? 0) + 1; ok.click(); await wait(ms); } };
  window.role = async (r) => { btn('.role-switch button', r).click(); await wait(200); };
  window.census = () => { const sizes = {}; let min = 99; const w = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT); let n; while (n = w.nextNode()) { const t = n.textContent.trim(); if (!t) continue; const el = n.parentElement; if (!el.getBoundingClientRect().width || el.closest('.sr-only')) continue; const fs = parseFloat(getComputedStyle(el).fontSize); sizes[fs] = (sizes[fs] || 0) + t.length; if (fs < min) min = fs; } const tot = Object.values(sizes).reduce((a, b) => a + b, 0) || 1; const share = (f) => Math.round(100 * Object.entries(sizes).filter(([k]) => f(+k)).reduce((a, [, v]) => a + v, 0) / tot); return { min, lt12: share(k => k < 12), '12-13': share(k => k >= 12 && k < 14), '14-15': share(k => k >= 14 && k < 16), '16+': share(k => k >= 16) }; };
  window.overflow = () => { const bad = []; document.querySelectorAll('main *').forEach(el => { if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflowX === 'visible' && el.clientWidth > 0 && !['TEXTAREA','SELECT','INPUT'].includes(el.tagName)) bad.push((typeof el.className === 'string' ? el.className : el.getAttribute('class')) || el.tagName); }); return [...new Set(bad)].slice(0, 5); };
  window.under14 = () => { const out = new Set(); const w = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT); let n; while (n = w.nextNode()) { const t = n.textContent.trim(); if (!t) continue; const el = n.parentElement; if (!el.getBoundingClientRect().width || el.closest('.sr-only')) continue; if (parseFloat(getComputedStyle(el).fontSize) < 14) out.add((el.closest('[class]')?.getAttribute('class') || el.tagName).split(' ')[0] + ':' + t.slice(0, 12)); } return [...out]; };
  window.setVal = (el, v) => { const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : el.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, v); el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })); };
  window.field = (text, root = document) => { const l = [...root.querySelectorAll('label.field, label.inline-select')].find(l => l.textContent.trim().startsWith(text)); if (!l) throw new Error('missing field ' + text); return l.querySelector('input, textarea, select'); };
  window.openAll = () => document.querySelectorAll('main details').forEach(d => d.open = true);
  window.forbidden = () => (document.querySelector('main').innerText.match(/\\bAI\\b|suggest|rationale|Possible recurring|Low overall score|misconception|Suggested \\d|evidence|Draft \\d|Watch attention|High attention/i) || [null])[0];
`;
const report = { screens: {}, checks: [] };
const record = async (label, opts = {}) => { await js(helpers); if (opts.openAll) await js(`openAll(); await wait(80);`); report.screens[label] = { ...(await js(`return census()`)), overflow: await js(`return overflow()`), ...(opts.scan ? { forbidden: await js(`return forbidden()`) } : {}) }; };
const check = (name, ok, detail = "") => report.checks.push(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`);
const FEATURES = (process.argv[3] ?? "").split(",");
const parentForbidden = `(() => { const t = document.querySelector('main').innerText; return (t.match(/\\bfelt\\b|very sure|not sure|a bit sure|confiden|\\bhint|worked example|asked for help|help request|\\bAI\\b|rationale/i) || [null])[0]; })()`;
const fresh = async () => { await js(`localStorage.clear(); sessionStorage.clear(); history.replaceState(null, '', location.pathname); location.reload();`).catch(() => {}); await sleep(1200); await js(helpers); };
const pages = { Teacher: ["Home", "Review submissions", "Students", "Create assessment", "Help requests", "Learning insights"], Student: ["Home", "My work", "My results", "Get help"], Parent: ["Home", "Results", "Teacher feedback", "Practise at home"] };

// 1. Regression sweep of every page at both desktop widths (fresh demo data each time).
await send("Page.navigate", { url: URL }); await sleep(1200);
for (const [w, h] of [[1440, 900], [1280, 800]]) {
  await size(w, h); await fresh();
  for (const [roleName, list] of Object.entries(pages)) {
    await js(`await role('${roleName}')`);
    for (const p of list) {
      await js(`await go('${p}')`);
      await record(`${roleName} · ${p} · ${w}`, { openAll: true, scan: roleName !== "Teacher" }); if (roleName === 'Student') report.screens[`${roleName} · ${p} · ${w}`].under14 = await js('return under14()');
      if (roleName === "Parent") report.screens[`${roleName} · ${p} · ${w}`].parentForbidden = await js(`return ${parentForbidden}`);
    }
  }
  await js(`await role('Teacher')`);
}
await size(1440, 900);

