package com.ipl.controller;

import com.ipl.model.ScoreTable;
import com.ipl.repository.ScoreRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/scores")
@CrossOrigin(origins = "http://localhost:3000")
public class ScoreController {

    @Autowired
    private ScoreRepository scoreRepository;

    // ✅ Get all scores
    @GetMapping
    public List<ScoreTable> getAllScores() {
        return scoreRepository.findAll();
    }

    // ✅ Update a team's score
    @PutMapping("/{id}")
    public ResponseEntity<ScoreTable> updateScore(@PathVariable int id, @RequestBody ScoreTable updatedScore) {
        ScoreTable score = scoreRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Team not found"));

        score.setPoints(updatedScore.getPoints());
        score.setNrr(updatedScore.getNrr());
        ScoreTable savedScore = scoreRepository.save(score);

        return ResponseEntity.ok(savedScore);
    }
}
