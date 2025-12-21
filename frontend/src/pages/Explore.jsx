import React, { useState } from "react";

const apiBase = import.meta.env.VITE_API_URL || "http://localhost:3001";

const Explore = () => {
  const [date, setDate] = useState("");
  const [games, setGames] = useState([]);
  const [gamesLoading, setGamesLoading] = useState(false);

  const [playerId, setPlayerId] = useState("");
  const [playerInfo, setPlayerInfo] = useState(null);
  const [playerLoading, setPlayerLoading] = useState(false);

  const [season, setSeason] = useState("2024");
  const [standings, setStandings] = useState([]);
  const [standingsLoading, setStandingsLoading] = useState(false);

  // Fetch games
  const fetchGames = async () => {
    if (!date) return;
    setGamesLoading(true);
    try {
      const res = await fetch(`${apiBase}/api/games/date/${date}`);
      const data = await res.json();
      setGames(data.response || []);
    } catch (err) {
      console.error(err);
    }
    setGamesLoading(false);
  };

  // Fetch player
  const fetchPlayer = async () => {
    if (!playerId) return;
    setPlayerLoading(true);
    try {
      const res = await fetch(`${apiBase}/api/statistics/player/${playerId}`);
      const data = await res.json();
      setPlayerInfo(data.response?.[0] || null);
    } catch (err) {
      console.error(err);
    }
    setPlayerLoading(false);
  };

  // Fetch standings
  const fetchStandings = async () => {
    setStandingsLoading(true);
    try {
      const res = await fetch(`${apiBase}/api/standings/standard/${season}`);
      const data = await res.json();
      setStandings(data);
    } catch (err) {
      console.error(err);
    }
    setStandingsLoading(false);
  };

  const east = standings.filter(t => t.conference?.name === "East");
  const west = standings.filter(t => t.conference?.name === "West");

  return (
    <section className="page explore-page">
      <div className="section-title">
        <h2>Explore NBA Data</h2>
      </div>

      <div className="explore-grid">

        {/* Games Panel */}
        <div className="panel">
          <h3>Games by Date</h3>
          <div className="panel-controls">
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            <button className="primary" onClick={fetchGames}>
              {gamesLoading ? "Loading..." : "Fetch Games"}
            </button>
          </div>

          <div className="panel-body">
            {games.map((game) => (
              <div key={game.id} className="data-card">
                <div className="data-card-title">
                  {game.teams.visitors.name} @ {game.teams.home.name}
                </div>
                <p className="scoreline">
                  {game.scores.visitors.points} - {game.scores.home.points}
                </p>
                <p className="muted">{game.arena.name}, {game.arena.city}</p>
                <span className="tag">{game.status.long}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Player Panel */}
        <div className="panel">
          <h3>Player Lookup</h3>
          <div className="panel-controls">
            <input
              type="text"
              placeholder="Player ID"
              value={playerId}
              onChange={(e) => setPlayerId(e.target.value)}
            />
            <button className="primary" onClick={fetchPlayer}>
              {playerLoading ? "Loading..." : "Fetch Player"}
            </button>
          </div>

          {playerInfo && (
            <div className="data-card">
              <h3>{playerInfo.firstname} {playerInfo.lastname}</h3>
              <p>Height: {playerInfo.height?.meters} m</p>
              <p>Weight: {playerInfo.weight?.kilograms} kg</p>
              <p>College: {playerInfo.college ?? "N/A"}</p>
              <p>Birth Country: {playerInfo.birth?.country}</p>
            </div>
          )}
        </div>

        {/* Standings Panel */}
        <div className="panel">
          <h3>Standings</h3>
          <div className="panel-controls">
            <input
              type="text"
              value={season}
              onChange={(e) => setSeason(e.target.value)}
            />
            <button className="primary" onClick={fetchStandings}>
              {standingsLoading ? "Loading..." : "Fetch Standings"}
            </button>
          </div>

          <div className="panel-body">
            <h4>Eastern Conference</h4>
            {east.map((team) => (
              <div key={team.team.id} className="data-card">
                <div className="data-card-title">{team.team.name}</div>
                <p>Record: {team.win} - {team.loss}</p>
                <p>Rank: {team.conference.rank}</p>
              </div>
            ))}

            <h4>Western Conference</h4>
            {west.map((team) => (
              <div key={team.team.id} className="data-card">
                <div className="data-card-title">{team.team.name}</div>
                <p>Record: {team.win} - {team.loss}</p>
                <p>Rank: {team.conference.rank}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Explore;
