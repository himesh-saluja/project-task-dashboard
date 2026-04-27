import { useEffect, useMemo, useState } from "react";
import FilterBar from "./components/FilterBar";
import TaskForm from "./components/TaskForm";
import TaskTable from "./components/TaskTable";
import { taskService } from "./services/taskService";

function App() {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [error, setError] = useState("");
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [authContext, setAuthContext] = useState({ role: "admin", userName: "Rahul Sharma" });
  const [filters, setFilters] = useState({ searchText: "", status: "", priority: "" });

  const pageSize = 5;

  const loadTasks = async () => {
    try {
      setError("");
      const data = await taskService.getTasks({ page, size: pageSize, status: filters.status, priority: filters.priority }, authContext);
      setTasks(data.content || []);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadTasks();
  }, [page, filters.status, filters.priority, authContext.role, authContext.userName]);

  const visibleTasks = useMemo(() => {
    const search = filters.searchText.toLowerCase();
    return tasks.filter((task) =>
      task.title.toLowerCase().includes(search) || task.assigned_to.toLowerCase().includes(search)
    );
  }, [tasks, filters.searchText]);

  const handleSubmit = async (task) => {
    try {
      setError("");
      if (selectedTask) {
        await taskService.updateTask(selectedTask.id, task, authContext);
        setSelectedTask(null);
      } else {
        await taskService.createTask(task, authContext);
      }
      setPage(0);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      setError("");
      await taskService.deleteTask(id, authContext);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      setError("");
      await taskService.updateTaskStatus(id, status, authContext);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleFilterChange = (field, value) => {
    setPage(0);
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const resetFilters = () => {
    setPage(0);
    setFilters({ searchText: "", status: "", priority: "" });
  };

  const canShowForm = authContext.role === "admin" || authContext.role === "manager";

  return (
    <main className="app-container">
      <section className="page-header">
        <div>
          <h1>Project Task Dashboard</h1>
          <p>React frontend connected to Java Spring Boot in-memory backend.</p>
        </div>
        <div className="role-panel">
          <label>Role</label>
          <select value={authContext.role} onChange={(e) => setAuthContext((prev) => ({ ...prev, role: e.target.value }))}>
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="user">User</option>
          </select>
          <label>User</label>
          <input value={authContext.userName} onChange={(e) => setAuthContext((prev) => ({ ...prev, userName: e.target.value }))} />
        </div>
      </section>

      {error && <div className="error-box">{error}</div>}

      {canShowForm ? (
        <TaskForm selectedTask={selectedTask} onSubmit={handleSubmit} onCancel={() => setSelectedTask(null)} />
      ) : (
        <div className="info-box">User role can view assigned tasks and update status only.</div>
      )}

      <section className="dashboard-card">
        <div className="section-header">
          <h2>Task List</h2>
          <span>Page {page + 1} of {totalPages}</span>
        </div>

        <FilterBar filters={filters} onFilterChange={handleFilterChange} onReset={resetFilters} />

        <TaskTable
          tasks={visibleTasks}
          role={authContext.role}
          onEdit={(task) => setSelectedTask(task)}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />

        <div className="pagination">
          <button className="secondary-btn" disabled={page === 0} onClick={() => setPage((prev) => prev - 1)}>Previous</button>
          <button className="secondary-btn" disabled={page + 1 >= totalPages} onClick={() => setPage((prev) => prev + 1)}>Next</button>
        </div>
      </section>
    </main>
  );
}

export default App;
