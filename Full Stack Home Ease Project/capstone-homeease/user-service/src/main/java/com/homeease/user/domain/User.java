package com.homeease.user.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String fullName;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private String role; // Values: "CUSTOMER", "TECHNICIAN", "ADMIN"

    // 👇 NAYI FIELDS YAHAN ADD KI HAIN
    @Column(length = 500,nullable=false) // Address lamba ho sakta hai isliye length badha di
    private String address;

    @Column(length = 15,nullable=false) // Phone number ke liye safe length
    private String phone;
      // 👇 Added to receive from frontend


    private LocalDateTime createdAt = LocalDateTime.now();
}