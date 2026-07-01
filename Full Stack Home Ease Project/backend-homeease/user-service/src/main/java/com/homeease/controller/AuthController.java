package com.homeease.controller;

import com.homeease.domain.User;
import com.homeease.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*") // Frontend se block hone se bachane ke liye
public class AuthController {

    private final UserRepository userRepository;

    // 1. REGISTER API
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        // Pehle check karo ki email pehle se exist toh nahi karti
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body("Error: Email is already registered!");
        }

        // Data database me save karo
        User savedUser = userRepository.save(user);
        return ResponseEntity.ok(savedUser);
    }

    // 2. LOGIN API
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody User loginRequest) {
        // Database se email dhundo
        Optional<User> existingUser = userRepository.findByEmail(loginRequest.getEmail());

        // Agar user mil gaya aur password match ho gaya
        if (existingUser.isPresent() && existingUser.get().getPassword().equals(loginRequest.getPassword())) {
            return ResponseEntity.ok(existingUser.get());
        }

        // Agar email ya password galat hai
        return ResponseEntity
                .status(HttpStatus.UNAUTHORIZED)
                .body("Error: Invalid email or password!");
    }
}