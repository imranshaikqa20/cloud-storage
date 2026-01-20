package com.cloudstorage.dto;

public class ShareUserRequest {

    private String email;
    private String role;

    // Default constructor (required by Spring)
    public ShareUserRequest() {}

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }
}
