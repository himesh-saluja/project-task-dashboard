import { useEffect, useState } from "react";
import { MODULES, PRIORITIES, STATUSES, prettyLabel } from "../utils/constants";

const initialState = {
  title: "",
  description: "",
  module: "Authentication",
  assigned_to: "",
  priority: "",
  status: "",
  due_date: ""
};

function TaskForm({ selectedTask, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(selectedTask || initialState);
    setErrors({});
  }, [selectedTask]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.title.trim()) nextErrors.title = "Title is required";
    if (!formData.description.trim()) nextErrors.description = "Description is required";
    if (!formData.assigned_to.trim()) nextErrors.assigned_to = "Assigned To is required";
    if (!formData.priority) nextErrors.priority = "Priority is required";
    if (!formData.status) nextErrors.status = "Status is required";
    if (!formData.due_date) nextErrors.due_date = "Due date is required";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
    if (!selectedTask) setFormData(initialState);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>{selectedTask ? "Edit Task" : "Create Task"}</h2>
      <div className="form-grid">
        <div className="form-field">
          <label>Title *</label>
          <input value={formData.title} onChange={(e) => handleChange("title", e.target.value)} />
          {errors.title && <span>{errors.title}</span>}
        </div>

        <div className="form-field">
          <label>Description *</label>
          <input value={formData.description} onChange={(e) => handleChange("description", e.target.value)} />
          {errors.description && <span>{errors.description}</span>}
        </div>

        <div className="form-field">
          <label>Module</label>
          <select value={formData.module} onChange={(e) => handleChange("module", e.target.value)}>
            {MODULES.map((module) => <option key={module} value={module}>{module}</option>)}
          </select>
        </div>

        <div className="form-field">
          <label>Assigned To *</label>
          <input value={formData.assigned_to} onChange={(e) => handleChange("assigned_to", e.target.value)} />
          {errors.assigned_to && <span>{errors.assigned_to}</span>}
        </div>

        <div className="form-field">
          <label>Priority *</label>
          <select value={formData.priority} onChange={(e) => handleChange("priority", e.target.value)}>
            <option value="">Select Priority</option>
            {PRIORITIES.map((priority) => <option key={priority} value={priority}>{prettyLabel(priority)}</option>)}
          </select>
          {errors.priority && <span>{errors.priority}</span>}
        </div>

        <div className="form-field">
          <label>Status *</label>
          <select value={formData.status} onChange={(e) => handleChange("status", e.target.value)}>
            <option value="">Select Status</option>
            {STATUSES.map((status) => <option key={status} value={status}>{prettyLabel(status)}</option>)}
          </select>
          {errors.status && <span>{errors.status}</span>}
        </div>

        <div className="form-field">
          <label>Due Date *</label>
          <input type="date" value={formData.due_date} onChange={(e) => handleChange("due_date", e.target.value)} />
          {errors.due_date && <span>{errors.due_date}</span>}
        </div>
      </div>

      <div className="form-actions">
        <button className="primary-btn" type="submit">{selectedTask ? "Update Task" : "Create Task"}</button>
        {selectedTask && <button className="secondary-btn" type="button" onClick={onCancel}>Cancel Edit</button>}
      </div>
    </form>
  );
}

export default TaskForm;
