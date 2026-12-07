// MS4 study harness: a tiny command-line browser for simulated participants.
// Each session is a headless Google Chrome with its own throwaway profile (empty storage, no sign-ins).
// Usage (via ./bctl): start <s> | open <s> <url> | read <s> | click <s> <n> | type <s> <n> <text>
//   | select <s> <n> <option text> | key <s> <Escape|Enter|Tab|…> | scroll <s> <up|down> | shot <s> <file.png> | stop <s>
// No app code is read or changed: it only sees and acts on the rendered page, like a person.
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from "node:fs";

const ROOT = "/tmp/bctl";
mkdirSync(ROOT, { recursive: true });
const CHROME = process.env.BP_CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const [cmd, session, ...rest] = process.argv.slice(2);
const stateFile = `${ROOT}/${session}.json`;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

if (!cmd || !session) { console.log("usage: bctl <command> <session> [args]"); process.exit(1); }

if (cmd === "start") {
  if (existsSync(stateFile)) { console.log(`session ${session} already exists: stop it first`); process.exit(1); }
  // Port 0: Chrome picks a free port and writes it to DevToolsActivePort, so parallel sessions never share a browser.
  const profile = `${ROOT}/${session}-profile-${Date.now()}-${process.pid}`;
  mkdirSync(profile, { recursive: true });
  const child = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check", "--hide-scrollbars", "--window-size=1440,900", "about:blank"], { detached: true, stdio: "ignore" });
  child.unref();
  for (let i = 0; i < 75; i++) {
    try {
      const port = Number(readFileSync(`${profile}/DevToolsActivePort`, "utf8").split("\n")[0]);
      const v = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
      writeFileSync(stateFile, JSON.stringify({ port, profile, pid: child.pid, browser: v.webSocketDebuggerUrl }));
      console.log(`started ${session} (fresh profile, port ${port}, viewport 1440x900)`); process.exit(0);
    } catch { await wait(200); }
  }
  console.log("could not start Chrome"); process.exit(1);
}
if (!existsSync(stateFile)) { console.log(`no session ${session}: run start first`); process.exit(1); }
const st = JSON.parse(readFileSync(stateFile, "utf8"));
if (cmd === "stop") {
  try { process.kill(st.pid); } catch {}
  await wait(500); try { rmSync(st.profile, { recursive: true, force: true }); } catch {}
  rmSync(stateFile, { force: true }); console.log(`stopped ${session}; profile deleted`); process.exit(0);
}

const targets = await (await fetch(`http://127.0.0.1:${st.port}/json/list`)).json();
const page = targets.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
let id = 0; const pending = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async (expression) => { const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }); if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description ?? "error"); return r.result?.result?.value; };
await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

// Numbers every visible control; when a dialog is open, only the dialog's controls.
const MARK = `(() => {
  const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && !e.closest('[aria-hidden=true]'); };
  const dialog = [...document.querySelectorAll('[role=dialog],[role=alertdialog],dialog[open]')].filter(vis).pop();
  const root = dialog || document.body;
  document.querySelectorAll('[data-bid]').forEach((e) => e.removeAttribute('data-bid'));
  const els = [...root.querySelectorAll('button, a[href], input:not([type=hidden]), textarea, select, summary, [role=button], [role=radio], [role=checkbox], [role=option], [role=listitem][tabindex], [role=tab], [role=link]')].filter(vis);
  const lines = [];
  els.forEach((e, i) => {
    const n = i + 1; e.setAttribute('data-bid', n);
    const tag = e.tagName.toLowerCase(); const role = e.getAttribute('role') || (tag === 'a' ? 'link' : tag === 'input' ? (e.type || 'text') : tag);
    const lab = e.id && document.querySelector('label[for="' + CSS.escape(e.id) + '"]');
    let name = (e.getAttribute('aria-label') || (lab && lab.innerText) || (e.closest('label') && e.closest('label') !== e ? e.closest('label').innerText : '') || e.innerText || e.getAttribute('placeholder') || e.getAttribute('title') || e.getAttribute('data-value') || '').replace(/\\s+/g, ' ').trim().slice(0, 120);
    let extra = '';
    if (tag === 'input' && (e.type === 'checkbox' || e.type === 'radio')) extra = e.checked ? ' [checked]' : ' [not checked]';
    else if (tag === 'input' || tag === 'textarea') extra = ' value="' + (e.value || '').slice(0, 80) + '"';
    else if (tag === 'select') extra = ' selected="' + (e.selectedOptions[0]?.text || '') + '" options: ' + [...e.options].map((o) => o.text).join(' | ');
    if (e.getAttribute('aria-checked')) extra += ' [' + (e.getAttribute('aria-checked') === 'true' ? 'checked' : 'not checked') + ']';
    if (e.disabled || e.getAttribute('aria-disabled') === 'true') extra += ' [disabled]';
    lines.push('[' + n + '] ' + role + ' "' + name + '"' + extra);
  });
  const text = (dialog ? '(A dialog is open; only its controls are listed)\\n' + dialog.innerText : document.body.innerText).replace(/\\n{3,}/g, '\\n\\n');
  return { url: location.href, scroll: Math.round(scrollY) + ' of ' + Math.max(0, document.documentElement.scrollHeight - innerHeight), text: text.slice(0, 9000), controls: lines.join('\\n') };
})()`;
const el = (n) => `document.querySelector('[data-bid="${Number(n)}"]')`;
const settle = () => wait(450);

