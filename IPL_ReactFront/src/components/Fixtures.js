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

const Fixtures = () => {
  const [fixtures, setFixtures] = useState([]);
  const navigate = useNavigate();

  const fetchFixtures = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/fixtures");
      setFixtures(response.data);
    } catch (error) {
      console.error("Error fetching fixtures:", error);
    }
  };

  useEffect(() => {
    fetchFixtures();
  }, []);

  return (
    <div className="fixtures-table-container">
      {/* Back Button - FIXED */}
      <button className="back-button" onClick={() => navigate(-1)}>⬅ Back</button>

      <div className="container mt-5">
        <h2 className="text-center text-white fw-bold">⚡ IPL Fixtures</h2>
        <div className="table-container">
          <table className="table table-bordered table-hover shadow text-center">
            <thead className="table-header">
              <tr>
                <th>📅 Date</th>
                <th>🏏 Match</th>
                <th>🏟️ Venue</th>
                <th>📊 Result</th>
              </tr>
            </thead>
            <tbody>
              {fixtures.map((fixture) => (
                <tr key={fixture.id}>
                  <td className="fw-bold">
                    {new Date(fixture.matchDate).toLocaleDateString()}
                  </td>
                  <td className="team-cell">
                    <img
                      src={teamLogos[fixture.team1] || "/img/default.png"}
                      alt={`${fixture.team1} Logo`}
                      className="team-logo"
                    />
                    <span className="fw-bold">{fixture.team1}</span>
                    <span> vs </span>
                    <img
                      src={teamLogos[fixture.team2] || "/img/default.png"}
                      alt={`${fixture.team2} Logo`}
                      className="team-logo"
                    />
                    <span className="fw-bold">{fixture.team2}</span>
                  </td>
                  <td>{fixture.venue}</td>
                  <td className="fw-bold">{fixture.result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Styles */}
      <style>
        {`
          /* Background */
          .fixtures-table-container {
            background: linear-gradient(to right, #6a11cb, #2575fc);
            min-height: 100vh;
            padding: 30px;
            position: relative;
          }

          /* Back Button - FIXED */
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
            z-index: 1000; /* Fixes visibility issue */
          }

          .back-button:hover {
            background: #e64a19;
            transform: scale(1.05);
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
            background: #00bcd4;
            color: white;
          }

          /* Team Cell */
          .team-cell {
            display: flex;
            align-items: center;
            gap: 10px;
            justify-content: center;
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
            background: rgba(0, 188, 212, 0.2);
          }
        `}
      </style>
    </div>
  );
};

export default Fixtures;
