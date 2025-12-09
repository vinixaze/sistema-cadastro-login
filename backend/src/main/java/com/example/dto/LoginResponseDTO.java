package com.example.dto;

public class LoginResponseDTO {
    public boolean success;
    public String message;
    
    public LoginResponseDTO(boolean success, String message) {
        this.success = success;
        this.message = message;
    }
}