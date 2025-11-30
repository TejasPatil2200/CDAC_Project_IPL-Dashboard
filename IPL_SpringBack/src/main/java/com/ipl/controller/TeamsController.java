package com.ipl.controller;

import com.ipl.model.Teams;
import com.ipl.service.TeamsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/teams")
public class TeamsController {

    @Autowired
    private TeamsService teamsService;

    @GetMapping
    public List<Teams> getAllTeams() {
        return teamsService.getAllTeams();
    }

    @GetMapping("/{id}")
    public Teams getTeamById(@PathVariable int id) {
        return teamsService.getTeamById(id);
    }

    @PostMapping
    public Teams addTeam(@RequestBody Teams team) {
        return teamsService.addTeam(team);
    }

    @PutMapping("/{id}")
    public Teams updateTeam(@PathVariable int id, @RequestBody Teams teamDetails) {
        return teamsService.updateTeam(id, teamDetails);
    }

    @DeleteMapping("/{id}")
    public void deleteTeam(@PathVariable int id) {
        teamsService.deleteTeam(id);
    }
}
