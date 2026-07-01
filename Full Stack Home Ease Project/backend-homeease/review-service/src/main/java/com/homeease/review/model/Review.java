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
    private Long bookingId;
    private String customerEmail;
    private Integer rating;
    private String comments;
    private LocalDateTime createdAt = LocalDateTime.now();
}