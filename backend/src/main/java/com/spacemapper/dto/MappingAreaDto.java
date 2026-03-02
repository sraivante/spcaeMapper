package com.spacemapper.dto;

import jakarta.validation.constraints.NotBlank;
import java.time.LocalDateTime;

public class MappingAreaDto {

    private Long id;

    @NotBlank(message = "Name is required")
    private String name;

    private String description;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private int sessionCount;
    private int stuffCount;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
    public int getSessionCount() { return sessionCount; }
    public void setSessionCount(int sessionCount) { this.sessionCount = sessionCount; }
    public int getStuffCount() { return stuffCount; }
    public void setStuffCount(int stuffCount) { this.stuffCount = stuffCount; }
}
