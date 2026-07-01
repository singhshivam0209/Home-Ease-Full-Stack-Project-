package com.homeease.user.controller;

import com.homeease.user.client.BookingServiceClient;
import com.homeease.user.domain.User;
import com.homeease.user.repository.UserRepository;
import com.homeease.user.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor

public class UserController {

    private final UserService userService;
    private final UserRepository userRepository;
    private final BookingServiceClient bookingServiceClient;

    // 4. GET SINGLE USER BOOKINGS VIA FEIGN CLIENT
    @GetMapping("/bookings/{userId}")
    public ResponseEntity<Object> getUserBookingsFromBridge(@PathVariable Long userId) {
        // Yeh line piche se automatic Booking-Service ko call karegi
        Object bookings = bookingServiceClient.getUserBookings(userId);
        return new ResponseEntity<>(bookings, HttpStatus.OK);
    }

    // 1. GET TECHNICIANS BY CATEGORY
    @GetMapping("/technicians/{category}")
    public List<User> getTechniciansByCategory(@PathVariable String category) {
        // Logic: Role is TECHNICIAN.
        return userRepository.findByRole("TECHNICIAN");
    }

    // 2. GET ALL USERS API (For Admin use)
    @GetMapping("/all")
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userService.getAllUsers();
        return new ResponseEntity<>(users, HttpStatus.OK);
    }

    // 3. UPDATE USER PROFILE API
    @PutMapping("/update/{id}")
    public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody Map<String, Object> updateData) {
        User updatedUser = userService.updateUser(id, updateData);
        return new ResponseEntity<>(updatedUser, HttpStatus.OK);
    }

    // 4. DELETE USER API
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return new ResponseEntity<>("User deleted successfully", HttpStatus.OK);
    }
} // <--- Ab saare methods is class brace ke andar hain