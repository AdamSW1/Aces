// import { useEffect, useState } from 'react';
import '../styles/main.css';
import Leaderboard from "./Leaderboard";
import { useEffect, useState } from 'react';
import fetchInfo from './utils/request_utils';
import LobbySelect from '../components/common/LobbySelect';

export default function MainPage() {
  const [games, setGames] = useState([]);
  const [showLobbyList, setShowLobbyList] = useState(false);
  const [selectedGame, setSelectedGame] = useState(null);

  useEffect(()=>{
    (async() => {
      const data = await fetchInfo('/api/games/');
      console.log(data);
      setGames(data.games);
    })();
  }, []);

  function handleClick(gameName){
    setSelectedGame(gameName)
    setShowLobbyList(!showLobbyList)
  }

  return (
    <>
      <div id="main-flex">
        {
          showLobbyList && <LobbySelect game={selectedGame}/>
        }
        <div id="game-section">
          <h2> Games </h2>
          <div id="game-menu">
              {games.map((game)=>(
                <div className="column" key={`${game.name}`} onClick={()=>{handleClick(game.name)}}>
                  {/* <Link to= {`/${game.name.toLowerCase()}`} className="game"> */}
                  <div className="game">
                  <img src={`/assets/${game.name.toLowerCase()}-logo.png`} alt={`${game.name} logo`}/>
                  <h2> {game.name} </h2>
                  </div>
                  {/* </Link> */}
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
