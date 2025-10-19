package com.example.tasky.Dto;

import com.example.tasky.Model.Status;
import com.example.tasky.Model.Task;

import java.time.LocalDate;
import java.util.List;

public class TaskDTO {

    private String title;
    private String description;
    private LocalDate dueDate;
    private Long statusId;
    private List<Long> tagIds; // ✅ Ajout de tagIds

    public TaskDTO() {}

    public TaskDTO(String title, String description, LocalDate dueDate, Long statusId, List<Long> tagIds) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.statusId = statusId;
        this.tagIds = tagIds;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public void setDueDate(LocalDate dueDate) {
        this.dueDate = dueDate;
    }

    public Long getStatusId() {
        return statusId;
    }

    public void setStatusId(Long statusId) {
        this.statusId = statusId;
    }

    public List<Long> getTagIds() {
        return tagIds;
    }

    public void setTagIds(List<Long> tagIds) {
        this.tagIds = tagIds;
    }

    // Convertir le DTO en Task
    public Task toTask(Status status) {
        Task task = new Task();
        task.setTitle(this.title);
        task.setDescription(this.description);
        task.setDueDate(this.dueDate);
        task.setStatus(status);
        return task;
    }
}
