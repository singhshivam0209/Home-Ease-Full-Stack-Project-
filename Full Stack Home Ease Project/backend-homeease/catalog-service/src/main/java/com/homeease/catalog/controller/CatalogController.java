package com.homeease.catalog.controller;

import com.homeease.catalog.model.ServiceCategory;
import com.homeease.catalog.repository.CatalogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/catalog")
@RequiredArgsConstructor
public class CatalogController {
    private final CatalogRepository repository;

    @GetMapping("/services")
    public ResponseEntity<List<ServiceCategory>> getAllServices() {
        return ResponseEntity.ok(repository.findAll());
    }

    @PostMapping("/add")
    public ResponseEntity<ServiceCategory> addService(@RequestBody ServiceCategory category) {
        return ResponseEntity.ok(repository.save(category));
    }
}