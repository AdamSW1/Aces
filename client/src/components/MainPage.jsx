// import { useEffect, useState } from 'react';
import "../styles/main.css";
import { Link } from "react-router-dom";
import Leaderboard from "./Leaderboard";
import { useEffect, useState } from "react";
import fetchInfo from "./utils/request_utils";
import { useAuth } from "./../hooks/useAuth";

export default function MainPage({ authed }) {
  const [games, setGames] = useState([]);

  const { username } = useAuth() ?? {};

  useEffect(() => {
    (async () => {
      const data = await fetchInfo("/api/games/");
      setGames(data.games);
    })();
  }, []);

  return (
    <>
      <div id="main-flex">
        {
          showLobbyList && <LobbySelect game={selectedGame} setShowLobbyList={setShowLobbyList}/>
        }
        <div id="game-section">
          {!authed && !username && <h3>Must be logged in to play a game!</h3>}
          <h2> Games </h2>
          <div id="game-menu">
            {games.map((game) => (
              <div className="column" key={`${game.name}`}>
                <Link to={`/${game.name.toLowerCase()}`} className="game">
                  <img
                    src={`/assets/${game.name.toLowerCase()}-logo.png`}
                    alt={`${game.name} logo`}
                  />
                  <h2> {game.name} </h2>
                </Link>
              </div>
            ))}
          </div>
        </div>
        <div id="leaderboard">
          <h2> Leaderboard </h2>
          <Leaderboard></Leaderboard>
        </div>
      </div>
    </>
  );
}
