package com.ipl.model;
import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Matches {
	
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
	public int MatchId;
	
	public String Team1;
	public String Team2;
	public String Venue;
	public LocalDate MatchDate;
	public boolean MatchStatus;
	public String Result;
	
	public Matches() {
		
	}
	
	public Matches(int matchId, String team1, String team2, String venue, LocalDate matchDate, boolean matchStatus,
			String result) {
		super();
		MatchId = matchId;
		Team1 = team1;
		Team2 = team2;
		Venue = venue;
		MatchDate = matchDate;
		MatchStatus = matchStatus;
		Result = result;
	}

	public int getMatchId() {
		return MatchId;
	}

	public void setMatchId(int matchId) {
		MatchId = matchId;
	}

	public String getTeam1() {
		return Team1;
	}

	public void setTeam1(String team1) {
		Team1 = team1;
	}

	public String getTeam2() {
		return Team2;
	}

	public void setTeam2(String team2) {
		Team2 = team2;
	}

	public String getVenue() {
		return Venue;
	}

	public void setVenue(String venue) {
		Venue = venue;
	}

	public LocalDate getMatchDate() {
		return MatchDate;
	}

	public void setMatchDate(LocalDate matchDate) {
		MatchDate = matchDate;
	}

	public boolean isMatchStatus() {
		return MatchStatus;
	}

	public void setMatchStatus(boolean matchStatus) {
		MatchStatus = matchStatus;
	}

	public String getResult() {
		return Result;
	}

	public void setResult(String result) {
		Result = result;
	}
	
	
}
