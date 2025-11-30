import { Component } from 'react';
import { Link } from 'react-router-dom';
import { Oval } from 'react-loader-spinner';
import TeamCard from '../TeamCard';

import './index.css';

const teamsApiUrl = 'https://apis.ccbp.in/ipl';
const corsProxyUrl = 'https://cors-anywhere.herokuapp.com/';

const liveScoresApiUrl = `${corsProxyUrl}https://www.cricapi/matches?apikey=558ceaa3-d2d2-44c5-b72d-67801542bc53`;

class Home extends Component {
  state = {
    isLoading: true,
    teams: [],
    filteredTeams: [],
    searchValue: '',
    filterType: 'all',
    liveMatches: [],
  };

  componentDidMount() {
    this.getTeams();
    this.getLiveScores();
  }

  setTeams = (formattedData, isLoading) => {
    this.setState({
      teams: formattedData,
      filteredTeams: formattedData,
      isLoading,
    });
  };

  getTeams = async () => {
    const response = await fetch(teamsApiUrl);
    const fetchedData = await response.json();
    const formattedData = fetchedData.teams.map(team => ({
      name: team.name,
      id: team.id,
      teamImageUrl: team.team_image_url,
      type: team.type || 'domestic', // Add type if available
    }));
    this.setTeams(formattedData, false);
  };

  getLiveScores = async () => {
    try {
      const response = await fetch(liveScoresApiUrl, {mode: 'no-cors'})
      .then(response => {
        // Handle response here
      })
      .catch(error => console.error(error));
      const data = await response.json();
  
      // Extract the matches from the API response
      const liveMatches = data.data.map(match => ({
        id: match.id,
        name: match.name,
        status: match.status,
        matchType: match.matchType,
        venue: match.venue,
        date: match.date,
        teams: match.teams,
        score: match.score,
      }));
  
      this.setState({ liveMatches });
    } catch (error) {
      console.error('Error fetching live scores:', error);
    }
  };

  renderLiveScores = () => {
    const { liveMatches } = this.state;
  
    if (liveMatches.length === 0) {
      return <p>No live matches available at the moment.</p>;
    }
  
    return (
      <div className="live-scores-container">
        <h2 className="live-scores-heading">Live Scores</h2>
        <ul className="live-matches-list">
          {liveMatches.map(match => (
            <li key={match.id} className="live-match-item">
              <h3>{match.teams[0]} vs {match.teams[1]}</h3>
              <p><strong>Match:</strong> {match.name}</p>
              <p><strong>Status:</strong> {match.status}</p>
              <p><strong>Venue:</strong> {match.venue}</p>
              <p><strong>Date:</strong> {new Date(match.date).toDateString()}</p>
              <div className="match-score">
                {match.score.map((inning, index) => (
                  <p key={index}>
                    <strong>{inning.inning}:</strong> {inning.r}/{inning.w} ({inning.o} overs)
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  handleSearch = event => {
    const searchValue = event.target.value.toLowerCase();
    const { teams, filterType } = this.state;
    const filteredTeams = teams.filter(
      team =>
        team.name.toLowerCase().includes(searchValue) &&
        (filterType === 'all' || team.type === filterType)
    );
    this.setState({ searchValue, filteredTeams });
  };

  handleFilterChange = event => {
    const filterType = event.target.value;
    const { teams, searchValue } = this.state;
    const filteredTeams = teams.filter(
      team =>
        team.name.toLowerCase().includes(searchValue) &&
        (filterType === 'all' || team.type === filterType)
    );
    this.setState({ filterType, filteredTeams });
  };

  renderTeamsList = () => {
    const { filteredTeams } = this.state;

    if (filteredTeams.length === 0) {
      return <p className="no-results">No Teams Found</p>;
    }

    return (
      <ul className="teams-list">
        {filteredTeams.map(teamData => (
          <TeamCard key={teamData.id} teamData={teamData} />
        ))}
      </ul>
    );
  };

  renderLoader = () => (
    <div className="loader-container">
      <Oval type="Oval" color="#ffffff" height={50} />
    </div>
  );

  render() {
    const { isLoading, searchValue, filterType } = this.state;

    return (
      <div className="home-container">
        <nav className="navbar">
          <div className="navbar-logo-title">
            <Link to="/" className="navbar-logo-link">
              <img
                src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
                alt="ipl-logo"
                className="navbar-logo"
              />
            </Link>
            <h1 className="navbar-title">IPL Dashboard</h1>
          </div>
          <ul className="navbar-links">
            <li>
              <Link to="/home" className="nav-link">
                Home
              </Link>
            </li>
            <li>
              <Link to="/contact" className="nav-link">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/about" className="nav-link">
                About Us
              </Link>
            </li>
          </ul>
          <Link to="/login">
            <button className="login-button">Login</button>
          </Link>
        </nav>

        <div className="search-filter-container">
          <input
            type="text"
            value={searchValue}
            onChange={this.handleSearch}
            placeholder="Search Teams..."
            className="search-bar"
          />
          <select
            value={filterType}
            onChange={this.handleFilterChange}
            className="filter-dropdown"
          >
            <option value="all">All</option>
            <option value="domestic">Domestic</option>
            <option value="international">International</option>
          </select>
        </div>

        {this.renderLiveScores()}

        {isLoading ? this.renderLoader() : this.renderTeamsList()}
      </div>
    );
  }
}

export default Home;
