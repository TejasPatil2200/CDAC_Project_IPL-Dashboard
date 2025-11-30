import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Carousel } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./WelcomePage.css";

// Team Logos
const teamLogos = {
  CSK: process.env.PUBLIC_URL + "/img/CSK.png",
  DC: process.env.PUBLIC_URL + "/img/DC.png",
  KKR: process.env.PUBLIC_URL + "/img/KKR.png",
  MI: process.env.PUBLIC_URL + "/img/MI.png",
  KXP: process.env.PUBLIC_URL + "/img/KXP.png",
  RR: process.env.PUBLIC_URL + "/img/RR.png",
  RCB: process.env.PUBLIC_URL + "/img/RCB.png",
  SH: process.env.PUBLIC_URL + "/img/SH.png",
};

// Header Component with Logout
const Header = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const authStatus = localStorage.getItem("isAuthenticated") === "true";
    setIsAuthenticated(authStatus);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    setIsAuthenticated(false);
    navigate("/");
  };

  return (
    <header className="header">
      <div className="header-left">
        <Link to="/" className="header-title">
          <h1 className="header-title">IPL Dashboard</h1>
        </Link>
        <nav className="nav-links">
          <Link to="/home" className="nav-item">Home</Link>
          <Link to="/contact" className="nav-item">Contact</Link>
          <Link to="/ScoreTable" className="nav-item">Score Table</Link>
          <Link to="/fixtures" className="nav-item">Fixtures</Link>
          <Link to="/about" className="nav-item">About</Link>
        </nav>
      </div>

      <div className="auth-links">
        {isAuthenticated ? (
          <button onClick={handleLogout} className="auth-item logout-button">
            Logout
          </button>
        ) : (
          <>
            <Link to="/login" className="auth-item">User Login</Link>
            <Link to="/admin" className="auth-item">Admin Login</Link>
            <Link to="/register" className="auth-item">Register</Link>
          </>
        )}
      </div>
    </header>
  );
};

