package com.example;

import com.homeease.catalog.controller.CatalogController;
import com.homeease.catalog.model.ServiceCategory;
import com.homeease.catalog.repository.CatalogRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.*;

class CatalogServiceApplicationTests {

    @Mock
    private CatalogRepository catalogRepository;

    @InjectMocks
    private CatalogController catalogController;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    // Test Case 1: Successfully fetch all service categories
    @Test
    void testGetAllServices_Success() {
        ServiceCategory category1 = new ServiceCategory();
        category1.setId(1L);
        category1.setName("Plumbing");

        ServiceCategory category2 = new ServiceCategory();
        category2.setId(2L);
        category2.setName("Electrical");

        when(catalogRepository.findAll()).thenReturn(Arrays.asList(category1, category2));

        ResponseEntity<List<ServiceCategory>> response = catalogController.getAllServices();

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(2, response.getBody().size());
        verify(catalogRepository, times(1)).findAll();
    }

    // Test Case 2: Successfully add a new service category
    @Test
    void testAddService_Success() {
        ServiceCategory newCategory = new ServiceCategory();
        newCategory.setName("Cleaning");
        newCategory.setBasePrice(499.0);

        ServiceCategory savedCategory = new ServiceCategory();
        savedCategory.setId(3L);
        savedCategory.setName("Cleaning");
        savedCategory.setBasePrice(499.0);

        when(catalogRepository.save(any(ServiceCategory.class))).thenReturn(savedCategory);

        ResponseEntity<ServiceCategory> response = catalogController.addService(newCategory);

        assertEquals(HttpStatus.CREATED, response.getStatusCode());
        assertEquals(3L, response.getBody().getId());
        assertEquals("Cleaning", response.getBody().getName());
    }

    // Test Case 3: Successfully delete a service category
    @Test
    void testDeleteService_Success() {
        doNothing().when(catalogRepository).deleteById(anyLong());

        ResponseEntity<String> response = catalogController.deleteService(1L);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("Service category deleted successfully", response.getBody());
        verify(catalogRepository, times(1)).deleteById(1L);
    }
}