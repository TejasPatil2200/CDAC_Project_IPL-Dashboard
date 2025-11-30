package com.ipl.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "contact_us")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ContactUs {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String firstName;
    private String lastName;
    private String email;
    private String message;

    @Enumerated(EnumType.STRING)
    private FeedbackType feedbackType;

    private LocalDateTime submittedAt = LocalDateTime.now();
}

enum FeedbackType {
    COMMENT, SUGGESTION, QUESTION
}
