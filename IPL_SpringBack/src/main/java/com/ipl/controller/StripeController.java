package com.ipl.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ipl.service.StripeService;
import com.stripe.exception.StripeException;

@RestController
@RequestMapping("/api/stripe")
@CrossOrigin(origins = "http://localhost:3000")
public class StripeController {

    private final StripeService stripeService;

 @Autowired// Ensure this annotation is used correctly
    public StripeController(StripeService stripeService) {
        this.stripeService = stripeService;
    }

    @PostMapping("/create-checkout-session")
    public Map<String, String> createCheckoutSession(@RequestBody Map<String, String> request) throws StripeException {
        String priceId = request.get("priceId");
        String sessionId = stripeService.createCheckoutSession(priceId);
        return Map.of("sessionId", sessionId);
    }
}
