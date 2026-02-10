import React, { useState } from "react";
import TaskItem from "./TaskItem";

const TaskList = ({ tasks, deletetask, toggleDone, setTaskToEdit }) => {
  const [filter, setFilter] = useState("All");

  const tasksFilter = tasks.filter((tsk) => {
    if (filter === "Done") return tsk.done === true;
    if (filter === "UnDone") return tsk.done === false;
    return true;
  });

  return (
    <div>
      <div className="filter-tabs">
        <button
          type="button"
          className={`btn ${filter === "All" ? "active" : ""}`}
          onClick={() => setFilter("All")}
        >
          All
        </button>
        <button
          type="button"
          className={`btn ${filter === "Done" ? "active" : ""}`}
          onClick={() => setFilter("Done")}
        >
          Done
        </button>
        <button
          type="button"
          className={`btn ${filter === "UnDone" ? "active" : ""}`}
          onClick={() => setFilter("UnDone")}
        >
          To do
        </button>
      </div>
      <div className="task-list">
        {tasksFilter.length === 0 ? (
          <div className="empty-state">
            <strong>No tasks</strong>
            {filter !== "All"
              ? " No tasks match this filter."
              : " Add a task above to get started."}
          </div>
        ) : (
          tasksFilter.map((task) => (
            <TaskItem
              task={task}
              key={task.id}
              deletetask={deletetask}
              toggleDone={toggleDone}
              setTaskToEdit={setTaskToEdit}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;
