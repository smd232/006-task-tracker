import TaskCard from "./TaskCard.jsx";

export default function TaskList({ tasks, ...actions }) {
  if (!tasks.length) return <p className="note">No tasks to show. Add one above or change the filter.</p>;
  return (
    <div className="list">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} {...actions} />
      ))}
    </div>
  );
}
