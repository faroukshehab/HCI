// Data suites: compile the logic modules to CommonJS in tests/.out, then run every suite with Node.
// Usage: npm test   (no packages beyond the project's own devDependencies)
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "../..");
const out = join(here, "../.out");
const modules = ["grading", "demoAnswers", "assessmentData", "insights", "helpContent", "homeActivities", "routes", "search", "support", "notifications", "review"].map((name) => join(root, "src", `${name}.ts`));

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
execFileSync(join(root, "node_modules/.bin/tsc"), [...modules, "--outDir", out, "--module", "commonjs", "--target", "es2020", "--skipLibCheck", "--lib", "es2020,dom"], { stdio: "inherit" });
// The project is "type": "module"; the compiled files are CommonJS.
writeFileSync(join(out, "package.json"), JSON.stringify({ type: "commonjs" }));

const suites = readdirSync(here).filter((file) => file.endsWith(".cjs")).sort();
let failed = 0;
for (const suite of suites) {
  const run = spawnSync(process.execPath, [join(here, suite)], { encoding: "utf8" });
  const lines = (run.stdout + run.stderr).trim().split("\n");
  const last = lines[lines.length - 1] ?? "";
  const ok = run.status === 0 && /ALL PASSED|problems: 0|as expected/.test(last) && !/FAIL|problems: [1-9]/.test(last);
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${suite.padEnd(18)} ${last}`);
  if (!ok) console.log(lines.filter((line) => /FAIL|Error|PROBLEM|MISS/.test(line)).slice(0, 8).map((line) => "      " + line).join("\n"));
}
console.log(`\n${suites.length - failed} of ${suites.length} data suites passed.`);
process.exit(failed ? 1 : 0);
