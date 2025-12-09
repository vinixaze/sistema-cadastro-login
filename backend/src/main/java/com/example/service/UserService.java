package com.example.service;

import com.example.entity.User;
import com.example.dto.UserRegistrationDTO;
import com.example.dto.LoginDTO;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.transaction.Transactional;
import java.security.MessageDigest;
import java.util.Base64;

@ApplicationScoped
public class UserService {

    @Transactional
    public User register(UserRegistrationDTO dto) {
        User user = new User();
        user.username = dto.username;
        user.password = hashPassword(dto.password);
        user.email = dto.email;
        user.additionalInfo = dto.additionalInfo;
        user.cep = dto.cep;
        user.street = dto.street;
        user.neighborhood = dto.neighborhood;
        user.city = dto.city;
        user.state = dto.state;
        user.persist();
        return user;
    }

    public boolean authenticate(LoginDTO dto) {
        User user = User.find("username", dto.username).firstResult();
        if (user == null) {
            return false;
        }
        return user.password.equals(hashPassword(dto.password));
    }

    public User findByUsername(String username) {
        return User.find("username", username).firstResult();
    }

    private String hashPassword(String password) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] hash = md.digest(password.getBytes());
            return Base64.getEncoder().encodeToString(hash);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }
}