import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import "./App.css";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";

const defaultTasks = [];

const loadTasks = () => {
  try {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : defaultTasks;
    }
  } catch (error) {
    console.error("Error loading tasks:", error);
  }
  return defaultTasks;
};

function App() {
  const [tasks, setTasks] = useState(loadTasks());
  const [taskToEdit, setTaskToEdit] = useState(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleDeleteTask = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks(tasks.filter((task) => task.id !== id));
    }
  };

  const handleToggleDone = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  };

  const handleAddTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  const handleUpdateTask = (updatedTask) => {
    setTasks(
      tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)),
    );
    setTaskToEdit(null);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1 className="app-title">ToDo List</h1>
        <p className="app-subtitle">Organize your tasks simply</p>
      </header>
      <main className="app-main">
        <TaskForm
          AddEdit={taskToEdit ? handleUpdateTask : handleAddTask}
          taskToEdit={taskToEdit}
          onCancel={() => setTaskToEdit(null)}
        />
        <TaskList
          tasks={tasks}
          deletetask={handleDeleteTask}
          toggleDone={handleToggleDone}
          setTaskToEdit={setTaskToEdit}
        />
      </main>
    </div>
  );
}

export default App;
