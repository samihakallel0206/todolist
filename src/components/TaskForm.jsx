import React, { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { Form, Button } from "react-bootstrap";

const TaskForm = ({ AddEdit, taskToEdit, onCancel }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description);
    } else {
      setTitle("");
      setDescription("");
    }
    setShowError(false);
  }, [taskToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return setShowError(true);

    AddEdit({
      id: taskToEdit ? taskToEdit.id : uuidv4(),
      title,
      description,
      done: taskToEdit ? taskToEdit.done : false,
    });
    setTitle("");
    setDescription("");
    setShowError(false);
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
    setTitle("");
    setDescription("");
    setShowError(false);
  };
  return (
    <div className="task-form-card">
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Control
            type="text"
            placeholder="Task title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </Form.Group>
        {showError && (
          <div className="form-error">Please fill in the title</div>
        )}
        <Form.Group className="mb-3">
          <Form.Control
            type="text"
            placeholder="Description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Form.Group>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <Button variant="primary" type="submit">
            {taskToEdit ? "Update" : "Add"}
          </Button>
          {taskToEdit && (
            <Button variant="secondary" type="button" onClick={handleCancel}>
              Cancel
            </Button>
          )}
        </div>
      </Form>
    </div>
  );
};

export default TaskForm;
