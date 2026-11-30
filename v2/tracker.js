// tracker.js — core logic (v2)
const key = t => t.trim().toLowerCase();                            // F2: case/space-insensitive duplicates
function addTask(tasks, input, validate) {
  const v = validate(input);
  if (!v.ok) return { ok: false, tasks, message: "Error: " + v.errors.join(" ") };
  if (tasks.some(t => key(t.title) === key(v.value.title))) return { ok: false, tasks, message: "Error: Task already exists." };
  const next = tasks.concat([v.value]);
  return { ok: true, tasks: next, message: `Added: ${v.value.title} [${v.value.priority}]`, total: next.reduce((s, t) => s + t.hours, 0) };
}
if (typeof module !== "undefined") module.exports = { addTask };
