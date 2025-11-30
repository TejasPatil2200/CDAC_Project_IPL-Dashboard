package com.ipl.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ipl.model.Fixture;

public interface FixtureRepository extends JpaRepository<Fixture, Integer> {
    // You can add custom queries here if needed, e.g.
     List<Fixture> findByTeam1(String team1);
}
