package com.ipl.service;

import com.ipl.model.Teams;
import com.ipl.repository.TeamsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class TeamsService {

    @Autowired
    private TeamsRepository teamsRepository;

    public List<Teams> getAllTeams() {
        return teamsRepository.findAll();
    }

    public Teams getTeamById(int id) {
        return teamsRepository.findById(id).orElse(null);
    }

    public Teams addTeam(Teams team) {
        return teamsRepository.save(team);
    }

    public Teams updateTeam(int id, Teams teamDetails) {
        Optional<Teams> existingTeam = teamsRepository.findById(id);
        if (existingTeam.isPresent()) {
            Teams team = existingTeam.get();
            team.setTeamName(teamDetails.getTeamName());
            team.setHomeGround(teamDetails.getHomeGround());
            team.setOwner(teamDetails.getOwner());
            team.setMatches(teamDetails.getMatches());
            return teamsRepository.save(team);
        }
        return null;
    }

    public void deleteTeam(int id) {
        teamsRepository.deleteById(id);
    }
}
