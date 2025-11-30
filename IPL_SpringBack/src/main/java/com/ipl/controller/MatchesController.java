package com.ipl.controller;

import com.ipl.model.Matches;
import com.ipl.service.MatchesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/matches")
public class MatchesController {

    @Autowired
    private MatchesService matchesService;

    @GetMapping
    public List<Matches> getAllMatches() {
        return matchesService.getAllMatches();
    }

    @GetMapping("/{id}")
    public Matches getMatchById(@PathVariable int id) {
        return matchesService.getMatchById(id);
    }

    @PostMapping
    public Matches addMatch(@RequestBody Matches match) {
        return matchesService.addMatch(match);
    }

    @DeleteMapping("/{id}")
    public void deleteMatch(@PathVariable int id) {
        matchesService.deleteMatch(id);
    }
}
