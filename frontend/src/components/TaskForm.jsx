import { useState } from "react";

const EMPTY = { title: "", description: "", priority: "Medium", dueDate: "", status: "Pending" };

export default function TaskForm({ editing, onSave, onCancel }) {
  // When editing, the form starts pre-filled with that task
  const [form, setForm] = useState(
    editing ? { ...editing, dueDate: editing.dueDate.slice(0, 10) } : EMPTY
  );
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const found = {};
    if (!form.title.trim()) found.title = "Enter a title";
    if (!form.dueDate) found.dueDate = "Choose a due date";
    setErrors(found);
    if (Object.keys(found).length) return;

    setSaving(true);
    const { title, description, priority, dueDate, status } = form;
    const ok = await onSave({ title, description, priority, dueDate, status });
    setSaving(false);
    if (ok && !editing) setForm(EMPTY);
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <h2>{editing ? "Edit task" : "Add a task"}</h2>
      <input name="title" aria-label="Title" placeholder="Title" value={form.title} onChange={change} />
      {errors.title && <small className="error">{errors.title}</small>}
      <input name="description" aria-label="Description" placeholder="Description (optional)" value={form.description} onChange={change} />
      <label>
        Priority{" "}
        <select name="priority" value={form.priority} onChange={change}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </label>
      <label>
        Due date <input type="date" name="dueDate" value={form.dueDate} onChange={change} />
      </label>
      {errors.dueDate && <small className="error">{errors.dueDate}</small>}
      <div>
        <button disabled={saving}>{saving ? "Saving…" : editing ? "Save changes" : "Add task"}</button>
        {editing && <button type="button" className="ghost" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
