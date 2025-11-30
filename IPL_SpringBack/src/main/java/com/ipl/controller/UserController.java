package com.ipl.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ipl.model.SubscriptionPlan;
import com.ipl.model.User;
import com.ipl.service.UserService;

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "http://localhost:3000") // ✅ Enable CORS for React
public class UserController {

    @Autowired
    private UserService userService;

    // ✅ Get all users
    @GetMapping
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    // ✅ Get user by ID
    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable int id) {
        User user = userService.getUserById(id);
        return user != null ? ResponseEntity.ok(user) : ResponseEntity.notFound().build();
    }

    // ✅ Register new user (Ensure phoneNumber is included)
//    @PostMapping("/register")
//    public ResponseEntity<String> registerUser(@RequestBody User user) {
//        if (user.getPhoneNumber() == null || user.getPhoneNumber().isEmpty()) {
//            return ResponseEntity.badRequest().body("Phone number is required!");
//        }
//
//        User savedUser = userService.createUser(user);
//        if (savedUser != null) {
//            return ResponseEntity.ok("User registered successfully!");
//        } else {
//            return ResponseEntity.badRequest().body("User registration failed.");
//        }
//    }

    // ✅ Login user
//    @PostMapping("/login")
//    public ResponseEntity<?> loginUser(@RequestBody User user) {
//        Optional<User> existingUser = userService.getUserByEmail(user.getEmail());
//
//        if (existingUser.isPresent() && existingUser.get().getPassword().equals(user.getPassword())) {
//            return ResponseEntity.ok("Login successful!");
//        } else {
//            return ResponseEntity.status(401).body("Invalid email or password");
//        }
//    }
    
    
    @PutMapping("/{id}/favoriteTeam")
    public ResponseEntity<User> updateFavoriteTeam(@PathVariable int id, @RequestBody String favoriteTeam) {
        User updatedUser = userService.updateFavoriteTeam(id, favoriteTeam);
        return updatedUser != null ? ResponseEntity.ok(updatedUser) : ResponseEntity.notFound().build();
    }

    @PutMapping("/{id}/subscription")
    public ResponseEntity<User> updateSubscription(@PathVariable int id, @RequestBody SubscriptionPlan plan) {
        User updatedUser = userService.updateSubscriptionPlan(id, plan);
        return updatedUser != null ? ResponseEntity.ok(updatedUser) : ResponseEntity.notFound().build();
    }
    

    // ✅ Delete user by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteUser(@PathVariable int id) {
        boolean deleted = userService.deleteUser(id);
        if (deleted) {
            return ResponseEntity.ok("User deleted successfully.");
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
