package com.spacemapper.controller;

import com.spacemapper.dto.StuffLocationDto;
import com.spacemapper.service.StuffLocationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class StuffLocationController {

    private final StuffLocationService stuffService;

    public StuffLocationController(StuffLocationService stuffService) {
        this.stuffService = stuffService;
    }

    @GetMapping("/areas/{areaId}/stuff")
    public List<StuffLocationDto> getStuffForArea(@PathVariable Long areaId) {
        return stuffService.getStuffForArea(areaId);
    }

    @PostMapping("/areas/{areaId}/stuff")
    @ResponseStatus(HttpStatus.CREATED)
    public StuffLocationDto addStuff(@PathVariable Long areaId,
                                      @Valid @RequestBody StuffLocationDto dto) {
        return stuffService.addStuff(areaId, dto);
    }

    @GetMapping("/stuff/{id}")
    public StuffLocationDto getStuff(@PathVariable Long id) {
        return stuffService.getStuff(id);
    }

    @PutMapping("/stuff/{id}")
    public StuffLocationDto updateStuff(@PathVariable Long id,
                                         @Valid @RequestBody StuffLocationDto dto) {
        return stuffService.updateStuff(id, dto);
    }

    @DeleteMapping("/stuff/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteStuff(@PathVariable Long id) {
        stuffService.deleteStuff(id);
    }

    @GetMapping("/stuff/search")
    public List<StuffLocationDto> searchStuff(@RequestParam String q) {
        return stuffService.searchStuff(q);
    }
}
