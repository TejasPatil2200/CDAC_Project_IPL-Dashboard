package com.ipl.service;

import com.ipl.model.Matches;
import com.ipl.repository.MatchesRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class MatchesService {

    @Autowired
    private MatchesRepository matchesRepository;

    public List<Matches> getAllMatches() {
        return matchesRepository.findAll();
    }

    public Matches getMatchById(int id) {
        return matchesRepository.findById(id).orElse(null);
    }

    public Matches addMatch(Matches match) {
        return matchesRepository.save(match);
    }

    public void deleteMatch(int id) {
        matchesRepository.deleteById(id);
    }
}
