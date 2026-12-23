// validate.js: checks the data BEFORE it reaches the database.
// Returns a message when something is wrong, or null when all is fine.
// forUpdate = true means fields may be missing (PATCH sends only some).
const PRIORITIES = ["Low", "Medium", "High"];
const STATUSES = ["Pending", "Done"];
const FIELDS = ["title", "description", "priority", "dueDate", "status"];

function isRealDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}/.test(value)) return false;
  const day = value.slice(0, 10);
  const date = new Date(day);
  // rejects impossible dates such as 2026-02-30
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(day);
}

function checkTask(body, forUpdate = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return "Send a JSON body";
  if (forUpdate && !FIELDS.some((f) => body[f] !== undefined)) return "Nothing to update";

  const sent = (f) => !forUpdate || body[f] !== undefined;

  if (sent("title") && (typeof body.title !== "string" || !body.title.trim()))
    return "title is required and cannot be empty";
  if (body.description !== undefined && typeof body.description !== "string")
    return "description must be text";
  if (sent("priority") && !PRIORITIES.includes(body.priority))
    return "priority must be Low, Medium or High";
  if (sent("dueDate") && !isRealDate(body.dueDate))
    return "dueDate is required in YYYY-MM-DD format";
  if (body.status !== undefined && !STATUSES.includes(body.status))
    return "status must be Pending or Done";
  return null;
}

// Keep only the fields we allow
function pickFields(body) {
  return Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));
}

module.exports = { checkTask, pickFields };
