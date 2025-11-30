package com.ipl.controller;

import com.ipl.model.ScoreCard;
import com.ipl.service.ScoreCardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/scorecard")
public class ScoreCardController {

    @Autowired
    private ScoreCardService scoreCardService;

    @GetMapping
    public List<ScoreCard> getAllScores() {
        return scoreCardService.getAllScores();
    }

    @GetMapping("/{id}")
    public ScoreCard getScoreById(@PathVariable long id) {
        return scoreCardService.getScoreById(id);
    }

    @PostMapping
    public ScoreCard addScore(@RequestBody ScoreCard score) {
        return scoreCardService.addScore(score);
    }

    @DeleteMapping("/{id}")
    public void deleteScore(@PathVariable long id) {
        scoreCardService.deleteScore(id);
    }
}
