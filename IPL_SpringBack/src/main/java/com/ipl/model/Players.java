package com.ipl.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class Players {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	public int PlayerId;
	
	@ManyToOne
    @JoinColumn(name = "team_id", referencedColumnName = "team_id", nullable = false)
    private Teams team;
	
	public String PlayerName;
	public String Role;
	public String Style;
	public String Nationality;
	public float StrikeRate;
	public float Economy;
	public int MatchesPlayed;
	public int RunsScored;
	
	public Players() {
		
	}
	
	public Players(Teams team, String playerName, String role, String style, String nationality, float strikeRate,
			float economy, int matchesPlayed, int runsScored) {
		super();
		this.team = team;
		PlayerName = playerName;
		Role = role;
		Style = style;
		Nationality = nationality;
		StrikeRate = strikeRate;
		Economy = economy;
		MatchesPlayed = matchesPlayed;
		RunsScored = runsScored;
	}

	public int getPlayerId() {
		return PlayerId;
	}


	public String getPlayerName() {
		return PlayerName;
	}

	public void setPlayerName(String playerName) {
		PlayerName = playerName;
	}

	public String getRole() {
		return Role;
	}

	public void setRole(String role) {
		Role = role;
	}

	public String getStyle() {
		return Style;
	}

	public void setStyle(String style) {
		Style = style;
	}

	public String getNationality() {
		return Nationality;
	}

	public void setNationality(String nationality) {
		Nationality = nationality;
	}

	public float getStrikeRate() {
		return StrikeRate;
	}

	public void setStrikeRate(float strikeRate) {
		StrikeRate = strikeRate;
	}

	public float getEconomy() {
		return Economy;
	}

	public void setEconomy(float economy) {
		Economy = economy;
	}

	public int getMatchesPlayed() {
		return MatchesPlayed;
	}

	public void setMatchesPlayed(int matchesPlayed) {
		MatchesPlayed = matchesPlayed;
	}

	public int getRunsScored() {
		return RunsScored;
	}

	public void setRunsScored(int runsScored) {
		RunsScored = runsScored;
	}
	
	public Teams getTeam() {
        return team;
    }

	public void setTeam(Teams team) {
		this.team = team;
		
	}
	
	
}
