package com.spacemapper.service;

import com.spacemapper.domain.entity.MappingArea;
import com.spacemapper.dto.MappingAreaDto;
import com.spacemapper.repository.MappingAreaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class MappingAreaService {

    private final MappingAreaRepository areaRepo;

    public MappingAreaService(MappingAreaRepository areaRepo) {
        this.areaRepo = areaRepo;
    }

    @Transactional(readOnly = true)
    public List<MappingAreaDto> getAllAreas() {
        return areaRepo.findAll().stream().map(this::toDto).toList();
    }

    @Transactional(readOnly = true)
    public MappingAreaDto getArea(Long id) {
        return toDto(findById(id));
    }

    public MappingAreaDto createArea(MappingAreaDto dto) {
        MappingArea area = new MappingArea();
        area.setName(dto.getName());
        area.setDescription(dto.getDescription());
        return toDto(areaRepo.save(area));
    }

    public MappingAreaDto updateArea(Long id, MappingAreaDto dto) {
        MappingArea area = findById(id);
        area.setName(dto.getName());
        area.setDescription(dto.getDescription());
        return toDto(areaRepo.save(area));
    }

    public void deleteArea(Long id) {
        MappingArea area = findById(id);
        areaRepo.delete(area);
    }

    private MappingArea findById(Long id) {
        return areaRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Area not found: " + id));
    }

    private MappingAreaDto toDto(MappingArea area) {
        MappingAreaDto dto = new MappingAreaDto();
        dto.setId(area.getId());
        dto.setName(area.getName());
        dto.setDescription(area.getDescription());
        dto.setCreatedAt(area.getCreatedAt());
        dto.setUpdatedAt(area.getUpdatedAt());
        dto.setSessionCount(area.getSessions().size());
        dto.setStuffCount(area.getStuffLocations().size());
        return dto;
    }
}
