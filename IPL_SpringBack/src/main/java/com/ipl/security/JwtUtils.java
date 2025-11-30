package com.ipl.security;

import java.security.Key;
import java.util.Date;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

public class JwtUtils {
	private static final String SECRET_KEY = "6hHx6nCvBhg8w6dQp8tMiXJlLPv8z8LQ2n7Fd9aXzXYxK2o5LhNjRO7ks5tJ7Hmn"; // Replace with your actual key
    private static final Key key = Keys.hmacShaKeyFor(SECRET_KEY.getBytes());

    // Method to generate JWT token
    public static String generateToken(String username) {
        long expirationTime = 1000 * 60 * 60; // 1 hour
        return Jwts.builder()
            .setSubject(username)
            .setIssuedAt(new Date())
            .setExpiration(new Date(System.currentTimeMillis() + expirationTime))
            .signWith(key)
            .compact();
    }

    // Method to extract username from JWT token
    public static String getUsernameFromToken(String token) {
        Claims claims = Jwts.parserBuilder()
            .setSigningKey(key)
            .build()
            .parseClaimsJws(token)
            .getBody();
        return claims.getSubject();
    }

    // Method to check if the token is expired
    public static boolean isTokenExpired(String token) {
        Claims claims = Jwts.parserBuilder()
            .setSigningKey(key)
            .build()
            .parseClaimsJws(token)
            .getBody();
        return claims.getExpiration().before(new Date());
    }

    // Method to validate the token
    public static boolean validateToken(String token, String username) {
        return (username.equals(getUsernameFromToken(token)) && !isTokenExpired(token));
    }
}
