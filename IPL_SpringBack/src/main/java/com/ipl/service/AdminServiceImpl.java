package com.ipl.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ipl.model.Admin;
import com.ipl.repository.AdminRepository;

@Service
public class AdminServiceImpl implements AdminService {

    @Autowired
    private AdminRepository adminRepository;

    @Override
    public Optional<Admin> loginAdmin(String email, String password) {
        System.out.println("Checking admin with email: " + email + " and password: " + password);
        Optional<Admin> foundAdmin = adminRepository.findByEmailAndPassword(email, password);
        System.out.println("Admin found: " + foundAdmin.isPresent());
        return foundAdmin;
    }
}