if (cmd === "open") { await send("Page.navigate", { url: rest[0] }); await wait(1500); console.log("opened"); }
else if (cmd === "read") { const r = await evaluate(MARK); console.log(`URL: ${r.url}\nScroll position: ${r.scroll}px\n--- PAGE TEXT ---\n${r.text}\n--- CONTROLS (use the number) ---\n${r.controls}`); }
else if (cmd === "click") {
  const box = await evaluate(`(() => { const e = ${el(rest[0])}; if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
  if (!box) { console.log(`no control ${rest[0]}: run read again`); }
  else { await wait(120); for (const type of ["mouseMoved", "mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, x: box.x, y: box.y, button: "left", clickCount: 1 }); await settle(); console.log(`clicked ${rest[0]}`); }
}
else if (cmd === "type") {
  const ok = await evaluate(`(() => { const e = ${el(rest[0])}; if (!e) return false; e.scrollIntoView({ block: 'center' }); e.focus(); if (e.select) e.select(); return true; })()`);
  if (!ok) console.log(`no control ${rest[0]}: run read again`);
  else { await send("Input.insertText", { text: rest.slice(1).join(" ") }); await settle(); console.log(`typed into ${rest[0]}`); }
}
else if (cmd === "select") {
  const r = await evaluate(`(() => { const e = ${el(rest[0])}; if (!e || e.tagName !== 'SELECT') return 'not a menu'; const o = [...e.options].find((o) => o.text.trim() === ${JSON.stringify(rest.slice(1).join(" "))}); if (!o) return 'no such option'; Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(e, o.value); e.dispatchEvent(new Event('change', { bubbles: true })); return 'selected'; })()`);
  await settle(); console.log(r);
}
else if (cmd === "key") {
  const key = rest[0]; const code = key.length === 1 ? "Key" + key.toUpperCase() : key;
  for (const type of ["keyDown", "keyUp"]) await send("Input.dispatchKeyEvent", { type, key, code, text: type === "keyDown" && key.length === 1 ? key : undefined, windowsVirtualKeyCode: { Escape: 27, Enter: 13, Tab: 9 }[key] ?? key.toUpperCase().charCodeAt(0) });
  await settle(); console.log(`pressed ${key}`);
}
else if (cmd === "scroll") { await evaluate(`window.scrollBy(0, ${rest[0] === "up" ? -700 : 700})`); await settle(); console.log(`scrolled ${rest[0]}`); }
else if (cmd === "shot") { const r = await send("Page.captureScreenshot", { format: "png" }); writeFileSync(rest[0], Buffer.from(r.result.data, "base64")); console.log(`saved ${rest[0]}`); }
else console.log(`unknown command ${cmd}`);
ws.close(); process.exit(0);
