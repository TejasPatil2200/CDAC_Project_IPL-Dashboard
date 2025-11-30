package com.ipl.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ipl.model.Players;
import com.ipl.model.Teams;
import com.ipl.repository.PlayersRepository;
import com.ipl.repository.TeamsRepository;

@Service
public class PlayersService {

    @Autowired
    private PlayersRepository playersRepository;
    
    @Autowired
    private TeamsRepository teamsRepository;

    public List<Players> getAllPlayers() {
        return playersRepository.findAll();
    }

    public Players getPlayerById(int id) {
        return playersRepository.findById(id).orElse(null);
    }

    public Players savePlayer(Players player, int teamId) {
        Teams team = teamsRepository.findById(teamId)
                .orElseThrow(() -> new RuntimeException("Team not found"));
        player.setTeam(team);  // ✅ Setting the team properly
        return playersRepository.save(player);
    }

    public void deletePlayer(int id) {
        playersRepository.deleteById(id);
    }
}
