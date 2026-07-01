package com.homeease.booking.service;

import com.homeease.booking.model.JobBooking;
import java.util.List;
import java.util.Map;

public interface BookingService {
    JobBooking createBooking(JobBooking booking);
    JobBooking updateBookingStatus(Long id, Map<String, String> updateData);
    List<JobBooking> getAllBookings();
    List<JobBooking> getBookingsByStatus(String status);
    JobBooking acceptBooking(Long id);
    JobBooking completeBooking(Long id);
    JobBooking getBookingById(Long id);

    // 👇 NAYE METHODS JO CONTROLLER MEIN USE HO RAHE HAIN
    List<JobBooking> getBookingsByEmail(String email); // My Bookings ke liye
    JobBooking updatePaymentStatus(Long id, String method); // Payment update ke liye
}