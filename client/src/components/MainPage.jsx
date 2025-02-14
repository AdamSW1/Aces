// import { useEffect, useState } from 'react';
import "../styles/main.css";
import { Link } from "react-router-dom";

export default function MainPage() {
  // const [text, setText] = useState({});

  return (
    <>
      <div id="main-flex">
        <div id="game-section">
          <h2> Games </h2>
          <div id="game-menu">
            <div className="column">
              <Link to="/" className="game">
                <h2> Solitaire </h2>
              </Link>
              <Link to="/blackjack" className="game">
                <h2> Blackjack </h2>
              </Link>
            </div>
            <div className="column">
              <div className="game">
                <h2> TBA </h2>
              </div>
              <div className="game">
                <h2> TBA </h2>
              </div>
            </div>
            <div className="column">
              <div className="game">
                <h2> TBA </h2>
              </div>
            </div>
          </div>
        </div>
        <div id="leaderboard">
          <h2> Leaderboard </h2>
          <table>
            <thead>
              <tr id="table-headers">
                <td> Username </td>
                <td> Money Lost </td>
              </tr>
            </thead>
            <tbody>
              <tr className="leaderboard-entry gold">
                <td> idk </td>
                <td> 1234$ </td>
              </tr>
              <tr className="leaderboard-entry silver">
                <td> idk </td>
                <td> 1234$ </td>
              </tr>
              <tr className="leaderboard-entry bronze">
                <td> idk </td>
                <td> 1234$ </td>
              </tr>
              <tr className="leaderboard-entry">
                <td> idk </td>
                <td> 1234$ </td>
              </tr>
              <tr className="leaderboard-entry">
                <td> idk </td>
                <td> 1234$ </td>
              </tr>
              <tr className="leaderboard-entry">
                <td> idk </td>
                <td> 1234$ </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
