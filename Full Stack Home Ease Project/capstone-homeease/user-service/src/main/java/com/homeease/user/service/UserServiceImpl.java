package com.homeease.user.service;

import com.homeease.user.domain.User; // Apne actual package name ke mutabik verify kar lena
import com.homeease.user.exception.InvalidCredentialsException;
import com.homeease.user.exception.UserAlreadyExistsException;
import com.homeease.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    @Override
    public User registerUser(User user) {
        // Business Logic: Check if email exists
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new UserAlreadyExistsException("Error: This Email is already registered!");
        }

        // 👇 UPDATED HERE: Explicitly saving phone and address from incoming request
        // Logical Reason: Kyunki service directly User object le rahi hai, hum incoming entity se hi data reads ensure kar rahe hain
        user.setPhone(user.getPhone());
        user.setAddress(user.getAddress());

        return userRepository.save(user);
    }

    @Override
    public java.util.List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public User updateUser(Long id, java.util.Map<String, Object> updateData) {
        // User dhoondho
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Error: User not found with ID: " + id));

        // Jo data update ke liye aaya hai, sirf usko change karo
        if (updateData.containsKey("fullName")) {
            user.setFullName((String) updateData.get("fullName"));
        }
        if (updateData.containsKey("password")) {
            user.setPassword((String) updateData.get("password"));
        }
        if (updateData.containsKey("role")) {
            user.setRole((String) updateData.get("role"));
        }

        // 👇 BONUS ADDITION: Profile Update endpoint ke liye phone aur address mapping
        if (updateData.containsKey("phone")) {
            user.setPhone((String) updateData.get("phone"));
        }
        if (updateData.containsKey("address")) {
            user.setAddress((String) updateData.get("address"));
        }

        return userRepository.save(user);
    }

    @Override
    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new RuntimeException("Error: Cannot delete, User not found with ID: " + id);
        }
        userRepository.deleteById(id);
    }

    @Override
    public User loginUser(String email, String password) {
        // Business Logic: Find user, if not found throw error
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new InvalidCredentialsException("Error: Invalid email or password!"));

        // Check if password matches
        if (!user.getPassword().equals(password)) {
            throw new InvalidCredentialsException("Error: Invalid email or password!");
        }

        return user;
    }
}