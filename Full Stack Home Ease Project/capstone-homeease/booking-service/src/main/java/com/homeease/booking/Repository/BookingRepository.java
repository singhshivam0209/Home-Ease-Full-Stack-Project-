package com.homeease.booking.Repository;

import com.homeease.booking.model.JobBooking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository // 🎯 PRESERVED: Explicit annotation to firmly mark this class as a Spring Data component
public interface BookingRepository extends JpaRepository<JobBooking, Long> {

    // 1. Status ke basis par bookings dhundne ke liye (Purana Feature)
    // 🎯 BOUND TO SIMULATION ENGINE:Mails dataset lists matching statuses like NEW, CONFIRMED, IN_PROGRESS, COMPLETED
    List<JobBooking> findByStatus(String status);

    // 👇 2. NAYA METHOD: Customer ke email se uski history nikalne ke liye
    // Reasoning: Spring isse "SELECT * FROM bookings WHERE customer_email = ?" query bana dega
    // 🎯 BOUND TO MY-BOOKINGS COMPONENT: Feeds rows data array directly to frontend dashboards
    List<JobBooking> findByCustomerEmail(String customerEmail);
}