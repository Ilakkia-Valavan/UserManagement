
package com.usermanagement.service;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.usermanagement.exception.UserAlreadyExistsException;
import com.usermanagement.model.User;
import com.usermanagement.repository.UserRepository;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    // Constructor injection
    public UserServiceImpl(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Create a new user
    @Override
    public User createUser(User user) {

        String email = user.getEmail().trim().toLowerCase();

        if (userRepository.existsByEmail(email)) {
            throw new UserAlreadyExistsException(
                    "An account with this email already exists"
            );
        }

        user.setEmail(email);

        user.setPassword(passwordEncoder.encode(user.getPassword()));

        return userRepository.save(user);
    }

    // Get all users
    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // Get user by ID
    @Override
    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("User not found with ID: " + id));
    }

    // Update user details
    @Override
    public User updateUser(Long id, User updatedUser) {

        User existingUser = getUserById(id);

        String email = updatedUser.getEmail().trim().toLowerCase();

        if (!existingUser.getEmail().equalsIgnoreCase(email)
                && userRepository.existsByEmail(email)) {

            throw new UserAlreadyExistsException(
                    "An account with this email already exists"
            );
        }

        existingUser.setName(updatedUser.getName());
        existingUser.setEmail(email);
        existingUser.setDateOfBirth(updatedUser.getDateOfBirth());

        return userRepository.save(existingUser);
    }

    // Delete user
    @Override
    public void deleteUser(Long id) {

        User user = getUserById(id);

        userRepository.delete(user);
    }

    // Find user by email
    @Override
    public User getUserByEmail(String email) {

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found with email: " + email));
    }
}
