package com.ipl.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class ScoreCard {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)	
	public long ScoreId;
	
	@ManyToOne
    @JoinColumn(name = "match_id") // To check
	Matches Match;
	
	@ManyToOne
    @JoinColumn(name = "team_id")
	Teams Team;
	
	public int TotalRuns;
	public int TotalWickets;
	public double Overs;
	public int Extras;
	
	public ScoreCard() {
		
	}
	
	public ScoreCard(Matches match, Teams team, int totalRuns, int totalWickets, double overs,
			int extras) {
		super();

		Match = match;
		Team = team;
		TotalRuns = totalRuns;
		TotalWickets = totalWickets;
		Overs = overs;
		Extras = extras;
	}

	public long getScoreId() {
		return ScoreId;
	}

	public void setScoreId(long scoreId) {
		ScoreId = scoreId;
	}

	public Matches getMatch() {
		return Match;
	}

	public void setMatch(Matches match) {
		Match = match;
	}

	public Teams getTeam() {
		return Team;
	}

	public void setTeam(Teams team) {
		Team = team;
	}

	public int getTotalRuns() {
		return TotalRuns;
	}

	public void setTotalRuns(int totalRuns) {
		TotalRuns = totalRuns;
	}

	public int getTotalWickets() {
		return TotalWickets;
	}

	public void setTotalWickets(int totalWickets) {
		TotalWickets = totalWickets;
	}

	public double getOvers() {
		return Overs;
	}

	public void setOvers(double overs) {
		Overs = overs;
	}

	public int getExtras() {
		return Extras;
	}

	public void setExtras(int extras) {
		Extras = extras;
	}
	
	
	
}
