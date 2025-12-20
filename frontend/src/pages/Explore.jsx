import React, { useMemo, useState } from "react";
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const apiBase = import.meta.env.VITE_API_URL || "http://localhost:3001";

const Explore = () => {
  const [date, setDate] = useState("2019-11-28");
  const [games, setGames] = useState([]);
  const [gamesLoading, setGamesLoading] = useState(false);

  const [playerId, setPlayerId] = useState("175");
  const [playerStats, setPlayerStats] = useState([]);
  const [statsLoading, setStatsLoading] = useState(false);

  const [league, setLeague] = useState("standard");
  const [season, setSeason] = useState("2019");
  const [conference, setConference] = useState("east");
  const [standings, setStandings] = useState([]);
  const [standingsLoading, setStandingsLoading] = useState(false);

  const fetchGames = async () => {
    setGamesLoading(true);
    try {
      const response = await fetch(`${apiBase}/api/games/date/${date}`);
      const data = await response.json();
      setGames(data.api?.games || []);
    } catch (error) {
      console.error(error);
    } finally {
      setGamesLoading(false);
    }
  };

  const fetchPlayerStats = async () => {
    setStatsLoading(true);
    try {
      const response = await fetch(
        `${apiBase}/api/statistics/player/${playerId}`
      );
      const data = await response.json();
      setPlayerStats(data.api?.statistics || []);
    } catch (error) {
      console.error(error);
    } finally {
      setStatsLoading(false);
    }
  };

  const fetchStandings = async () => {
    setStandingsLoading(true);
    try {
      const response = await fetch(
        `${apiBase}/api/standings/${league}/${season}/${conference}`
      );
      const data = await response.json();
      setStandings(data.api?.standings || []);
    } catch (error) {
      console.error(error);
    } finally {
      setStandingsLoading(false);
    }
  };

  const chartData = useMemo(() => {
    const recent = [...playerStats].slice(0, 8).reverse();
    return {
      labels: recent.map((stat) => `Game ${stat.gameId}`),
      datasets: [
        {
          label: "Points",
          data: recent.map((stat) => Number(stat.points || 0)),
          backgroundColor: "#f2a93b",
          borderRadius: 6,
        },
      ],
    };
  }, [playerStats]);

  const chartOptions = {
    plugins: {
      legend: {
        labels: { color: "#f2f2f2", font: { family: "Space Grotesk" } },
      },
    },
    scales: {
      x: {
        ticks: { color: "#c8c8c8", font: { family: "Space Grotesk" } },
        grid: { color: "rgba(255,255,255,0.05)" },
      },
      y: {
        ticks: { color: "#c8c8c8", font: { family: "Space Grotesk" } },
        grid: { color: "rgba(255,255,255,0.05)" },
      },
    },
  };

  return (
    <section className="page explore-page">
      <div className="section-title">
        <h2>Explore live NBA data</h2>
        <p>
          Each panel uses FetchAPI to hit a custom backend endpoint, so you can
          pull fresh data on demand.
        </p>
      </div>

      <div className="explore-grid">
        <div className="panel">
          <h3>Games by date</h3>
          <div className="panel-controls">
            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
            <button className="primary" onClick={fetchGames}>
              {gamesLoading ? "Loading..." : "Fetch games"}
            </button>
          </div>
          <div className="panel-body">
            {games.length === 0 ? (
              <p className="muted">No games loaded yet.</p>
            ) : (
              <div className="card-list">
                {games.map((game) => (
                  <div key={game.gameId} className="data-card">
                    <div className="data-card-title">
                      {game.vTeam?.fullName} @ {game.hTeam?.fullName}
                    </div>
                    <p>
                      {game.city}, {game.arena}
                    </p>
                    <p className="scoreline">
                      {game.vTeam?.score?.points} -{" "}
                      {game.hTeam?.score?.points}
                    </p>
                    <span className="tag">{game.statusGame}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="panel">
          <h3>Player statistics</h3>
          <div className="panel-controls">
            <input
              type="text"
              value={playerId}
              onChange={(event) => setPlayerId(event.target.value)}
              placeholder="Player ID"
            />
            <button className="primary" onClick={fetchPlayerStats}>
              {statsLoading ? "Loading..." : "Fetch stats"}
            </button>
          </div>
          <div className="panel-body">
            {playerStats.length === 0 ? (
              <p className="muted">No stats loaded yet.</p>
            ) : (
              <>
                <div className="chart-shell">
                  <Bar data={chartData} options={chartOptions} />
                </div>
                <div className="table-shell">
                  <table>
                    <thead>
                      <tr>
                        <th>Game</th>
                        <th>PTS</th>
                        <th>REB</th>
                        <th>AST</th>
                        <th>MIN</th>
                      </tr>
                    </thead>
                    <tbody>
                      {playerStats.slice(0, 10).map((stat) => (
                        <tr key={stat.gameId}>
                          <td>{stat.gameId}</td>
                          <td>{stat.points}</td>
                          <td>{stat.totReb}</td>
                          <td>{stat.assists}</td>
                          <td>{stat.min}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="panel">
          <h3>Conference standings</h3>
          <div className="panel-controls triple">
            <input
              type="text"
              value={league}
              onChange={(event) => setLeague(event.target.value)}
              placeholder="League"
            />
            <input
              type="text"
              value={season}
              onChange={(event) => setSeason(event.target.value)}
              placeholder="Season"
            />
            <input
              type="text"
              value={conference}
              onChange={(event) => setConference(event.target.value)}
              placeholder="Conference"
            />
            <button className="primary" onClick={fetchStandings}>
              {standingsLoading ? "Loading..." : "Fetch standings"}
            </button>
          </div>
          <div className="panel-body">
            {standings.length === 0 ? (
              <p className="muted">No standings loaded yet.</p>
            ) : (
              <div className="card-list">
                {standings.slice(0, 10).map((team) => (
                  <div key={team.teamId} className="data-card">
                    <div className="data-card-title">
                      Team {team.teamId}
                    </div>
                    <p>
                      Record {team.win} - {team.loss}
                    </p>
                    <p className="scoreline">
                      Conf rank {team.conference?.rank}
                    </p>
                    <span className="tag">
                      {team.conference?.name} | {team.division?.name}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Explore;
