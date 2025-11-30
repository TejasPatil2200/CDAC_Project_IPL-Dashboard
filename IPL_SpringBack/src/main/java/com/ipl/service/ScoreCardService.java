package com.ipl.service;

import com.ipl.model.ScoreCard;
import com.ipl.repository.ScoreCardRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ScoreCardService {

    @Autowired
    private ScoreCardRepository scoreCardRepository;

    public List<ScoreCard> getAllScores() {
        return scoreCardRepository.findAll();
    }

    public ScoreCard getScoreById(long id) {
        return scoreCardRepository.findById(id).orElse(null);
    }

    public ScoreCard addScore(ScoreCard score) {
        return scoreCardRepository.save(score);
    }

    public void deleteScore(long id) {
        scoreCardRepository.deleteById(id);
    }
}
