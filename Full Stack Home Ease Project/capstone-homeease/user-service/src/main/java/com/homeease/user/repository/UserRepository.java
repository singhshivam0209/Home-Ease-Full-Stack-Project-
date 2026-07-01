package com.homeease.user.repository;

import com.homeease.user.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // 1. Email se user dhundne ke liye (Login logic ke liye)
    Optional<User> findByEmail(String email);

    // 👇 2. NAYA METHOD: Role ke basis par users ki list nikalne ke liye
    // Iska use UserController mein Technicians fetch karne ke liye hoga
    List<User> findByRole(String role);
}