package com.spacemapper.dto;

import java.time.LocalDateTime;
import java.util.List;

public class MappingSessionDto {

    private Long id;
    private Long areaId;
    private String status;
    private LocalDateTime startedAt;
    private LocalDateTime endedAt;
    private int pointCount;
    private List<MappingPointDto> points;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getAreaId() { return areaId; }
    public void setAreaId(Long areaId) { this.areaId = areaId; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getStartedAt() { return startedAt; }
    public void setStartedAt(LocalDateTime startedAt) { this.startedAt = startedAt; }
    public LocalDateTime getEndedAt() { return endedAt; }
    public void setEndedAt(LocalDateTime endedAt) { this.endedAt = endedAt; }
    public int getPointCount() { return pointCount; }
    public void setPointCount(int pointCount) { this.pointCount = pointCount; }
    public List<MappingPointDto> getPoints() { return points; }
    public void setPoints(List<MappingPointDto> points) { this.points = points; }
}
