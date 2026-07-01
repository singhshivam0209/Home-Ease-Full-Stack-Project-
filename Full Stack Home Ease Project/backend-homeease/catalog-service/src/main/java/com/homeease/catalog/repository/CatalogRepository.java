package com.homeease.catalog.repository;

import com.homeease.catalog.model.ServiceCategory;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CatalogRepository extends JpaRepository<ServiceCategory, Long> {}
