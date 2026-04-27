import StatusBadge from "./StatusBadge";
import { STATUSES, prettyLabel } from "../utils/constants";

function TaskTable({ tasks, role, onEdit, onDelete, onStatusChange }) {
  if (!tasks.length) {
    return <p className="empty-text">No tasks found.</p>;
  }

  const canEditFullTask = role === "admin" || role === "manager";
  const canDelete = role === "admin" || role === "manager";

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Task ID</th>
            <th>Title</th>
            <th>Description</th>
            <th>Module</th>
            <th>Assigned To</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Due Date</th>
            <th>Updated At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.id}</td>
              <td>{task.title}</td>
              <td>{task.description}</td>
              <td>{task.module}</td>
              <td>{task.assigned_to}</td>
              <td>{prettyLabel(task.priority)}</td>
              <td><StatusBadge status={task.status} /></td>
              <td>{task.due_date}</td>
              <td>{task.updated_at?.replace("T", " ").slice(0, 16)}</td>
              <td className="actions-cell">
                {canEditFullTask && <button className="small-btn" onClick={() => onEdit(task)}>Edit</button>}
                <select value={task.status} onChange={(e) => onStatusChange(task.id, e.target.value)}>
                  {STATUSES.map((status) => (
                    <option key={status} value={status}>{prettyLabel(status)}</option>
                  ))}
                </select>
                {canDelete && <button className="small-btn danger-btn" onClick={() => onDelete(task.id)}>Delete</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TaskTable;
