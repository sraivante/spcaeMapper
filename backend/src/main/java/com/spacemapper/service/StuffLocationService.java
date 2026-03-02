package com.spacemapper.service;

import com.spacemapper.domain.entity.MappingArea;
import com.spacemapper.domain.entity.StuffLocation;
import com.spacemapper.dto.StuffLocationDto;
import com.spacemapper.repository.MappingAreaRepository;
import com.spacemapper.repository.StuffLocationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class StuffLocationService {

    private final StuffLocationRepository stuffRepo;
    private final MappingAreaRepository areaRepo;

    public StuffLocationService(StuffLocationRepository stuffRepo, MappingAreaRepository areaRepo) {
        this.stuffRepo = stuffRepo;
        this.areaRepo = areaRepo;
    }

    @Transactional(readOnly = true)
    public List<StuffLocationDto> getStuffForArea(Long areaId) {
        return stuffRepo.findByAreaId(areaId).stream().map(this::toDto).toList();
    }

    @Transactional(readOnly = true)
    public List<StuffLocationDto> searchStuff(String query) {
        return stuffRepo.searchByNameOrDescription(query).stream().map(this::toDto).toList();
    }

    public StuffLocationDto addStuff(Long areaId, StuffLocationDto dto) {
        MappingArea area = areaRepo.findById(areaId)
                .orElseThrow(() -> new RuntimeException("Area not found: " + areaId));
        StuffLocation stuff = new StuffLocation();
        stuff.setArea(area);
        stuff.setName(dto.getName());
        stuff.setDescription(dto.getDescription());
        stuff.setLatitude(dto.getLatitude());
        stuff.setLongitude(dto.getLongitude());
        return toDto(stuffRepo.save(stuff));
    }

    public StuffLocationDto updateStuff(Long id, StuffLocationDto dto) {
        StuffLocation stuff = findById(id);
        stuff.setName(dto.getName());
        stuff.setDescription(dto.getDescription());
        stuff.setLatitude(dto.getLatitude());
        stuff.setLongitude(dto.getLongitude());
        return toDto(stuffRepo.save(stuff));
    }

    public void deleteStuff(Long id) {
        stuffRepo.delete(findById(id));
    }

    @Transactional(readOnly = true)
    public StuffLocationDto getStuff(Long id) {
        return toDto(findById(id));
    }

    private StuffLocation findById(Long id) {
        return stuffRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Stuff not found: " + id));
    }

    private StuffLocationDto toDto(StuffLocation s) {
        StuffLocationDto dto = new StuffLocationDto();
        dto.setId(s.getId());
        dto.setAreaId(s.getArea().getId());
        dto.setAreaName(s.getArea().getName());
        dto.setName(s.getName());
        dto.setDescription(s.getDescription());
        dto.setLatitude(s.getLatitude());
        dto.setLongitude(s.getLongitude());
        dto.setCreatedAt(s.getCreatedAt());
        dto.setUpdatedAt(s.getUpdatedAt());
        return dto;
    }
}
