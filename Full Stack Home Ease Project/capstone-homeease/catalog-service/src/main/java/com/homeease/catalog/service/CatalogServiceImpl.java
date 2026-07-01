package com.homeease.catalog.service;

import com.homeease.catalog.exception.ResourceNotFoundException;
import com.homeease.catalog.model.ServiceCategory;
import com.homeease.catalog.repository.CatalogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class CatalogServiceImpl implements CatalogService {

    private final CatalogRepository catalogRepository;

    @Override
    public ServiceCategory addService(ServiceCategory serviceCategory) {
        return catalogRepository.save(serviceCategory);
    }

    @Override
    public List<ServiceCategory> getAllServices() {
        return catalogRepository.findAll();
    }

    @Override
    public ServiceCategory updateService(Long id, Map<String, Object> updateData) {
        // Pehle check karenge ki wo service database me hai ya nahi
        ServiceCategory category = catalogRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Error: Service category not found with ID: " + id));

        // Agar mil gayi, tabhi update karenge
        if (updateData.containsKey("name")) {
            category.setName((String) updateData.get("name"));
        }
        if (updateData.containsKey("basePrice")) {
            category.setBasePrice(Double.valueOf(updateData.get("basePrice").toString()));
        }
        if (updateData.containsKey("description")) {
            category.setDescription((String) updateData.get("description"));
        }
        if (updateData.containsKey("icon")) {
            category.setIcon((String) updateData.get("icon"));
        }

        return catalogRepository.save(category);
    }

    @Override
    public void deleteService(Long id) {
        if (!catalogRepository.existsById(id)) {
            throw new ResourceNotFoundException("Error: Cannot delete, service category not found with ID: " + id);
        }
        catalogRepository.deleteById(id);
    }
}