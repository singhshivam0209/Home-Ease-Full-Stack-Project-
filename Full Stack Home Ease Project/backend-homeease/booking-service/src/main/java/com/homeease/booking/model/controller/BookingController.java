package com.homeease.booking.controller;

import com.homeease.booking.model.JobBooking;
import com.homeease.booking.repository.BookingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {
    private final BookingRepository repository;

    @PostMapping("/create")
    public ResponseEntity<JobBooking> createBooking(@RequestBody JobBooking booking) {
        return ResponseEntity.ok(repository.save(booking));
    }

    @GetMapping("/all")
    public ResponseEntity<List<JobBooking>> getAllBookings() {
        return ResponseEntity.ok(repository.findAll());
    }
}