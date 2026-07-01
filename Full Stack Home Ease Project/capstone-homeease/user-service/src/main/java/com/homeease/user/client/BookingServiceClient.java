package com.homeease.user.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

// Yeh booking-service ko direct call karne ke kaam aayega
@FeignClient(name = "BOOKING-SERVICE")
public interface BookingServiceClient {

    @GetMapping("/api/bookings/user/{userId}")
    Object getUserBookings(@PathVariable("userId") Long userId);
}