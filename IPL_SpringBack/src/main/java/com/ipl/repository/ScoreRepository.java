package com.ipl.repository;

import com.ipl.model.ScoreTable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ScoreRepository extends JpaRepository<ScoreTable, Integer> {}
