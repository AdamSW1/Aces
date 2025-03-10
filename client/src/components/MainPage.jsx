// import { useEffect, useState } from 'react';
import '../styles/main.css';
import Leaderboard from "./Leaderboard";
import { useEffect, useState } from 'react';
import fetchInfo from './utils/request_utils';
import LobbySelect from '../components/common/LobbySelect';
import { useAuth } from "./../hooks/useAuth";
import { useNavigate } from 'react-router-dom';

export default function MainPage({ authed }) {
  const [games, setGames] = useState([]);
  const [showLobbyList, setShowLobbyList] = useState(false);
  const [selectedGame, setSelectedGame] = useState(null);
  const navigate = useNavigate();

  const { username } = useAuth() ?? {};

  useEffect(() => {
    (async () => {
      const data = await fetchInfo("/api/games/");
      setGames(data.games);
    })();
  }, [username]);

  function handleClick(gameName){
    const gamesWithoutLobbies = ["Solitaire", "Slots", "Roulette"];
    setSelectedGame(gameName);
    if(gamesWithoutLobbies.includes(gameName)){
      navigate(`/${gameName}`);
      return;
    }
    setShowLobbyList(!showLobbyList);
  }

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
              {games.map((game)=>(
                <div className="column" key={`${game.name}`} onClick={()=>{handleClick(game.name);}}>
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
