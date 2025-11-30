package com.ipl.service;

import com.ipl.model.Admin;
import java.util.Optional;

public interface AdminService {
    Optional<Admin> loginAdmin(String email, String password);
}
