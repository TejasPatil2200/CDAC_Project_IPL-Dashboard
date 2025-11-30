package com.ipl.controller;

import com.ipl.model.ContactUs;
import com.ipl.service.ContactUsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "http://localhost:3000")
public class ContactUsController {

    @Autowired
    private ContactUsService contactUsService;

    @PostMapping("/submit")
    public ResponseEntity<String> submitContactForm(@RequestBody ContactUs contactUs) {
        contactUsService.saveContactUs(contactUs);
        return ResponseEntity.ok("Form submitted successfully!");
    }
}
