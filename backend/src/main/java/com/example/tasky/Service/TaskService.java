package com.example.tasky.Service;

import com.example.tasky.Model.Status;
import com.example.tasky.Model.Tag;
import com.example.tasky.Model.Task;
import com.example.tasky.Repository.StatusRepository;
import com.example.tasky.Repository.TagRepository;
import com.example.tasky.Repository.TaskRepository;
import com.example.tasky.Dto.TaskDTO;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.Set;

@Service
public class TaskService {

    private final TaskRepository taskRepository;
    private final StatusRepository statusRepository;
    private final TagRepository tagRepository;

    public TaskService(TaskRepository taskRepository, StatusRepository statusRepository, TagRepository tagRepository) {
        this.taskRepository = taskRepository;
        this.statusRepository = statusRepository;
        this.tagRepository = tagRepository;
    }

    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    public Optional<Task> getTaskById(Long id) {
        return taskRepository.findById(id);
    }

    public Task createTask(TaskDTO taskDTO) {
        Status status = statusRepository.findById(taskDTO.getStatusId())
                .orElseThrow(() -> new IllegalArgumentException("Invalid status ID"));

        Set<Tag> tags = fetchTagsByIds(taskDTO.getTagIds());

        Task task = taskDTO.toTask(status);
        task.setTags(tags);

        return taskRepository.save(task);
    }
    public Task updateTask(Long id, TaskDTO taskDTO) {
        return taskRepository.findById(id).map(task -> {
            task.setTitle(taskDTO.getTitle());
            task.setDescription(taskDTO.getDescription());
            task.setDueDate(taskDTO.getDueDate());

            Status status = statusRepository.findById(taskDTO.getStatusId())
                    .orElseThrow(() -> new IllegalArgumentException("Invalid status ID"));
            task.setStatus(status);

            return taskRepository.save(task);
        }).orElseThrow(() -> new IllegalArgumentException("Task not found"));
    }

    public void deleteTask(Long id) {
        taskRepository.deleteById(id);
    }

    private Set<Tag> fetchTagsByIds(List<Long> tagIds) {
        if (tagIds == null || tagIds.isEmpty()) {
            return Set.of(); // Retourne un ensemble vide si aucun tag
        }
        return Set.copyOf(tagRepository.findAllById(tagIds));
    }

}
