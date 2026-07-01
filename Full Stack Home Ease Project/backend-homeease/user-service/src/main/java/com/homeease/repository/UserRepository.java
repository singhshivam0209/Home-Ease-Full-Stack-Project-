package com.homeease.repository;

import com.homeease.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    // Email se user dhundne ke liye custom method
    Optional<User> findByEmail(String email);
}