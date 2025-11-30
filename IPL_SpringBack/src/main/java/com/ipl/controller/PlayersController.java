package com.ipl.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ipl.model.Players;
import com.ipl.model.Teams;
import com.ipl.repository.PlayersRepository;
import com.ipl.repository.TeamsRepository;
import com.ipl.service.PlayersService;

@RestController
@RequestMapping("/players")
public class PlayersController {

    @Autowired
    private PlayersService playersService;

    @Autowired
    private PlayersRepository playersRepository;

    @Autowired
    private TeamsRepository teamsRepository;

    @GetMapping
    public List<Players> getAllPlayers() {
        return playersService.getAllPlayers();
    }

    @GetMapping("/{id}")
    public Players getPlayerById(@PathVariable int id) {
        return playersService.getPlayerById(id);
    }

    @PostMapping
    public Players savePlayer(@RequestBody Players player) {
        if (player.getTeam() != null && player.getTeam().getTeamId() != 0) {
            Teams team = teamsRepository.findById(player.getTeam().getTeamId())
                    .orElseThrow(() -> new RuntimeException("Team not found"));
            player.setTeam(team);  // ✅ Set team from database
        } else {
            throw new RuntimeException("team_id is required");
        }
        return playersRepository.save(player);
    }

    @DeleteMapping("/{id}")
    public void deletePlayer(@PathVariable int id) {
        playersService.deletePlayer(id);
    }
}
