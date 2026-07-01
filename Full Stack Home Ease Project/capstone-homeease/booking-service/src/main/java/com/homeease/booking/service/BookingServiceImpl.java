package com.homeease.booking.service;

import com.homeease.booking.exception.BookingNotFoundException;
import com.homeease.booking.model.JobBooking;
import com.homeease.booking.Repository.BookingRepository; // Preserved your exact repository package capitalization
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;

    @Override
    public JobBooking getBookingById(Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new BookingNotFoundException("Error: Booking not found with ID: " + id));
    }

    @Override
    public JobBooking createBooking(JobBooking booking) {
        // Logical Reason: Controller mein price set hone ke baad ye database mein save hoga
        return bookingRepository.save(booking);
    }

    @Override
    public JobBooking updateBookingStatus(Long id, Map<String, String> updateData) {
        JobBooking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new BookingNotFoundException("Error: Booking not found with ID: " + id));

        if (updateData.containsKey("status")) {
            // 👇 FIXED FOR FRONTEND COMPATIBILITY: Converting to upper-case automatically
            // Logical Reason: React simulation buttons se aane wale status inputs database lookup values se safe-match ho sakein
            booking.setStatus(updateData.get("status").toUpperCase());
        }

        return bookingRepository.save(booking);
    }

    @Override
    public List<JobBooking> getAllBookings() {
        return bookingRepository.findAll();
    }

    @Override
    public List<JobBooking> getBookingsByStatus(String status) {
        return bookingRepository.findByStatus(status.toUpperCase());
    }

    @Override
    public JobBooking acceptBooking(Long id) {
        JobBooking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new BookingNotFoundException("Error: Booking not found with ID: " + id));

        booking.setStatus("ACCEPTED");
        return bookingRepository.save(booking);
    }

    @Override
    public JobBooking completeBooking(Long id) {
        JobBooking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new BookingNotFoundException("Error: Booking not found with ID: " + id));

        booking.setStatus("COMPLETED");
        return bookingRepository.save(booking);
    }

    // 👇 USER HISTORY ENDPOINT LOGIC
    @Override
    public List<JobBooking> getBookingsByEmail(String email) {
        // Reasoning: Frontend ka /my-bookings list dashboard framework iska use karega
        return bookingRepository.findByCustomerEmail(email);
    }

    // 👇 PAYMENT TRANSACTION STATUS GATEWAY LOGIC
    @Override
    public JobBooking updatePaymentStatus(Long id, String method) {
        JobBooking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new BookingNotFoundException("Error: Booking not found with ID: " + id));

        booking.setPaymentStatus("PAID");
        booking.setPaymentMethod(method.toUpperCase());

        // Logical reasoning: Payment confirm hote hi record state transactional table mein update ho jani chahiye
        return bookingRepository.save(booking);
    }
}