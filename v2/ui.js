// ui.js — user-facing output only (v2)
function loadTasks() {                                               // F4: corrupted storage must not crash the app
  try { const d = JSON.parse(localStorage.getItem("tasks") || "[]"); return Array.isArray(d) ? d : []; }
  catch { return []; }
}
let tasks = loadTasks();
const $ = id => document.getElementById(id);
function render() {                                                  // F5: textContent instead of innerHTML (XSS)
  const list = $("list"); list.replaceChildren();
  for (const t of tasks) { const li = document.createElement("li"); li.textContent = `${t.title} — ${t.priority} — ${t.hours}h`; list.appendChild(li); }
  $("total").textContent = `Total: ${tasks.reduce((s, t) => s + t.hours, 0)}h`;
}
$("f").addEventListener("submit", e => {
  e.preventDefault();
  const r = addTask(tasks, { title: $("title").value, priority: $("priority").value, hours: $("hours").value }, validateTask);
  tasks = r.tasks;
  try { localStorage.setItem("tasks", JSON.stringify(tasks)); } catch { /* storage full/blocked: keep in memory */ }
  $("msg").textContent = r.message; $("msg").className = r.ok ? "ok" : "err"; render();
});
render();
