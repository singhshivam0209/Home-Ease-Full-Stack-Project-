package com.homeease.catalog.controller;

import com.homeease.catalog.model.ServiceCategory;
import com.homeease.catalog.service.CatalogService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/catalog")
public class CatalogController {

    private final CatalogService catalogService;

    // Ab direct Repository nahi, Service use ho rahi hai
    public CatalogController(CatalogService catalogService) {
        this.catalogService = catalogService;
    }

    // 1. ADD SERVICE
    @PostMapping("/add")
    public ResponseEntity<ServiceCategory> addService(@RequestBody ServiceCategory serviceCategory) {
        ServiceCategory savedCategory = catalogService.addService(serviceCategory);
        return new ResponseEntity<>(savedCategory, HttpStatus.CREATED);
    }

    // 2. GET ALL SERVICES
    @GetMapping("/all")
    public ResponseEntity<List<ServiceCategory>> getAllServices() {
        List<ServiceCategory> allServices = catalogService.getAllServices();
        return new ResponseEntity<>(allServices, HttpStatus.OK);
    }

    // 3. UPDATE SERVICE
    @PutMapping("/update/{id}")
    public ResponseEntity<ServiceCategory> updateService(@PathVariable Long id, @RequestBody Map<String, Object> updateData) {
        ServiceCategory updatedCategory = catalogService.updateService(id, updateData);
        return new ResponseEntity<>(updatedCategory, HttpStatus.OK);
    }

    // 4. DELETE SERVICE
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteService(@PathVariable Long id) {
        catalogService.deleteService(id);
        return new ResponseEntity<>("Service category deleted successfully", HttpStatus.OK);
    }
}