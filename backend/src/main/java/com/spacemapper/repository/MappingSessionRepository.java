package com.spacemapper.repository;

import com.spacemapper.domain.entity.MappingSession;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MappingSessionRepository extends JpaRepository<MappingSession, Long> {
    List<MappingSession> findByAreaIdOrderByStartedAtDesc(Long areaId);
}
