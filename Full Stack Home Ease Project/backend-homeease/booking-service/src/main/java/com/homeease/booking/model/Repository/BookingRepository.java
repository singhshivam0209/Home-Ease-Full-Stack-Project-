package com.homeease.booking.model.Repository;

import com.homeease.booking.model.JobBooking;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BookingRepository extends JpaRepository<JobBooking, Long> {
    List<JobBooking> findByStatus(String status);
}