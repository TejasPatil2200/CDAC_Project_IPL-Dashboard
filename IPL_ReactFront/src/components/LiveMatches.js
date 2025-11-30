import React, { useState, useEffect } from "react";
import axios from "axios";

const LiveMatches = () => {
  const [matches, setMatches] = useState([]);
  const [newMatch, setNewMatch] = useState({
    team1: "",
    team2: "",
    matchDate: "",
    venue: "",
    matchStatus: true, // true for live match by default
    result: "", // optional field for result
  });

  // Fetch live matches from the backend
  const fetchLiveMatches = async () => {
    try {
      const response = await axios.get("/api/matches/live");
      setMatches(response.data);
    } catch (error) {
      console.error("Error fetching live matches", error);
    }
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewMatch({ ...newMatch, [name]: value });
  };

  // Handle form submission to add a new match
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("/api/matches/add", newMatch);
      console.log("Match added:", response.data);
      fetchLiveMatches(); // Refresh the live matches list
      setNewMatch({
        team1: "",
        team2: "",
        matchDate: "",
        venue: "",
        matchStatus: true,
        result: "",
      }); // Reset the form
    } catch (error) {
      console.error("Error adding match", error);
    }
  };

  useEffect(() => {
    fetchLiveMatches(); // Fetch live matches on component mount
  }, []);

  return (
    <div className="live-matches">
      <h2>Live Matches</h2>

      {/* Display live matches */}
      <table>
        <thead>
          <tr>
            <th>Team 1</th>
            <th>Team 2</th>
            <th>Date</th>
            <th>Venue</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {matches.map((match) => (
            <tr key={match.matchId}>
              <td>{match.team1}</td>
              <td>{match.team2}</td>
              <td>{new Date(match.matchDate).toLocaleString()}</td>
              <td>{match.venue}</td>
              <td>{match.matchStatus ? "Live" : "Completed"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Form to add new match */}
      <h3>Add New Match</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Team 1:</label>
          <input
            type="text"
            name="team1"
            value={newMatch.team1}
            onChange={handleInputChange}
            required
          />
        </div>
        <div>
          <label>Team 2:</label>
          <input
            type="text"
            name="team2"
            value={newMatch.team2}
            onChange={handleInputChange}
            required
          />
        </div>
        <div>
          <label>Date:</label>
          <input
            type="datetime-local"
            name="matchDate"
            value={newMatch.matchDate}
            onChange={handleInputChange}
            required
          />
        </div>
        <div>
          <label>Venue:</label>
          <input
            type="text"
            name="venue"
            value={newMatch.venue}
            onChange={handleInputChange}
            required
          />
        </div>
        <div>
          <label>Status:</label>
          <input
            type="checkbox"
            name="matchStatus"
            checked={newMatch.matchStatus}
            onChange={(e) =>
              setNewMatch({ ...newMatch, matchStatus: e.target.checked })
            }
          />
          <span>{newMatch.matchStatus ? "Live" : "Completed"}</span>
        </div>
        <div>
          <label>Result:</label>
          <input
            type="text"
            name="result"
            value={newMatch.result}
            onChange={handleInputChange}
          />
        </div>
        <button type="submit">Add Match</button>
      </form>
    </div>
  );
};

export default LiveMatches;
