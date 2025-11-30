package com.ipl.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ipl.model.SubscriptionPlan;
import com.ipl.model.User;

public interface UserRepository extends JpaRepository<User, Integer> {
	Optional<User> findByEmail(String email);
    
    List<User> findBySubscriptionPlan(SubscriptionPlan subscriptionPlan); // ✅ Fetch users by subscription plan
}