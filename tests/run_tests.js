// Usage: node tests/run_tests.js <impl-dir>
const path = require("path");
const dir = path.resolve(process.argv[2]);
const { validateTask } = require(path.join(dir, "validation.js"));
const { addTask } = require(path.join(dir, "tracker.js"));
const cases = require("./cases.json");
function classify(r) {
  if (r.ok) return "Added";
  const m = r.message; const p = [];
  if (/already exists/i.test(m)) return "Error: duplicate";
  if (/Title/.test(m)) p.push("title"); if (/Priority/.test(m)) p.push("priority"); if (/Hours/.test(m)) p.push("hours");
  return "Error: " + p.join("+");
}
let pass = 0; const rows = [];
for (const c of cases) {
  let tasks = [];
  for (const p of c.pre) tasks = addTask(tasks, p, validateTask).tasks;
  const r = addTask(tasks, c.input, validateTask);
  const got = classify(r); const ok = got === c.expect; if (ok) pass++;
  rows.push({ id: c.id, expected: c.expect, observed: got, message: r.message, result: ok ? "Pass" : "Fail" });
  console.log(`${c.id}  ${ok ? "PASS" : "FAIL"}  expected=${c.expect}  observed=${got}  | ${r.message}`);
}
console.log(`\n${pass}/${cases.length} passed`);
require("fs").writeFileSync(path.join(dir, "test_results.json"), JSON.stringify(rows, null, 1));
