export default function TaskList({ tasks, updateTask, deleteTask }) {
  const toggleComplete = (index) => {
    const updatedTask = { ...tasks[index], completed: !tasks[index].completed };
    updateTask(updatedTask, index);
  };

  return (
    <div className="task-list">
      <ul>
        {tasks.map((task, index) => (
          <li
            key={task.id || index}
            className={`liquid-glass ${task.completed ? "completed" : ""}`}
          >
            <div className="task-info">
              <div>
                <span>{task.text}</span>
                <small> ({task.priority}, {task.category})</small>
              </div>
              {task.date && <small className="task-date">Date: {task.date}</small>}
            </div>

            <div className="task-buttons">
              <button
                className={task.completed ? "undo-btn" : "complete-btn"}
                onClick={() => toggleComplete(index)}
              >
                {task.completed ? "Undo" : "Complete"}
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteTask(index)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}