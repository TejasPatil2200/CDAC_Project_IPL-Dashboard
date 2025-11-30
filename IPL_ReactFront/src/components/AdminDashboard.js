import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="admin-dashboard">
      <div className="container text-center">
        <h2 className="dashboard-title">🏏 Admin Dashboard</h2>
        <p className="dashboard-subtitle">Manage IPL Data Seamlessly</p>

        <div className="btn-group mt-4">
          <button className="admin-btn btn-score" onClick={() => navigate("/admin/scoretable")}>
            🏆 Update Score Table
          </button>
          <button className="admin-btn btn-fixtures" onClick={() => navigate("/admin/fixtures")}>
            📅 Update Fixtures
          </button>
        </div>
      </div>

      <style>
        {`
          .admin-dashboard {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            background: linear-gradient(to right, #ff6f61, #ff9a8b);
            text-align: center;
          }

          .dashboard-title {
            font-size: 2.8rem;
            font-weight: bold;
            color: white;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
          }

          .dashboard-subtitle {
            font-size: 1.4rem;
            color: white;
            opacity: 0.8;
            margin-bottom: 30px;
          }

          .btn-group {
            display: flex;
            justify-content: center;
            gap: 20px;
          }

          .admin-btn {
            font-size: 1.5rem;
            padding: 15px 30px;
            border: none;
            border-radius: 12px;
            font-weight: bold;
            transition: transform 0.2s, box-shadow 0.2s;
          }

          .admin-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0px 5px 15px rgba(0, 0, 0, 0.2);
          }

          .btn-score {
            background: #4CAF50;
            color: white;
          }

          .btn-score:hover {
            background: #45a049;
          }

          .btn-fixtures {
            background: #007bff;
            color: white;
          }

          .btn-fixtures:hover {
            background: #0056b3;
          }
        `}
      </style>
    </div>
  );
};

export default AdminDashboard;
