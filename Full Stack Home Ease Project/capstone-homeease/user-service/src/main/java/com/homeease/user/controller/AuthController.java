package com.homeease.user.controller;

import com.homeease.user.domain.User;
import com.homeease.user.service.UserService;
import com.homeease.user.service.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth") // Iska URL wahi rahega
@RequiredArgsConstructor
public class AuthController {

    private final UserService userService;
    private final JwtService jwtService;

    // 1. REGISTER API
    @PostMapping("/register")
    public ResponseEntity<User> registerUser(@RequestBody User user) {
        User savedUser = userService.registerUser(user);
        return ResponseEntity.ok(savedUser);
    }

    // 2. LOGIN API
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> loginUser(@RequestBody User loginRequest) {
        User loggedInUser = userService.loginUser(loginRequest.getEmail(), loginRequest.getPassword());

        String token = jwtService.generateToken(loggedInUser.getEmail());

        Map<String, Object> response = new HashMap<>();

        // 👇 UPDATED HERE: Adding 'id' and 'email' in the response payload
        // Logical Reason: React frontend authentication validation completely relies on user.email and user.id
        response.put("token", token);
        response.put("id", loggedInUser.getId());         // 👈 Naya field: React payload database sync ke liye
        response.put("email", loggedInUser.getEmail());   // 👈 Naya field: React session check validation bypass karne ke liye
        response.put("fullName", loggedInUser.getFullName());
        response.put("role", loggedInUser.getRole());

        return ResponseEntity.ok(response);
    }
}