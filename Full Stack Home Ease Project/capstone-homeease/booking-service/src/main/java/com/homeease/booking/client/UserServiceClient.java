package com.homeease.booking.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "USER-SERVICE")
public interface UserServiceClient {
    // Yeh user-service se customer ki details layega
    @GetMapping("/api/auth/{id}")
    Object getUserById(@PathVariable("id") Long id);
}