import React from "react";
import "./PointsTable.css";

const PointsTable = () => {
  const teams = [
    {
      rank: 1,
      name: "Kolkata Knight Riders",
      logo: "https://via.placeholder.com/80",
      points: 20,
      played: 14,
      won: 9,
      nrr: "1.428",
      recentForm: ["N", "N", "W", "W", "W"],
    },
    {
      rank: 2,
      name: "Sunrisers Hyderabad",
      logo: "https://via.placeholder.com/80",
      points: 17,
      played: 14,
      won: 8,
      nrr: "0.414",
      recentForm: ["W", "L", "W", "W", "W"],
    },
    {
      rank: 3,
      name: "Rajasthan Royals",
      logo: "https://via.placeholder.com/80",
      points: 17,
      played: 14,
      won: 8,
      nrr: "0.273",
      recentForm: ["L", "L", "L", "L", "L"],
    },
    {
      rank: 4,
      name: "Royal Challengers Bengaluru",
      logo: "https://via.placeholder.com/80",
      points: 14,
      played: 14,
      won: 7,
      nrr: "0.459",
      recentForm: ["W", "W", "W", "W", "W"],
    },
    {
      rank: 5,
      name: "Chennai Super Kings",
      logo: "https://via.placeholder.com/80",
      points: 14,
      played: 14,
      won: 7,
      nrr: "0.000",
      recentForm: ["L", "W", "L", "W", "L"],
    },
  ];

  return (
    <div className="points-table-container">
      <h2 className="title">Points Table</h2>
      <div className="points-table">
        {teams.map((team) => (
          <div key={team.rank} className="team-card">
            <div className="rank">{team.rank}</div>
            <div className="team-info">
              <img src={team.logo} alt={team.name} className="team-logo" />
              <div className="team-name">{team.name}</div>
            </div>
            <div className="stats">
              <p>Points: {team.points}</p>
              <p>Played: {team.played}</p>
              <p>Won: {team.won}</p>
              <p>NRR: <span className="nrr">{team.nrr}</span></p>
            </div>
            <div className="recent-form">
              <p>Recent form:</p>
              <div className="form">
                {team.recentForm.map((result, idx) => (
                  <span
                    key={idx}
                    className={`result ${result === "W" ? "win" : "loss"}`}
                  >
                    {result}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PointsTable;
