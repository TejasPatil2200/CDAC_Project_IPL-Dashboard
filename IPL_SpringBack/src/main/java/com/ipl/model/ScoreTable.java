package com.ipl.model;

import jakarta.persistence.*;

@Entity
@Table(name = "score_table")
public class ScoreTable {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(nullable = false)
    private String teamName;

    @Column(nullable = false)
    private int points;

    @Column(nullable = false)
    private double nrr;

    @Column(nullable = false)
    private String logo;

    public ScoreTable() {}

    public ScoreTable(String teamName, int points, double nrr, String logo) {
        this.teamName = teamName;
        this.points = points;
        this.nrr = nrr;
        this.logo = logo;
    }

    public int getId() { return id; }
    public String getTeamName() { return teamName; }
    public int getPoints() { return points; }
    public double getNrr() { return nrr; }
    public String getLogo() { return logo; }

    public void setId(int id) { this.id = id; }
    public void setTeamName(String teamName) { this.teamName = teamName; }
    public void setPoints(int points) { this.points = points; }
    public void setNrr(double nrr) { this.nrr = nrr; }
    public void setLogo(String logo) { this.logo = logo; }
}
