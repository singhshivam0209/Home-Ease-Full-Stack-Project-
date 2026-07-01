package com.homeease.controller;

import com.homeease.user.controller.AuthController;
import com.homeease.user.domain.User;
import com.homeease.user.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.time.LocalDateTime;
import java.util.Optional;

// JUnit aur Mockito ke imports
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class AuthControllerTest {

    @Mock
    private UserRepository userRepository; // Database ka Mock (Nakli tool)

    @InjectMocks
    private AuthController authController; // Asli Controller jise test karna hai

    private User testUser;

    // Har test case run hone se pehle ek fresh user data taiyar karega
    @BeforeEach
    void setUp() {
        testUser = new User(
                1L,
                "Rahul Verma",
                "rahul@gmail.com",
                "pass123",
                "CUSTOMER",
                LocalDateTime.now()
        );
    }

    // ==========================================
    // TEST CASE 1: Successful Registration
    // ==========================================
    @Test
    void testRegisterUser_Success() {
        // Condition: Jab database me email dhoondhe, toh kuch na mile (Optional.empty)
        when(userRepository.findByEmail(testUser.getEmail())).thenReturn(Optional.empty());

        // Condition: Jab data save ho, toh testUser wapas aa jaye
        when(userRepository.save(any(User.class))).thenReturn(testUser);

        // Action: Controller ka register API call karo
        ResponseEntity<?> response = authController.registerUser(testUser);

        // Result: Status 200 OK aana chahiye aur data match hona chahiye
        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(testUser, response.getBody());
    }

    // ==========================================
    // TEST CASE 2: Failed Registration (Email Already Exists)
    // ==========================================
    @Test
    void testRegisterUser_EmailAlreadyExists() {
        // Condition: Database me email pehle se maujood hai
        when(userRepository.findByEmail(testUser.getEmail())).thenReturn(Optional.of(testUser));

        // Action: Controller ka register API call karo
        ResponseEntity<?> response = authController.registerUser(testUser);

        // Result: Status 400 BAD_REQUEST aana chahiye aur exact error message aana chahiye
        assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        assertEquals("Error: This Email is already registered for a specific User!", response.getBody());
    }

    // ==========================================
    // TEST CASE 3: Successful Login
    // ==========================================
    @Test
    void testLoginUser_Success() {
        // Action setup: Frontend se aane wali login request
        User loginRequest = new User();
        loginRequest.setEmail("rahul@gmail.com");
        loginRequest.setPassword("pass123");

        // Condition: Database mein wo user mil jaye
        when(userRepository.findByEmail(loginRequest.getEmail())).thenReturn(Optional.of(testUser));

        // Action: Controller ka login API call karo
        ResponseEntity<?> response = authController.loginUser(loginRequest);

        // Result: Status 200 OK aur poora user data return hona chahiye
        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(testUser, response.getBody());
    }

    // ==========================================
    // TEST CASE 4: Failed Login (Wrong Password)
    // ==========================================
    @Test
    void testLoginUser_InvalidPassword() {
        // Action setup: Galat password wali request
        User loginRequest = new User();
        loginRequest.setEmail("rahul@gmail.com");
        loginRequest.setPassword("wrongpassword");

        // Condition: User email toh mil gaya (testUser) par password match nahi karega
        when(userRepository.findByEmail(loginRequest.getEmail())).thenReturn(Optional.of(testUser));

        // Action: Controller call
        ResponseEntity<?> response = authController.loginUser(loginRequest);

        // Result: Status 401 UNAUTHORIZED aana chahiye
        assertEquals(HttpStatus.UNAUTHORIZED, response.getStatusCode());
        assertEquals("Error: Invalid email or password!", response.getBody());
    }
}