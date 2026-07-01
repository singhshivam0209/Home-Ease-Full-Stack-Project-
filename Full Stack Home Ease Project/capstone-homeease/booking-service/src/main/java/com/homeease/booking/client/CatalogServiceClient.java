package com.homeease.booking.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "CATALOG-SERVICE")
public interface CatalogServiceClient {
    // Yeh catalog-service se AC repair ya plumbing ki details layega
    @GetMapping("/api/catalog/{id}")
    Object getServiceCategoryById(@PathVariable("id") Long id);
}