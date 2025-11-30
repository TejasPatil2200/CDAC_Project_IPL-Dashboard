import { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const ScoreTableUpdate = () => {
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/scores");
      setTeams(response.data);
    } catch (error) {
      console.error("Error fetching teams:", error);
    }
  };

  const updateScore = async (teamId, points, nrr) => {
    try {
      await axios.put(`http://localhost:8080/api/scores/${teamId}`, { points, nrr });
      alert("✅ Score Updated Successfully!");
      fetchTeams();
    } catch (error) {
      console.error("Error updating score:", error);
    }
  };

  return (
    <div style={styles.container}>
      {/* Back Button */}
      <button style={styles.backButton} onClick={() => window.history.back()}>
        ⬅️ Back
      </button>

      <h2 style={styles.heading}>🏆 Update Score Table</h2>
      
      <table className="table table-bordered text-center" style={styles.table}>
        <thead style={styles.thead}>
          <tr>
            <th>🏏 Team</th>
            <th>🔢 Points</th>
            <th>📊 NRR</th>
            <th>⚡ Action</th>
          </tr>
        </thead>
        <tbody>
          {teams.map((team) => (
            <tr key={team.id}>
              <td style={styles.cell}>{team.teamName}</td>
              <td>
                <input
                  type="number"
                  className="form-control"
                  value={team.points}
                  onChange={(e) =>
                    setTeams((prev) =>
                      prev.map((t) => (t.id === team.id ? { ...t, points: e.target.value } : t))
                    )
                  }
                  style={styles.input}
                />
              </td>
              <td>
                <input
                  type="number"
                  className="form-control"
                  value={team.nrr}
                  onChange={(e) =>
                    setTeams((prev) =>
                      prev.map((t) => (t.id === team.id ? { ...t, nrr: e.target.value } : t))
                    )
                  }
                  style={styles.input}
                />
              </td>
              <td>
                <button
                  style={styles.button}
                  onClick={() => updateScore(team.id, team.points, team.nrr)}
                >
                  ✅ Update
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  container: {
    padding: "40px",
    background: "linear-gradient(to right, #ff6f61, #ff9a8b)",
    minHeight: "100vh",
    position: "relative",
  },
  backButton: {
    position: "absolute",
    top: "20px",
    left: "20px",
    padding: "10px 15px",
    backgroundColor: "#ff5733", // IPL-themed red
    color: "white",
    fontSize: "1rem",
    fontWeight: "bold",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    transition: "0.2s",
  },
  heading: {
    textAlign: "center",
    fontSize: "2rem",
    fontWeight: "bold",
    color: "white",
    textShadow: "2px 2px 4px rgba(0, 0, 0, 0.3)",
    marginBottom: "20px",
  },
  table: {
    backgroundColor: "#ffffff",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.2)",
  },
  thead: {
    backgroundColor: "#ff5733",
    color: "white",
    fontSize: "1.2rem",
  },
  cell: {
    fontSize: "1.1rem",
    fontWeight: "bold",
  },
  input: {
    textAlign: "center",
    fontSize: "1rem",
    fontWeight: "bold",
  },
  button: {
    background: "#007bff",
    color: "white",
    fontSize: "1.2rem",
    fontWeight: "bold",
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    transition: "transform 0.2s, box-shadow 0.2s",
    cursor: "pointer",
  },
};

export default ScoreTableUpdate;
