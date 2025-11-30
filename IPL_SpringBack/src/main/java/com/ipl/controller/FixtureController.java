package com.ipl.controller;

import com.ipl.model.Fixture;
import com.ipl.service.FixtureService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/fixtures")
@CrossOrigin(origins = "http://localhost:3000")
public class FixtureController {

    @Autowired
    private FixtureService fixtureService;

    @GetMapping
    public List<Fixture> getAllFixtures() {
        return fixtureService.getAllFixtures();
    }

    @GetMapping("/{id}")
    public Fixture getFixtureById(@PathVariable int id) {
        return fixtureService.getFixtureById(id);
    }

    @PostMapping
    public Fixture addFixture(@RequestBody Fixture fixture) {
        return fixtureService.addFixture(fixture);
    }

    @PutMapping("/{id}")
    public Fixture updateFixture(@PathVariable int id, @RequestBody Fixture fixtureDetails) {
        return fixtureService.updateFixture(id, fixtureDetails);
    }

    @DeleteMapping("/{id}")
    public void deleteFixture(@PathVariable int id) {
        fixtureService.deleteFixture(id);
    }
}
