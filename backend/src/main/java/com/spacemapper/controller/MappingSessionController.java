package com.spacemapper.controller;

import com.spacemapper.dto.MappingPointDto;
import com.spacemapper.dto.MappingSessionDto;
import com.spacemapper.service.MappingSessionService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class MappingSessionController {

    private final MappingSessionService sessionService;

    public MappingSessionController(MappingSessionService sessionService) {
        this.sessionService = sessionService;
    }

    @GetMapping("/areas/{areaId}/sessions")
    public List<MappingSessionDto> getSessionsForArea(@PathVariable Long areaId) {
        return sessionService.getSessionsForArea(areaId);
    }

    @PostMapping("/areas/{areaId}/sessions")
    @ResponseStatus(HttpStatus.CREATED)
    public MappingSessionDto startSession(@PathVariable Long areaId) {
        return sessionService.startSession(areaId);
    }

    @GetMapping("/sessions/{id}")
    public MappingSessionDto getSession(@PathVariable Long id) {
        return sessionService.getSessionWithPoints(id);
    }

    @PutMapping("/sessions/{id}/end")
    public MappingSessionDto endSession(@PathVariable Long id) {
        return sessionService.endSession(id);
    }

    @DeleteMapping("/sessions/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteSession(@PathVariable Long id) {
        sessionService.deleteSession(id);
    }

    @PostMapping("/sessions/{sessionId}/points")
    @ResponseStatus(HttpStatus.CREATED)
    public MappingPointDto addPoint(@PathVariable Long sessionId,
                                     @Valid @RequestBody MappingPointDto dto) {
        return sessionService.addPoint(sessionId, dto);
    }

    @PostMapping("/sessions/{sessionId}/points/batch")
    @ResponseStatus(HttpStatus.CREATED)
    public List<MappingPointDto> addPoints(@PathVariable Long sessionId,
                                            @Valid @RequestBody List<MappingPointDto> dtos) {
        return sessionService.addPoints(sessionId, dtos);
    }

    @GetMapping("/areas/{areaId}/points")
    public List<MappingPointDto> getAllPointsForArea(@PathVariable Long areaId) {
        return sessionService.getAllPointsForArea(areaId);
    }
}
