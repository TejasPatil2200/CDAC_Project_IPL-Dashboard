package com.ipl.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendLoginNotification(String userEmail) {
        String adminEmail = "admin@example.com";  // Change this to the admin's email

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(adminEmail);
        message.setSubject("User Login Alert - IPL Dashboard");
        message.setText("User with email " + userEmail + " has logged in.");

        mailSender.send(message);
    }
}
