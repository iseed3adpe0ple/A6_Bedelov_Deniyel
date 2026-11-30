// validation.js — input validation (v2, after agentic review)
const PRIORITIES = ["Low", "Medium", "High"];
const TITLE_MIN = 3, TITLE_MAX = 50, HOURS_MIN = 1, HOURS_MAX = 40;

function validateTask(input) {
  const errors = [];
  const title = String(input.title ?? "").trim();               // F3: trim before ALL length checks
  if (title.length < TITLE_MIN || title.length > TITLE_MAX) errors.push(`Title must be ${TITLE_MIN}-${TITLE_MAX} characters.`);
  if (!PRIORITIES.includes(input.priority)) errors.push("Priority must be Low, Medium or High.");
  const raw = String(input.hours ?? "").trim();
  const hours = /^\d+$/.test(raw) ? Number(raw) : NaN;             // F1: whole digits only (rejects 2.5, 1e1, "")
  if (!Number.isInteger(hours) || hours < HOURS_MIN || hours > HOURS_MAX) errors.push(`Hours must be a whole number from ${HOURS_MIN} to ${HOURS_MAX}.`);
  return { ok: errors.length === 0, errors, value: { title, priority: input.priority, hours } };
}
if (typeof module !== "undefined") module.exports = { validateTask, PRIORITIES };
