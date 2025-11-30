package com.ipl.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ipl.model.Players;

public interface PlayersRepository extends JpaRepository<Players, Integer> {
}
