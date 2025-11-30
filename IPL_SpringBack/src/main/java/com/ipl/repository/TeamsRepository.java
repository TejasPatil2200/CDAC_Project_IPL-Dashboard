package com.ipl.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ipl.model.Teams;

public interface TeamsRepository extends JpaRepository<Teams, Integer> {
    Teams findByTeamName(String teamName);
}
