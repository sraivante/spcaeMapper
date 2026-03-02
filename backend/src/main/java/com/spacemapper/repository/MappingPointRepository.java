package com.spacemapper.repository;

import com.spacemapper.domain.entity.MappingPoint;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MappingPointRepository extends JpaRepository<MappingPoint, Long> {
    List<MappingPoint> findBySessionIdOrderBySequenceOrderAsc(Long sessionId);
    int countBySessionId(Long sessionId);
}
