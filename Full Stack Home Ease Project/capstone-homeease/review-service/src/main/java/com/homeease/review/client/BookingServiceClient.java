package com.homeease.review.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "BOOKING-SERVICE")
public interface BookingServiceClient {
    @GetMapping("/api/bookings/{id}")
    Object getBookingById(@PathVariable("id") Long id);
}