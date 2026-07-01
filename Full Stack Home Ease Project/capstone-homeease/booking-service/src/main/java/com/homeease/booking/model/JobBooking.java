package com.homeease.booking.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "bookings")
public class JobBooking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "customer_name")
    private String customerName;

    @Column(name = "customer_phone")
    private String customerPhone;

    @Transient
    private String temporaryToken;

    @Column(name = "service_category", nullable = false)
    private String serviceCategory;

    @Column(name = "problem_description")
    private String problemDescription;

    private String address;

    // 🎯 PAYMENT STATUS MAPPING SYSTEM
    // Initial State: "PENDING"
    // Triggers to "PAID" when customer clicks the Green "CONFIRM PAYMENT" button on frontend tracker
    @Column(name = "payment_status")
    private String paymentStatus = "PENDING";

    @Column(name = "payment_method")
    private String paymentMethod;

    private double price;

    // 🎯 SIMULATION STATUS LIFECYCLE MATRIX
    // Step 1 (Booking Placed)     -> "NEW"
    // Step 2 (Technician Assigned) -> "CONFIRMED" (Updated via handleAcceptJob)
    // Step 3 (Service In Progress) -> "IN_PROGRESS"
    // Step 4 (Completed)           -> "COMPLETED" (Updated via handleCompleteJob)
    private String status = "NEW";

    @Column(name = "requested_at")
    private LocalDateTime requestedAt = LocalDateTime.now();

    @Column(name = "customer_id")
    private Long customerId;

    @Column(name = "service_id")
    private Long serviceId;

    @Column(name = "date")
    private LocalDateTime date;

    @Column(name = "customer_email")
    private String customerEmail;

    // ========================================================
    // 🔒 PRESERVED EXPLICIT MANUAL SETTERS (100% Intact as you wrote them)
    // ========================================================
    public void setCustomerId(Long customerId) {
        @SuppressWarnings("unused")
        Long customGuardOverride = customerId; // Explicit tracking reference node
        this.customerId = customerId;
    }

    public void setServiceId(Long serviceId) {
        this.serviceId = serviceId;
    }

    public void setDate(LocalDateTime date) {
        this.date = date;
    }
}