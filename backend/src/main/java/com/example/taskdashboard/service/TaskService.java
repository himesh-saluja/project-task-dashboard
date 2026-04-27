package com.example.taskdashboard.service;

import com.example.taskdashboard.dto.PagedResponse;
import com.example.taskdashboard.dto.TaskRequest;
import com.example.taskdashboard.exception.ApiException;
import com.example.taskdashboard.model.Priority;
import com.example.taskdashboard.model.Task;
import com.example.taskdashboard.model.TaskStatus;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import java.util.stream.Collectors;

@Service
public class TaskService {
    private final Map<Long, Task> taskStore = new ConcurrentHashMap<>();
    private final AtomicLong idSequence = new AtomicLong(100);

    public TaskService() {
        seedData();
    }

    public PagedResponse<Task> getAllTasks(int page, int size, TaskStatus status, Priority priority, String role, String userName) {
        if (page < 0 || size <= 0) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "page must be >= 0 and size must be > 0");
        }

        List<Task> filtered = taskStore.values().stream()
                .filter(task -> isAdminOrManager(role) || isAssignedUser(task, userName))
                .filter(task -> status == null || task.getStatus() == status)
                .filter(task -> priority == null || task.getPriority() == priority)
                .sorted(Comparator.comparing(Task::getId).reversed())
                .collect(Collectors.toList());

        int fromIndex = Math.min(page * size, filtered.size());
        int toIndex = Math.min(fromIndex + size, filtered.size());
        List<Task> content = new ArrayList<>(filtered.subList(fromIndex, toIndex));
        int totalPages = filtered.isEmpty() ? 1 : (int) Math.ceil((double) filtered.size() / size);

        return new PagedResponse<>(content, page, size, filtered.size(), totalPages);
    }

    public Task getTaskById(Long id, String role, String userName) {
        Task task = taskStore.get(id);
        if (task == null) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Task not found with id: " + id);
        }
        if (!isAdminOrManager(role) && !isAssignedUser(task, userName)) {
            throw new ApiException(HttpStatus.FORBIDDEN, "You can view only tasks assigned to you");
        }
        return task;
    }

    public Task createTask(TaskRequest request, String role) {
        requireAdminOrManager(role, "Only admin or manager can create tasks");
        Task task = fromRequest(request);
        task.setId(idSequence.incrementAndGet());
        task.setCreatedAt(LocalDateTime.now());
        task.setUpdatedAt(LocalDateTime.now());
        taskStore.put(task.getId(), task);
        return task;
    }

    public Task updateTask(Long id, TaskRequest request, String role) {
        requireAdminOrManager(role, "Only admin or manager can update full task details");
        Task existing = taskStore.get(id);
        if (existing == null) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Task not found with id: " + id);
        }
        existing.setTitle(request.getTitle());
        existing.setDescription(request.getDescription());
        existing.setModule(request.getModule());
        existing.setAssignedTo(request.getAssignedTo());
        existing.setPriority(request.getPriority());
        existing.setStatus(request.getStatus());
        existing.setDueDate(request.getDueDate());
        existing.setUpdatedAt(LocalDateTime.now());
        return existing;
    }

    public Task updateStatus(Long id, TaskStatus status, String role, String userName) {
        Task existing = taskStore.get(id);
        if (existing == null) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Task not found with id: " + id);
        }

        if (!isAdminOrManager(role) && !isAssignedUser(existing, userName)) {
            throw new ApiException(HttpStatus.FORBIDDEN, "User can update status only for assigned tasks");
        }

        existing.setStatus(status);
        existing.setUpdatedAt(LocalDateTime.now());
        return existing;
    }

    public void deleteTask(Long id, String role) {
        requireAdminOrManager(role, "Only admin or manager can delete tasks");
        Task removed = taskStore.remove(id);
        if (removed == null) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Task not found with id: " + id);
        }
    }

    private Task fromRequest(TaskRequest request) {
        Task task = new Task();
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setModule(request.getModule());
        task.setAssignedTo(request.getAssignedTo());
        task.setPriority(request.getPriority());
        task.setStatus(request.getStatus());
        task.setDueDate(request.getDueDate());
        return task;
    }

    private void requireAdminOrManager(String role, String message) {
        if (!isAdminOrManager(role)) {
            throw new ApiException(HttpStatus.FORBIDDEN, message);
        }
    }

    private boolean isAdminOrManager(String role) {
        return "admin".equalsIgnoreCase(role) || "manager".equalsIgnoreCase(role);
    }

    private boolean isAssignedUser(Task task, String userName) {
        return userName != null && task.getAssignedTo() != null && task.getAssignedTo().equalsIgnoreCase(userName.trim());
    }

    private void seedData() {
        addSeed("Create login API integration", "Integrate frontend login form with backend API", "Authentication", "Rahul Sharma", Priority.high, TaskStatus.in_progress, LocalDate.now().plusDays(4));
        addSeed("Fix dashboard card alignment", "Improve dashboard responsiveness on tablet screens", "Dashboard", "Priya Verma", Priority.medium, TaskStatus.pending, LocalDate.now().plusDays(6));
        addSeed("Generate monthly report", "Create monthly sales report export module", "Reporting", "Amit Singh", Priority.critical, TaskStatus.blocked, LocalDate.now().plusDays(2));
        addSeed("Add invoice download", "Allow users to download invoice PDF", "Billing", "Sneha Rao", Priority.low, TaskStatus.completed, LocalDate.now().plusDays(8));
        addSeed("Notification email template", "Prepare reusable email template for reminders", "Notification", "Rahul Sharma", Priority.medium, TaskStatus.pending, LocalDate.now().plusDays(10));
        addSeed("User role settings", "Add UI support for user role settings", "User Management", "Priya Verma", Priority.high, TaskStatus.in_progress, LocalDate.now().plusDays(7));
    }

    private void addSeed(String title, String description, String module, String assignedTo, Priority priority, TaskStatus status, LocalDate dueDate) {
        Task task = new Task();
        task.setId(idSequence.incrementAndGet());
        task.setTitle(title);
        task.setDescription(description);
        task.setModule(module);
        task.setAssignedTo(assignedTo);
        task.setPriority(priority);
        task.setStatus(status);
        task.setDueDate(dueDate);
        task.setCreatedAt(LocalDateTime.now());
        task.setUpdatedAt(LocalDateTime.now());
        taskStore.put(task.getId(), task);
    }
}
