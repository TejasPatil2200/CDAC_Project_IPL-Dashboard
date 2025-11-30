package com.ipl.service;

import com.ipl.model.Fixture;
import com.ipl.repository.FixtureRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class FixtureService {

    @Autowired
    private FixtureRepository fixtureRepository;

    public List<Fixture> getAllFixtures() {
        return fixtureRepository.findAll();
    }

    public Fixture getFixtureById(int id) {
        return fixtureRepository.findById(id).orElse(null);
    }

    public Fixture addFixture(Fixture fixture) {
        return fixtureRepository.save(fixture);
    }

    public Fixture updateFixture(int id, Fixture fixtureDetails) {
        Optional<Fixture> existingFixture = fixtureRepository.findById(id);
        if (existingFixture.isPresent()) {
            Fixture fixture = existingFixture.get();
            fixture.setTeam1(fixtureDetails.getTeam1());
            fixture.setTeam2(fixtureDetails.getTeam2());
            fixture.setVenue(fixtureDetails.getVenue());
            fixture.setMatchDate(fixtureDetails.getMatchDate());
            fixture.setResult(fixtureDetails.getResult());
            return fixtureRepository.save(fixture);
        }
        return null;
    }

    public void deleteFixture(int id) {
        fixtureRepository.deleteById(id);
    }
}
