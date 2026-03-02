package com.spacemapper.repository;

import com.spacemapper.domain.entity.StuffLocation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface StuffLocationRepository extends JpaRepository<StuffLocation, Long> {
    List<StuffLocation> findByAreaId(Long areaId);

    @Query("SELECT s FROM StuffLocation s WHERE LOWER(s.name) LIKE LOWER(CONCAT('%', :query, '%')) " +
           "OR LOWER(s.description) LIKE LOWER(CONCAT('%', :query, '%'))")
    List<StuffLocation> searchByNameOrDescription(String query);
}
