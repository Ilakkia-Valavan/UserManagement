package com.usermanagement.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class UserResponse {

    private Long id;
    private String name;
    private String email;
    private LocalDate dateOfBirth;
    private LocalDateTime dateJoined;

    public UserResponse() {
    }

    public UserResponse(
            Long id,
            String name,
            String email,
            LocalDate dateOfBirth,
            LocalDateTime dateJoined) {

        this.id = id;
        this.name = name;
        this.email = email;
        this.dateOfBirth = dateOfBirth;
        this.dateJoined = dateJoined;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public LocalDate getDateOfBirth() {
        return dateOfBirth;
    }

    public LocalDateTime getDateJoined() {
        return dateJoined;
    }
}