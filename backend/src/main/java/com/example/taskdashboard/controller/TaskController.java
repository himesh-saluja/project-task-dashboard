package com.example.taskdashboard.controller;

import com.example.taskdashboard.dto.PagedResponse;
import com.example.taskdashboard.dto.StatusUpdateRequest;
import com.example.taskdashboard.dto.TaskRequest;
import com.example.taskdashboard.model.Priority;
import com.example.taskdashboard.model.Task;
import com.example.taskdashboard.model.TaskStatus;
import com.example.taskdashboard.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {
    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    @GetMapping
    public PagedResponse<Task> getAllTasks(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(required = false) TaskStatus status,
            @RequestParam(required = false) Priority priority,
            @RequestHeader(value = "X-Role", defaultValue = "user") String role,
            @RequestHeader(value = "X-User", defaultValue = "") String userName
    ) {
        return taskService.getAllTasks(page, size, status, priority, role, userName);
    }

    @GetMapping("/{id}")
    public Task getTaskById(
            @PathVariable Long id,
            @RequestHeader(value = "X-Role", defaultValue = "user") String role,
            @RequestHeader(value = "X-User", defaultValue = "") String userName
    ) {
        return taskService.getTaskById(id, role, userName);
    }

    @PostMapping
    public ResponseEntity<Task> createTask(
            @Valid @RequestBody TaskRequest request,
            @RequestHeader(value = "X-Role", defaultValue = "user") String role
    ) {
        return ResponseEntity.status(HttpStatus.CREATED).body(taskService.createTask(request, role));
    }

    @PutMapping("/{id}")
    public Task updateTask(
            @PathVariable Long id,
            @Valid @RequestBody TaskRequest request,
            @RequestHeader(value = "X-Role", defaultValue = "user") String role
    ) {
        return taskService.updateTask(id, request, role);
    }

    @PatchMapping("/{id}/status")
    public Task updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusUpdateRequest request,
            @RequestHeader(value = "X-Role", defaultValue = "user") String role,
            @RequestHeader(value = "X-User", defaultValue = "") String userName
    ) {
        return taskService.updateStatus(id, request.getStatus(), role, userName);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(
            @PathVariable Long id,
            @RequestHeader(value = "X-Role", defaultValue = "user") String role
    ) {
        taskService.deleteTask(id, role);
        return ResponseEntity.noContent().build();
    }
}
