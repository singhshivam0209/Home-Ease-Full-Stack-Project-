package com.homeease.review.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "reviews")
public class Review {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 🎯 SYSTEMATIC COLUMNS: React dropdown inputs se aane wali absolute data mapping
    @Column(name = "booking_id", nullable = false)
    private Long bookingId;    // Alag-alag job booking ids k liye separately systematically save hoga data

    @Column(name = "customer_id")
    private Long customerId;   // Preserved: Optional system customer link identity

    @Column(name = "technician_id", nullable = false)
    private Long technicianId; // Post-service review tracking constraint for technician dashboards

    @Column(name = "customer_email", nullable = false)
    private String customerEmail;

    @Column(nullable = false)
    private Integer rating;

    @Column(columnDefinition = "TEXT")
    private String comment;

    // 🎯 PRESERVED FUNCTIONALITY: Records historical creation logs automatically
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}