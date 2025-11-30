package com.ipl.model;

import java.util.List;
import jakarta.persistence.*;

@Entity
public class Teams {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "team_id")
    private int teamId;  

    private String teamName; 
    private String homeGround;
    private String owner;
    private int matches;

    @OneToMany(mappedBy = "team")  
    private List<Players> players;

    public Teams() {}

    public Teams(String teamName, String homeGround, String owner, int matches) {
        this.teamName = teamName;
        this.homeGround = homeGround;
        this.owner = owner;
        this.matches = matches;
    }

    // ✅ Getters & Setters
    public int getTeamId() { return teamId; }
    public void setTeamId(int teamId) { this.teamId = teamId; }

    public String getTeamName() { return teamName; }
    public void setTeamName(String teamName) { this.teamName = teamName; }

    public String getHomeGround() { return homeGround; }
    public void setHomeGround(String homeGround) { this.homeGround = homeGround; }

    public String getOwner() { return owner; }
    public void setOwner(String owner) { this.owner = owner; }

    public int getMatches() { return matches; }
    public void setMatches(int matches) { this.matches = matches; }
}
