// import { useEffect, useState } from 'react';
import '../styles/main.css';

export default function MainPage() {
  // const [text, setText] = useState({});

  return (
    <div>
      <div id="main-flex">
        <div id="game-menu">
          <div className="game">
            <h2> Solitaire </h2>
          </div>
          <div className="game">
            <h2> Roulette </h2>
          </div>
          <div className="game">
            <h2> Blackjack </h2>
          </div>
          <div className="game">
            <h2> Uno </h2>
          </div>
          <div className="game">
            <h2> Slot Machine </h2>
          </div>
          <div className="game"></div>
        </div>
        <div id="leaderboard">
          <h2> Leaderboard </h2>
          <table>
              <tr id="table-headers">
                <td> Username </td>
                <td> Earnings </td>
              </tr>
              <tr className="leaderboard-entry gold"> 
              <td> idk </td>
              <td> 1234 </td>
              </tr>
              <tr className="leaderboard-entry silver"> 
              <td> idk </td>
              <td> 1234 </td>
              </tr>
              <tr className="leaderboard-entry bronze"> 
              <td> idk </td>
              <td> 1234 </td>
              </tr>
              <tr className="leaderboard-entry"> 
              <td> idk </td>
              <td> 1234 </td>
              </tr>
              <tr className="leaderboard-entry"> 
              <td> idk </td>
              <td> 1234 </td>
              </tr>
              <tr className="leaderboard-entry"> 
              <td> idk </td>
              <td> 1234 </td>
              </tr>
          </table>
        </div>
      </div>
    </div>
  );
}