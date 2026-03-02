package com.spacemapper.service;

import com.spacemapper.domain.entity.MappingArea;
import com.spacemapper.domain.entity.MappingPoint;
import com.spacemapper.domain.entity.MappingSession;
import com.spacemapper.dto.MappingPointDto;
import com.spacemapper.dto.MappingSessionDto;
import com.spacemapper.repository.MappingAreaRepository;
import com.spacemapper.repository.MappingPointRepository;
import com.spacemapper.repository.MappingSessionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class MappingSessionService {

    private final MappingSessionRepository sessionRepo;
    private final MappingAreaRepository areaRepo;
    private final MappingPointRepository pointRepo;

    public MappingSessionService(MappingSessionRepository sessionRepo,
                                  MappingAreaRepository areaRepo,
                                  MappingPointRepository pointRepo) {
        this.sessionRepo = sessionRepo;
        this.areaRepo = areaRepo;
        this.pointRepo = pointRepo;
    }

    @Transactional(readOnly = true)
    public List<MappingSessionDto> getSessionsForArea(Long areaId) {
        return sessionRepo.findByAreaIdOrderByStartedAtDesc(areaId)
                .stream().map(this::toDto).toList();
    }

    @Transactional(readOnly = true)
    public MappingSessionDto getSessionWithPoints(Long sessionId) {
        MappingSession session = findById(sessionId);
        MappingSessionDto dto = toDto(session);
        dto.setPoints(pointRepo.findBySessionIdOrderBySequenceOrderAsc(sessionId)
                .stream().map(this::pointToDto).toList());
        return dto;
    }

    public MappingSessionDto startSession(Long areaId) {
        MappingArea area = areaRepo.findById(areaId)
                .orElseThrow(() -> new RuntimeException("Area not found: " + areaId));
        MappingSession session = new MappingSession();
        session.setArea(area);
        session.setStatus(MappingSession.SessionStatus.ACTIVE);
        return toDto(sessionRepo.save(session));
    }

    public MappingSessionDto endSession(Long sessionId) {
        MappingSession session = findById(sessionId);
        session.setStatus(MappingSession.SessionStatus.COMPLETED);
        session.setEndedAt(LocalDateTime.now());
        return toDto(sessionRepo.save(session));
    }

    public void deleteSession(Long sessionId) {
        MappingSession session = findById(sessionId);
        sessionRepo.delete(session);
    }

    public MappingPointDto addPoint(Long sessionId, MappingPointDto dto) {
        MappingSession session = findById(sessionId);
        if (session.getStatus() != MappingSession.SessionStatus.ACTIVE) {
            throw new RuntimeException("Session is not active");
        }
        int nextOrder = pointRepo.countBySessionId(sessionId) + 1;

        MappingPoint point = new MappingPoint();
        point.setSession(session);
        point.setLatitude(dto.getLatitude());
        point.setLongitude(dto.getLongitude());
        point.setSequenceOrder(nextOrder);
        return pointToDto(pointRepo.save(point));
    }

    public List<MappingPointDto> addPoints(Long sessionId, List<MappingPointDto> dtos) {
        MappingSession session = findById(sessionId);
        if (session.getStatus() != MappingSession.SessionStatus.ACTIVE) {
            throw new RuntimeException("Session is not active");
        }
        int nextOrder = pointRepo.countBySessionId(sessionId) + 1;

        List<MappingPoint> points = new java.util.ArrayList<>();
        for (MappingPointDto dto : dtos) {
            MappingPoint point = new MappingPoint();
            point.setSession(session);
            point.setLatitude(dto.getLatitude());
            point.setLongitude(dto.getLongitude());
            point.setSequenceOrder(nextOrder++);
            points.add(point);
        }
        return pointRepo.saveAll(points).stream().map(this::pointToDto).toList();
    }

    @Transactional(readOnly = true)
    public List<MappingPointDto> getAllPointsForArea(Long areaId) {
        List<MappingSession> sessions = sessionRepo.findByAreaIdOrderByStartedAtDesc(areaId);
        return sessions.stream()
                .flatMap(s -> pointRepo.findBySessionIdOrderBySequenceOrderAsc(s.getId()).stream())
                .map(this::pointToDto)
                .toList();
    }

    private MappingSession findById(Long id) {
        return sessionRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Session not found: " + id));
    }

    private MappingSessionDto toDto(MappingSession s) {
        MappingSessionDto dto = new MappingSessionDto();
        dto.setId(s.getId());
        dto.setAreaId(s.getArea().getId());
        dto.setStatus(s.getStatus().name());
        dto.setStartedAt(s.getStartedAt());
        dto.setEndedAt(s.getEndedAt());
        dto.setPointCount(s.getPoints().size());
        return dto;
    }

    private MappingPointDto pointToDto(MappingPoint p) {
        MappingPointDto dto = new MappingPointDto();
        dto.setId(p.getId());
        dto.setLatitude(p.getLatitude());
        dto.setLongitude(p.getLongitude());
        dto.setSequenceOrder(p.getSequenceOrder());
        dto.setRecordedAt(p.getRecordedAt());
        return dto;
    }
}
