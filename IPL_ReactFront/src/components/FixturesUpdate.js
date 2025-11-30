import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const FixturesUpdate = () => {
  const [fixtures, setFixtures] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFixtures();
  }, []);

  const fetchFixtures = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/fixtures");
      setFixtures(response.data);
    } catch (error) {
      console.error("Error fetching fixtures:", error);
    }
  };

  const updateFixture = async (id, updatedFixture) => {
    try {
      await axios.put(`http://localhost:8080/api/fixtures/${id}`, updatedFixture);
      alert("✅ Fixture Updated Successfully!");
      fetchFixtures();
    } catch (error) {
      console.error("Error updating fixture:", error);
    }
  };

  return (
    <div style={styles.container}>
      {/* 🔙 Back Button - Added */}
      <button className="back-button" onClick={() => navigate(-1)}>⬅ Back</button>

      <h2 style={styles.heading}>📅 Update Fixtures</h2>
      <table className="table table-bordered text-center" style={styles.table}>
        <thead style={styles.thead}>
          <tr>
            <th>📅 Match Date</th>
            <th>🏏 Team 1</th>
            <th>🏏 Team 2</th>
            <th>🏟️ Venue</th>
            <th>📊 Result</th>
            <th>⚡ Action</th>
          </tr>
        </thead>
        <tbody>
          {fixtures.map((fixture) => (
            <tr key={fixture.fixtureId}>
              <td>
                <input
                  type="date"
                  className="form-control"
                  value={fixture.matchDate}
                  onChange={(e) =>
                    setFixtures((prev) =>
                      prev.map((f) =>
                        f.fixtureId === fixture.fixtureId ? { ...f, matchDate: e.target.value } : f
                      )
                    )
                  }
                  style={styles.input}
                />
              </td>
              <td>
                <input
                  type="text"
                  className="form-control"
                  value={fixture.team1}
                  onChange={(e) =>
                    setFixtures((prev) =>
                      prev.map((f) =>
                        f.fixtureId === fixture.fixtureId ? { ...f, team1: e.target.value } : f
                      )
                    )
                  }
                  style={styles.input}
                />
              </td>
              <td>
                <input
                  type="text"
                  className="form-control"
                  value={fixture.team2}
                  onChange={(e) =>
                    setFixtures((prev) =>
                      prev.map((f) =>
                        f.fixtureId === fixture.fixtureId ? { ...f, team2: e.target.value } : f
                      )
                    )
                  }
                  style={styles.input}
                />
              </td>
              <td>
                <input
                  type="text"
                  className="form-control"
                  value={fixture.venue}
                  onChange={(e) =>
                    setFixtures((prev) =>
                      prev.map((f) =>
                        f.fixtureId === fixture.fixtureId ? { ...f, venue: e.target.value } : f
                      )
                    )
                  }
                  style={styles.input}
                />
              </td>
              <td>
                <input
                  type="text"
                  className="form-control"
                  value={fixture.result}
                  onChange={(e) =>
                    setFixtures((prev) =>
                      prev.map((f) =>
                        f.fixtureId === fixture.fixtureId ? { ...f, result: e.target.value } : f
                      )
                    )
                  }
                  style={styles.input}
                />
              </td>
              <td>
                <button style={styles.button} onClick={() => updateFixture(fixture.fixtureId, fixture)}>
                  ✅ Update
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 🔥 Back Button CSS */}
      <style>
        {`
          .back-button {
            position: fixed;
            top: 10px;
            left: 10px;
            background: #ff5722;
            color: white;
            border: none;
            padding: 10px 15px;
            font-size: 16px;
            font-weight: bold;
            border-radius: 5px;
            cursor: pointer;
            transition: background 0.3s, transform 0.2s;
            z-index: 1000;
          }

          .back-button:hover {
            background: #e64a19;
            transform: scale(1.05);
          }
        `}
      </style>
    </div>
  );
};

const styles = {
  container: {
    padding: "40px",
    background: "linear-gradient(to right, #ff6f61, #ff9a8b)",
    minHeight: "100vh",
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

export default FixturesUpdate;
