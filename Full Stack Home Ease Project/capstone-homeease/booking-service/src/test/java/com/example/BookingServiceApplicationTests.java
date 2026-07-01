package com.example;

import com.homeease.booking.controller.BookingController;
import com.homeease.booking.model.JobBooking;
import com.homeease.booking.Repository.BookingRepository;
import org.apache.commons.configuration.ConfigurationException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.*;

class BookingServiceApplicationTests {

    @Mock
    private BookingRepository bookingRepository; // Service ki jagah ab Repository mock hogi

    @InjectMocks
    private BookingController bookingController;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    // Test Case 1: Successfully create a new booking
    @Test
    void testCreateBooking_Success() throws ConfigurationException {
        // Request payload
        JobBooking requestBooking = new JobBooking();
        requestBooking.setCustomerId(1L);
        requestBooking.setServiceId(2L);
        requestBooking.setDate(LocalDateTime.now().plusDays(1));
        requestBooking.setStatus("PENDING");

        // Expected saved object
        JobBooking savedBooking = new JobBooking();
        savedBooking.setId(100L);
        savedBooking.setCustomerId(1L);
        savedBooking.setServiceId(2L);
        savedBooking.setStatus("PENDING");

        // Mock repository save method
        when(bookingRepository.save(any(JobBooking.class))).thenReturn(savedBooking);

        ResponseEntity<JobBooking> response = bookingController.createBooking(requestBooking);

        assertEquals(HttpStatus.CREATED, response.getStatusCode());
        assertEquals(100L, response.getBody().getId());
        assertEquals("PENDING", response.getBody().getStatus());
        verify(bookingRepository, times(1)).save(any(JobBooking.class));
    }

    // Test Case 2: Successfully retrieve all bookings
    @Test
    void testGetAllBookings_Success() {
        JobBooking b1 = new JobBooking();
        b1.setId(101L);
        JobBooking b2 = new JobBooking();
        b2.setId(102L);

        // Mock repository findAll method
        when(bookingRepository.findAll()).thenReturn(Arrays.asList(b1, b2));

        ResponseEntity<List<JobBooking>> response = bookingController.getAllBookings();

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(2, response.getBody().size());
        verify(bookingRepository, times(1)).findAll();
    }

    // Test Case 3: Successfully update booking status
    @Test
    void testUpdateBookingStatus_Success() {
        // Existing booking in DB
        JobBooking existingBooking = new JobBooking();
        existingBooking.setId(101L);
        existingBooking.setStatus("PENDING");

        // Updated booking to return after save
        JobBooking updatedBooking = new JobBooking();
        updatedBooking.setId(101L);
        updatedBooking.setStatus("COMPLETED");

        // Mock repository findById and save methods
        when(bookingRepository.findById(101L)).thenReturn(Optional.of(existingBooking));
        when(bookingRepository.save(any(JobBooking.class))).thenReturn(updatedBooking);

        // Assuming controller handles PUT request like this: updateBooking(Long id, String status)
        ResponseEntity<JobBooking> response = bookingController.updateBooking(101L, java.util.Map.of("status", "COMPLETED"));

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("COMPLETED", response.getBody().getStatus());
        verify(bookingRepository, times(1)).findById(101L);
        verify(bookingRepository, times(1)).save(existingBooking);
    }
}