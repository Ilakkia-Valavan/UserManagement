
package com.usermanagement.service;

import java.util.List;

import com.usermanagement.model.User;

public interface UserService {

    // Create a new user
    User createUser(User user);

    // Get all users
    List<User> getAllUsers();

    // Get user by ID
    User getUserById(Long id);

    // Update user details
    User updateUser(Long id, User updatedUser);

    // Delete user
    void deleteUser(Long id);

    // Find user by email
    User getUserByEmail(String email);
}
