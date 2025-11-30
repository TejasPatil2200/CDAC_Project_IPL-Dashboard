import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Oval } from 'react-loader-spinner';

import LatestMatch from '../LatestMatch';
import MatchCard from '../MatchCard';

import './index.css';

const teamMatchesApiUrl = 'https://apis.ccbp.in/ipl/';

const TeamMatches = () => {
  const { id } = useParams(); // Access route parameters
  const [isLoading, setIsLoading] = useState(true);
  const [recentMatchesData, setRecentMatchesData] = useState({});

  useEffect(() => {
    const getRecentMatches = async () => {
      const response = await fetch(`${teamMatchesApiUrl}${id}`);
      const fetchedData = await response.json();
      const formattedData = {
        teamBannerURL: fetchedData.team_banner_url,
        latestMatch: formatMatchObject(fetchedData.latest_match_details),
        recentMatches: fetchedData.recent_matches.map(match =>
          formatMatchObject(match)
        ),
      };
      setRecentMatchesData(formattedData);
      setIsLoading(false);
    };

    getRecentMatches();
  }, [id]);

  const formatMatchObject = data => ({
    umpires: data.umpires,
    result: data.result,
    manOfTheMatch: data.man_of_the_match,
    id: data.id,
    date: data.date,
    venue: data.venue,
    competingTeam: data.competing_team,
    competingTeamLogo: data.competing_team_logo,
    firstInnings: data.first_innings,
    secondInnings: data.second_innings,
    matchStatus: data.match_status,
  });

  const renderLoader = () => (
    <div className="loader-container">
      <Oval type="Oval" color="#ffffff" height={50} />
    </div>
  );

  const renderRecentMatchesList = () => (
    <ul className="recent-matches-list">
      {recentMatchesData.recentMatches.map(match => (
        <MatchCard key={match.id} matchData={match} />
      ))}
    </ul>
  );

  const renderTeamMatches = () => (
    <div className="team-matches-container">
      <img
        src={recentMatchesData.teamBannerURL}
        alt="team banner"
        className="team-banner"
      />
      <LatestMatch latestMatchData={recentMatchesData.latestMatch} />
      {renderRecentMatchesList()}
    </div>
  );

  return (
    <div className={`team-matches-route-container ${id.toLowerCase()}`}>
      {isLoading ? renderLoader() : renderTeamMatches()}
    </div>
  );
};

export default TeamMatches;
