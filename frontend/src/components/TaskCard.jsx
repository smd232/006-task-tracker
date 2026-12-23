export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const done = task.status === "Done";
  return (
    <article className={`card ${task.priority.toLowerCase()} ${done ? "done" : ""}`}>
      <div>
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
        <p className="note">
          {task.priority} priority, due {task.dueDate.slice(0, 10)}, {task.status}
        </p>
      </div>
      <div className="actions">
        <button onClick={() => onToggle(task)}>{done ? "Mark pending" : "Mark done"}</button>
        <button className="ghost" onClick={() => onEdit(task)}>Edit</button>
        <button className="danger" onClick={() => onDelete(task)}>Delete</button>
      </div>
    </article>
  );
}
