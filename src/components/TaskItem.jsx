import React, { useState } from "react";

const TaskItem = ({ task, deletetask, toggleDone, setTaskToEdit }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className={`task-item ${task.done ? "is-done" : ""}`}>
      <div
        className="task-item-header"
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => e.key === "Enter" && setOpen(!open)}
        role="button"
        tabIndex={0}
        aria-expanded={open}
      >
        <div
          className="task-item-check"
          onClick={(e) => {
            e.stopPropagation();
            toggleDone(task.id);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggleDone(task.id);
            }
          }}
          role="button"
          tabIndex={0}
          aria-label={task.done ? "Mark as not done" : "Mark as done"}
        >
          {task.done && (
            <svg
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M2 6l3 3 5-6" />
            </svg>
          )}
        </div>
        <h3 className="task-item-title">{task.title}</h3>
      </div>
      {open && (
        <div className="task-item-body">
          <p className="task-item-description">{task.description}</p>
          <div className="task-item-actions">
            <button
              type="button"
              className="btn btn-done"
              onClick={() => toggleDone(task.id)}
            >
              {task.done ? "To do" : "Done"}
            </button>
            <button
              type="button"
              className="btn btn-edit"
              onClick={() => setTaskToEdit(task)}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn btn-delete"
              onClick={() => deletetask(task.id)}
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskItem;
