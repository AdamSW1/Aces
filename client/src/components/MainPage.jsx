// import { useEffect, useState } from 'react';
import "../styles/main.css";
import { Link } from "react-router-dom";
import Leaderboard from "./Leaderboard";
import { useEffect, useState } from "react";
import fetchInfo from "./utils/request_utils";

export default function MainPage() {
  const [games, setGames] = useState([]);

  useEffect(() => {
    (async () => {
      const data = await fetchInfo("/api/games/");
      console.log(data);
      setGames(data.games);
    })();
  }, []);

  return (
    <>
      <div id="main-flex">
        <div id="game-section">
          <h2> Games </h2>
          <div id="game-menu">
            {games.map((game) => (
              <Link
                to={`/${game.name.toLowerCase()}`}
                className="game"
                key={`${game.name}`}
              >
                <img
                  src={`/assets/${game.name.toLowerCase()}-logo.png`}
                  alt={`${game.name} logo`}
                />
                <h2> {game.name} </h2>
              </Link>
            ))}
            {/* <Link to="/solitaire" className="game">
                <img src='/assets/solitaire-logo.png' alt='Solitaire Logo'/>
                <h2> Solitaire </h2>
              </Link>
              <Link to="/blackjack" className="game">
                <img src='/assets/blackjack-logo.png' alt='Blackjack Logo'/>
                <h2> Blackjack </h2>
              </Link> */}
          </div>
          {/* <div className="column">
            <Link to="/roulette" className="game">
              <img src="/assets/roulette-logo.png" alt="Roulette Logo" />
              <h2> Roulette </h2>
            </Link>
            <div className="game">
              <h2> TBA </h2>
            </div>
          </div> */}
          {/* <div className="column">
            <div className="game">
              <h2> TBA </h2>
            </div>
          </div> */}
        </div>
      </div>
      <div id="leaderboard">
        <h2> Leaderboard </h2>
        <Leaderboard></Leaderboard>
      </div>
    </>
  );
}
