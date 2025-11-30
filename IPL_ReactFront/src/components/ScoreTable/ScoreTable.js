import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const teamLogos = {
  "Chennai Super Kings": "/img/csk.png",
  "Mumbai Indians": "/img/mi.png",
  "Kolkata Knight Riders": "/img/kkr.png",
  "Sunrisers Hyderabad": "/img/srh.png",
  "Delhi Capitals": "/img/dc.png",
  "Punjab Kings": "/img/pbks.png",
  "Royal Challengers Bangalore": "/img/rcb.png",
  "Rajasthan Royals": "/img/rr.png",
};

const ScoreTable = () => {
  const [teams, setTeams] = useState([]);
  const navigate = useNavigate();

  const fetchTeams = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/scores");
      setTeams(response.data);
    } catch (error) {
      console.error("Error fetching teams:", error);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  return (
    <div className="score-table-container">
      {/* Back Button */}
      <button className="back-button" onClick={() => navigate(-1)}>
        ⬅ Back
      </button>

      <div className="container mt-5">
        <h2 className="text-center text-white fw-bold">🏆 IPL Points Table</h2>
        <div className="table-container">
          <table className="table table-bordered table-hover shadow text-center">
            <thead className="table-header">
              <tr>
                <th>#</th>
                <th>🏏 Team</th>
                <th>🔢 Points</th>
                <th>📊 NRR</th>
              </tr>
            </thead>
            <tbody>
              {teams.map((team, index) => (
                <tr key={team.id}>
                  <td className="fw-bold">{index + 1}</td>
                  <td className="team-cell">
                    <img
                      src={teamLogos[team.teamName] || "/img/default.png"}
                      alt={`${team.teamName} Logo`}
                      className="team-logo"
                    />
                    <span className="fw-bold">{team.teamName}</span>
                  </td>
                  <td className="fw-bold text-primary">{team.points}</td>
                  <td className="fw-bold text-success">{team.nrr.toFixed(3)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style>
        {`
          /* Background */
          .score-table-container {
            background: linear-gradient(to right, #ff7e5f, #feb47b);
            min-height: 100vh;
            padding: 30px;
            position: relative;
          }

          /* Back Button */
          .back-button {
            position: absolute;
            top: 20px;
            left: 20px;
            background: #ff9800;
            color: white;
            border: none;
            padding: 8px 15px;
            font-size: 16px;
            border-radius: 5px;
            cursor: pointer;
            transition: background 0.3s ease-in-out;
          }

          .back-button:hover {
            background: #e68900;
          }

          /* Table Container */
          .table-container {
            background: #fff;
            padding: 20px;
            border-radius: 12px;
            box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
          }

          /* Table Header */
          .table-header {
            background: #ff9800;
            color: white;
          }

          /* Team Cell */
          .team-cell {
            display: flex;
            align-items: center;
            gap: 10px;
          }

          /* Team Logo */
          .team-logo {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            border: 2px solid #333;
            object-fit: contain;
          }

          /* Table Hover */
          .table tbody tr:hover {
            background: rgba(255, 215, 0, 0.2);
          }
        `}
      </style>
    </div>
  );
};

export default ScoreTable;
