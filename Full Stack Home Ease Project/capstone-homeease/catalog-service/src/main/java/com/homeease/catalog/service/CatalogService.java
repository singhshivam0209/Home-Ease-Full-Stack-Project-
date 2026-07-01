package com.homeease.catalog.service;

import com.homeease.catalog.model.ServiceCategory;
import java.util.List;
import java.util.Map;

public interface CatalogService {
    ServiceCategory addService(ServiceCategory serviceCategory);
    List<ServiceCategory> getAllServices();
    ServiceCategory updateService(Long id, Map<String, Object> updateData);
    void deleteService(Long id);
}