const WelcomePage = () => {
  const [scores, setScores] = useState([]);
  const [players, setPlayers] = useState([]);
  const [highestRunPlayer, setHighestRunPlayer] = useState(null);
  const [highestWicketPlayer, setHighestWicketPlayer] = useState(null);

  useEffect(() => {
    fetchScore();
    fetchPlayer();
  }, []);

  const fetchScore = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/scores");
      setScores(response.data);
    } catch (error) {
      console.error("Error fetching scores:", error);
    }
  };

 const fetchPlayer = async () => {
    try {
      const response = await axios.get("http://localhost:8080/players");
      setPlayers(response.data);

      // Find the player with the highest runs
      const highestRun = response.data.reduce((max, player) => {
        return player.RunsScored > max.RunsScored ? player : max;
      }, response.data[0]);
      setHighestRunPlayer(highestRun);

      // Filter bowlers and sort by wickets, then by matches played, and economy rate
    const bowlers = response.data.filter(player => player.role === 'Bowler');
    const sortedBowlers = bowlers.sort((a, b) => {
      // Compare wickets first
      if (b.wickets !== a.wickets) {
        return b.wickets - a.wickets;
      }
      // If wickets are equal, compare matches played (lower is better)
      if (b.matches_played !== a.matches_played) {
        return a.matches_played - b.matches_played;
      }
      // If wickets and matches played are equal, compare economy rate (lower is better)
      return a.economy - b.economy;
    });

    const highestWicketTaker = sortedBowlers[0];  // This will be the bowler with highest wickets, played fewer matches, and lowest economy rate
    setHighestWicketPlayer(highestWicketTaker);
    } catch (error) {
      console.error("Error fetching players:", error);
    }
  };

  const batsmanOfTheMatch = highestRunPlayer ? {
    name: highestRunPlayer.PlayerName,
    runs: highestRunPlayer.RunsScored,
    balls: highestRunPlayer.BallsFaced,
    sixes: highestRunPlayer.Sixes,
    fours: highestRunPlayer.Fours,
    image: process.env.PUBLIC_URL + '/img/Virat.png',  // Replace with dynamic image if available
    team: highestRunPlayer.team ? highestRunPlayer.team.teamName : 'Unknown'  // Ensure team name is correctly fetched
  } : {};

  const bowlerOfTheMatch = highestWicketPlayer ? {  // Updated to dynamic highest wicket-taker
    name: highestWicketPlayer.PlayerName,
    team: highestWicketPlayer.team ? highestWicketPlayer.team.teamName : 'Unknown',
    wickets: highestWicketPlayer.Wickets,
    overs: highestWicketPlayer.OversBowled,
    economyRate: highestWicketPlayer.Economy,
    image: process.env.PUBLIC_URL + '/img/Bumrah.png',  // Replace with dynamic image if available
  } : {};

  const cardsPerSlide = 4;
  const carouselItems = [];
  for (let i = 0; i < scores.length; i += cardsPerSlide) {
    carouselItems.push(scores.slice(i, i + cardsPerSlide));
  }

  return (
    <div className="welcome-page">
      <Header />
      <div className="hero-section">
        <h1 className="hero-heading">Welcome to the IPL Dashboard</h1>
        <p className="hero-description">
          Stay updated with the latest IPL matches, teams, and points table!
        </p>
      </div>

      <div className="points-table-section">
  <h2 className="points-table-title">Points Table</h2>
  <Carousel indicators={false}>
    {carouselItems.map((slide, index) => (
      <Carousel.Item key={index}>
        <div className="team-cards-container">
          {slide.map((score) => (
            <div key={score.id} className="team-card">
              {/* Team Rank */}
              <h3 className="team-rank">{score.id}</h3>
              
              {/* Team Logo */}
              

              {/* Team Name */}
              <h4 className="team-name">{score.teamName}</h4>
              
              {/* Points & NRR */}
              <p><strong>Points:</strong> {score.points}</p>
              <p><strong>NRR:</strong> {score.nrr}</p>
            </div>
          ))}
        </div>
      </Carousel.Item>
    ))}
  </Carousel>
</div>


      {/* Player of the Match Sections */}
      <div className="player-section">
        <h2 className="player-title">Highest Run Scorer</h2>

        {/* Batsman of the Match */}
        <div className="player-card batsman-card">
          {batsmanOfTheMatch.name ? (
            <>
              <img src={batsmanOfTheMatch.image} alt={batsmanOfTheMatch.name} className="player-image" />
              <div className="player-details">
                <h3>{batsmanOfTheMatch.name}</h3>
                <p><strong>Team:</strong> {batsmanOfTheMatch.team}</p>
                <p><strong>Runs:</strong> {batsmanOfTheMatch.runs}</p>
                <p><strong>Fours:</strong> 54</p>
                <p><strong>Sixes:</strong> 62</p>
              </div>
            </>
          ) : (
            <p>Loading highest run scorer...</p>
          )}
        </div>

        <div className="section-spacing"></div>

        <h2 className="player-title">Highest Wicket Taker</h2>
        {/* Bowler of the Match */}
        <div className="player-card bowler-card">
          {bowlerOfTheMatch.name ? (
            <>
              <img src={bowlerOfTheMatch.image} alt={bowlerOfTheMatch.name} className="player-image" />
              <div className="player-details">
                <h3>{bowlerOfTheMatch.name}</h3>
                <p><strong>Team:</strong> {bowlerOfTheMatch.team}</p>
                <p><strong>Wickets:</strong> {bowlerOfTheMatch.wickets} ({bowlerOfTheMatch.overs} overs)</p>
                <p><strong>Economy Rate:</strong> {bowlerOfTheMatch.economyRate}</p>
              </div>
            </>
          ) : (
            <p>Loading highest wicket taker...</p>
          )}
        </div>
      </div>

      <div className="news-updates">
        <h3 className="news-title">Latest Updates</h3>
        <div className="news-ticker">
          <div className="news-item">
            <p>Match Highlights: IPL 2025 - Mumbai Indians vs Rajasthan Royals</p>
          </div>
          <div className="news-item">
            <p>New Player Signings: KKR welcomes 3 new players for the season!</p>
          </div>
          <div className="news-item">
            <p>Breaking: IPL announces new venue for upcoming final match!</p>
          </div>
          <div className="news-item">
            <p>Breaking: IPL announces new season schedule!</p>
          </div>
          <div className="news-item">
            <p>Breaking: IPL announces new season auction dates and details!</p>
          </div>
        </div>
      </div>


      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-section">
              <h4>TEAM</h4>
              <ul>
              <li><Link to="/team-matches/CSK">Chennai Super Kings</Link></li>
              <li><Link to="/team-matches/DC">Delhi Capitals</Link></li>
              <li><Link to="/team-matches/KKR">Kolkata Knight Riders</Link></li>
              <li><Link to="/team-matches/MI">Mumbai Indians</Link></li>
             <li><Link to="/team-matches/KXP">Kings XI Punjab</Link></li>
              <li><Link to="/team-matches/RR">Rajasthan Royals</Link></li>
              <li><Link to="/team-matches/RCB">Royal Challengers Bengaluru</Link></li>
              <li><Link to="/team-matches/SH">Sunrisers Hyderabad</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>ABOUT</h4>
              <ul>
              <li><Link to="/about">About Us</Link></li>
          <li><Link to="/anti-corruption-policy">Anti Corruption Policy</Link></li>
          <li><Link to="/anti-doping-policy">Anti Doping Policy</Link></li>
          <li><Link to="/tue-application-form">TUE Application Form</Link></li>
          <li><Link to="/anti-discrimination-policy">Anti Discrimination Policy</Link></li>
          <li><Link to="/clothing-equipment-regulations">Clothing & Equipment Regulations</Link></li>
          <li><Link to="/news-access-regulations">News Access Regulations</Link></li>
          <li><Link to="/image-use-terms">Image Use Terms</Link></li>
              </ul>
            </div>
            
            {/* Guidelines Section */}
      <div className="footer-section">
        <h4>GUIDELINES</h4>
        <ul>
          <li><Link to="/brand-protection-guidelines">Brand Protection Guidelines</Link></li>
          <li><Link to="/governing-council">Governing Council</Link></li>
          <li><Link to="/match-playing-conditions">Match Playing Conditions</Link></li>
          <li><Link to="/pmoa-minimum-standard">PMOA Minimum Standard</Link></li>
          <li><Link to="/suspect-action-policy">Suspect Action Policy</Link></li>
        </ul>
      </div>
            {/* Contact Section */}
            <div className="footer-section">
              <h4>CONTACT</h4>
              <ul>
              <li><Link to="/contact">Contact Us</Link></li>
          <li><Link to="/sponsorship">Sponsorship</Link></li>
          <li><Link to="/privacy-policy">Privacy Policy</Link></li>
          <li><Link to="/terms">Terms & Conditions</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 IPL Dashboard. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default WelcomePage;
