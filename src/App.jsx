import { useState, useEffect } from "react";
import Taskform from "./components/Taskform";
import TaskList from "./components/Tasklist";
import ProgressTracker from "./components/Progresstracker";
import StudyTimer from "./components/StudyTimer";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const currentDate = new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const updateTask = (updatedTask, index) => {
    const newTasks = [...tasks];
    newTasks[index] = updatedTask;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const clearTasks = () => {
    setTasks([]);
  };

  return (
    <div className="App">
      <header className="app-header">
        <div>
          <h1>Task Buddy</h1>
          <p>Your friendly Task Manager</p>
        </div>
        <span className="header-date liquid-glass">📅 {currentDate}</span>
      </header>

      <Taskform addTask={addTask} />

      <TaskList
        tasks={tasks}
        updateTask={updateTask}
        deleteTask={deleteTask}
      />

      {tasks.length > 0 && (
        <>
          <ProgressTracker tasks={tasks} />
          <button className="clear-btn" onClick={clearTasks}>
            Clear All Tasks
          </button>
        </>
      )}

      <StudyTimer />
    </div>
  );
}