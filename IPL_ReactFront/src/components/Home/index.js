import { Component } from 'react';
import { Link } from 'react-router-dom';
import { Oval } from 'react-loader-spinner';
import TeamCard from '../TeamCard';
import './index.css';

const teamsApiUrl = 'https://apis.ccbp.in/ipl';

class Home extends Component {
  state = {
    isLoading: true,
    teams: [],
    filteredTeams: [],
    searchValue: '',
    filterType: 'all',
  };

  componentDidMount() {
    this.getTeams();
  }

  getTeams = async () => {
    const response = await fetch(teamsApiUrl);
    const fetchedData = await response.json();
    const formattedData = fetchedData.teams.map(team => ({
      name: team.name,
      id: team.id,
      teamImageUrl: team.team_image_url,
      type: team.type || 'domestic',
    }));
    this.setState({ teams: formattedData, filteredTeams: formattedData, isLoading: false });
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
    return filteredTeams.length === 0 ? (
      <p className="no-results">No Teams Found</p>
    ) : (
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
        <header className="header full-width">
          <div className="header-left">
            <Link to="/" className="header-title">IPL Dashboard</Link>
            <nav className="nav-links">
              <Link to="/home" className="nav-item">Home</Link>
              <Link to="/contact" className="nav-item">Contact</Link>
              <Link to="/ScoreTable" className="nav-item">Score Table</Link>
              <Link to="/fixtures" className="nav-item">Fixtures</Link>
              <Link to="/about" className="nav-item">About</Link>
            </nav>
          </div>
          <div className="auth-links">
            <Link to="/login" className="auth-item">User Login</Link>
            <Link to="/admin" className="auth-item">Admin Login</Link>
            <Link to="/register" className="auth-item">Register</Link>
          </div>
        </header>

        <div className="search-filter-container">
          <input type="text" value={searchValue} onChange={this.handleSearch} placeholder="Search Teams..." className="search-bar" />
          <select value={filterType} onChange={this.handleFilterChange} className="filter-dropdown">
            <option value="all">All</option>
            <option value="domestic">Domestic</option>
            <option value="international">International</option>
          </select>
        </div>

        {isLoading ? this.renderLoader() : this.renderTeamsList()}

        <footer className="footer full-width">
          <div className="footer-container">
            <div className="footer-section">
              <h4>TEAM</h4>
              <ul>
                <li><Link to="/team-matches/CSK">Chennai Super Kings</Link></li>
                <li><Link to="/team-matches/DC">Delhi Capitals</Link></li>
                <li><Link to="/team-matches/KKR">Kolkata Knight Riders</Link></li>
                <li><Link to="/team-matches/MI">Mumbai Indians</Link></li>
              </ul>
            </div>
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
          <div className="footer-bottom">
            <p>&copy; 2025 IPL Dashboard. All rights reserved.</p>
          </div>
        </footer>
      </div>
    );
  }
}

export default Home;
