package com.homeease.user.service;

import com.homeease.user.domain.User;

public interface UserService {
    User registerUser(User user);
    User loginUser(String email, String password);
    // Puraani lines ke theek niche yeh add karein:
    java.util.List<User> getAllUsers();
    User updateUser(Long id, java.util.Map<String, Object> updateData);
    void deleteUser(Long id);
}