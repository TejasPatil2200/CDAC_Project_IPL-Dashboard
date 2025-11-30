package com.ipl.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ipl.model.ScoreCard;

public interface ScoreCardRepository extends JpaRepository<ScoreCard, Long> {
}
