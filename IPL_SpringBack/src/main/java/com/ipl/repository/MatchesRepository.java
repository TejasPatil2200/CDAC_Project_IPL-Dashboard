package com.ipl.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ipl.model.Matches;

public interface MatchesRepository extends JpaRepository<Matches, Integer> {
}
