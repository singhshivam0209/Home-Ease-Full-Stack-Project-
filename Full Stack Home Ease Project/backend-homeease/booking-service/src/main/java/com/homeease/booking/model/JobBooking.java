package com.homeease.booking.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "bookings")
public class JobBooking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String customerName;
    private String customerPhone;
    private String serviceCategory;
    private String problemDescription;
    private String address;
    private String status = "NEW";
    private LocalDateTime requestedAt = LocalDateTime.now();
}