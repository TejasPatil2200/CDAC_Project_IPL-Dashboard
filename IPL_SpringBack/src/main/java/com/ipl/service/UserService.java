package com.ipl.service;

import java.util.List;
import java.util.Optional;

import com.ipl.model.SubscriptionPlan;
import com.ipl.model.User;

public interface UserService {

    User createUser(User user);
    User updateUser(User user);
    List<User> getAllUsers();
    User getUserById(int Id);
    boolean deleteUser(int Id);
    Optional<User> getUserByEmail(String email);  // ✅ Add this method
    
        String authenticateUser(String email, String password);
        User registerUser(User user);
    
    User updateFavoriteTeam(int userId, String favoriteTeam); // ✅ Update favorite team
    User updateSubscriptionPlan(int userId, SubscriptionPlan subscriptionPlan);
}
