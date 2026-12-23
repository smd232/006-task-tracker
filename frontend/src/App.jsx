import { useState, useEffect } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "./api.js";
import Header from "./components/Header.jsx";
import TaskForm from "./components/TaskForm.jsx";
import Filters from "./components/Filters.jsx";
import TaskList from "./components/TaskList.jsx";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [status, setStatus] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    getTasks()
      .then(setTasks)
      .catch((e) => setError("Could not load tasks: " + e.message))
      .finally(() => setLoading(false));
  }, []);

  // Returns true on success so the form knows it can clear itself
  async function saveTask(data) {
    setError("");
    try {
      if (editing) {
        const updated = await updateTask(editing.id, data);
        setTasks((list) => list.map((t) => (t.id === updated.id ? updated : t)));
        setEditing(null);
      } else {
        const created = await createTask(data);
        setTasks((list) => [created, ...list]);
      }
      return true;
    } catch (e) {
      setError("Could not save task: " + e.message);
      return false;
    }
  }

  async function toggleStatus(task) {
    setError("");
    try {
      const updated = await updateTask(task.id, {
        status: task.status === "Done" ? "Pending" : "Done",
      });
      setTasks((list) => list.map((t) => (t.id === updated.id ? updated : t)));
    } catch (e) {
      setError("Could not change status: " + e.message);
    }
  }

  async function removeTask(task) {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    setError("");
    try {
      await deleteTask(task.id);
      setTasks((list) => list.filter((t) => t.id !== task.id));
      if (editing?.id === task.id) setEditing(null);
    } catch (e) {
      setError("Could not delete task: " + e.message);
    }
  }

  const pending = tasks.filter((t) => t.status === "Pending").length;
  const visible = tasks.filter(
    (t) =>
      (status === "All" || t.status === status) &&
      t.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="page">
      <Header pending={pending} />
      <TaskForm
        key={editing?.id || "new"}
        editing={editing}
        onSave={saveTask}
        onCancel={() => setEditing(null)}
      />
      <Filters status={status} onStatus={setStatus} search={search} onSearch={setSearch} />
      {error && <p className="error" role="alert">{error}</p>}
      {loading ? (
        <p className="note">Loading…</p>
      ) : (
        <TaskList
          tasks={visible}
          onToggle={toggleStatus}
          onEdit={(t) => { setEditing(t); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          onDelete={removeTask}
        />
      )}
    </div>
  );
}
