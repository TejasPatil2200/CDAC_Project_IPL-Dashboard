package com.ipl.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ipl.model.User;
import com.ipl.service.UserService;

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    // Login and return JWT token
    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody User user) {
        try {
            // Authenticate user and get JWT token
            String token = userService.authenticateUser(user.getEmail(), user.getPassword());
            return ResponseEntity.ok(token);  // Return token in response
        } catch (RuntimeException e) {
            return ResponseEntity.status(401).body("Invalid email or password");
        }
    }

    // Registration logic (for illustration purposes)
    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody User user) {
        userService.registerUser(user);  // Register the user
        return ResponseEntity.status(201).body("User registered successfully");
    }
}
