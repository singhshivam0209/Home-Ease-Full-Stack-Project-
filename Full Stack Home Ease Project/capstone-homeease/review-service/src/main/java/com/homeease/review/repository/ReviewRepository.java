package com.homeease.review.repository;

import com.homeease.review.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {

    // 🎯 ZERO CONTENT LOSS: All your custom query methods preserved
    List<Review> findByTechnicianId(Long technicianId);
    List<Review> findByBookingId(Long bookingId);
    List<Review> findByCustomerId(Long customerId);
    List<Review> findByCustomerEmail(String customerEmail);
}