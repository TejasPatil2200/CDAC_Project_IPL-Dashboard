package com.ipl.service;

import java.util.List;
import java.util.Optional;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ipl.model.SubscriptionPlan;
import com.ipl.model.User;
import com.ipl.repository.UserRepository;
import com.ipl.security.JwtUtils;

@Service
@Transactional
public class UserServiceImpl implements UserService {

    
    private final UserRepository userRepository;
    
    private final PasswordEncoder passwordEncoder;
    
    public UserServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }
    
    @Override
    public User createUser(User user) {
        System.out.println("User Created");
        return userRepository.save(user);
    }

    @Override
    public User updateUser(User user) {
        User existingUser = userRepository.findById(user.getId()).orElse(null);
        if (existingUser != null) {
            existingUser.setEmail(user.getEmail());
            existingUser.setName(user.getName());
            return userRepository.save(existingUser);
        }
        return null;  // or throw custom exception
    }
    
    
    @Override
    public String authenticateUser(String email, String password) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        // Check if password matches
        if (passwordEncoder.matches(password, user.getPassword())) {
            // Return JWT token upon successful authentication
            return JwtUtils.generateToken(user.getEmail());
        } else {
            throw new RuntimeException("Invalid credentials");
        }
    }
    
    @Override
    public User registerUser(User user) {
        // Encode password before saving to the database
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);
    }
    

    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public User getUserById(int Id) {
        return userRepository.findById(Id).orElse(null);
    }

    @Override
    public boolean deleteUser(int Id) {
        if (userRepository.existsById(Id)) {
            userRepository.deleteById(Id);
            return true;
        }
        return false;
    }

    @Override
    public Optional<User> getUserByEmail(String email) { // ✅ Matches the interface
        return userRepository.findByEmail(email);
    }
    
    @Override
    public User updateFavoriteTeam(int userId, String favoriteTeam) {
        User user = userRepository.findById(userId).orElse(null);
        if (user != null) {
            user.setFavoriteTeam(favoriteTeam);
            return userRepository.save(user);
        }
        return null;
    }
    
    @Override
    public User updateSubscriptionPlan(int userId, SubscriptionPlan subscriptionPlan) {
        User user = userRepository.findById(userId).orElse(null);
        if (user != null) {
            user.setSubscriptionPlan(subscriptionPlan);
            return userRepository.save(user);
        }
        return null;
    }
}
