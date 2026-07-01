package com.homeease.review.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "feedbacks")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Feedback {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private int rating; // 1 to 5 stars

    @Column(length = 500)
    private String comment;

    private LocalDateTime createdAt;

    // Record banne se pehle automatically time set karne ke liye
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}