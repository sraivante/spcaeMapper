package com.spacemapper.controller;

import com.spacemapper.dto.MappingAreaDto;
import com.spacemapper.service.MappingAreaService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/areas")
public class MappingAreaController {

    private final MappingAreaService areaService;

    public MappingAreaController(MappingAreaService areaService) {
        this.areaService = areaService;
    }

    @GetMapping
    public List<MappingAreaDto> getAllAreas() {
        return areaService.getAllAreas();
    }

    @GetMapping("/{id}")
    public MappingAreaDto getArea(@PathVariable Long id) {
        return areaService.getArea(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MappingAreaDto createArea(@Valid @RequestBody MappingAreaDto dto) {
        return areaService.createArea(dto);
    }

    @PutMapping("/{id}")
    public MappingAreaDto updateArea(@PathVariable Long id, @Valid @RequestBody MappingAreaDto dto) {
        return areaService.updateArea(id, dto);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteArea(@PathVariable Long id) {
        areaService.deleteArea(id);
    }
}
