package com.example.taskdashboard.dto;

import com.example.taskdashboard.model.Priority;
import com.example.taskdashboard.model.TaskStatus;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public class TaskRequest {
    @NotBlank(message = "title is required")
    private String title;

    @NotBlank(message = "description is required")
    private String description;

    @NotBlank(message = "module is required")
    private String module;

    @JsonProperty("assigned_to")
    @NotBlank(message = "assigned_to is required")
    private String assignedTo;

    @NotNull(message = "priority is required")
    private Priority priority;

    @NotNull(message = "status is required")
    private TaskStatus status;

    @JsonProperty("due_date")
    @NotNull(message = "due_date is required")
    @FutureOrPresent(message = "due_date must be today or in the future")
    private LocalDate dueDate;

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getModule() { return module; }
    public void setModule(String module) { this.module = module; }
    public String getAssignedTo() { return assignedTo; }
    public void setAssignedTo(String assignedTo) { this.assignedTo = assignedTo; }
    public Priority getPriority() { return priority; }
    public void setPriority(Priority priority) { this.priority = priority; }
    public TaskStatus getStatus() { return status; }
    public void setStatus(TaskStatus status) { this.status = status; }
    public LocalDate getDueDate() { return dueDate; }
    public void setDueDate(LocalDate dueDate) { this.dueDate = dueDate; }
}
