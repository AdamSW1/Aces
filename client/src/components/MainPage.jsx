// import { useEffect, useState } from 'react';
import "../styles/main.css";
import Leaderboard from "./Leaderboard";
import { useEffect, useState } from "react";
import fetchInfo from "./utils/request_utils";
import LobbySelect from "../components/common/LobbySelect";
import { useAuth } from "./../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import Setup from "./common/Setup";

export default function MainPage({ authed }) {
  const [games, setGames] = useState([]);
  const [showLobbyList, setShowLobbyList] = useState(false);
  const [showSetup, setShowSetup] = useState(false);
  const [selectedGame, setSelectedGame] = useState(null);
  const [showTimeoutPopup, setShowTimeoutPopup] = useState(false);
  const [isTimedOut, setIsTimedOut] = useState(false);
  const [updatedUser, setUpdatedUser] = useState(null);
  const navigate = useNavigate();

  const { username, status, timeoutTime, timeoutDate } = useAuth() ?? {};

  const [time, setTime] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => setTime(Date.now()), 60000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (username !== "") {
      (async () => {
        const data = await fetchInfo("/api/games/");
        if (data != null) {
          setGames(data.games);
        }
      })();
    }
  }, [username]);

  useEffect(() => {
    if (status === "incomplete") {
      setShowSetup(true);
    } else {
      setShowSetup(false);
    }
  }, [status]);


  async function getUserByName(){
    const response = await fetch(`/api/user/${username}`);
    const data = await response.json();
    return data.userData;
  }

  // Checking if the user has been timed out
  useEffect(() => {
    if (status === 'timedOut' && timeoutDate && timeoutTime) {
      const timeoutStartDate = new Date(timeoutDate);
      const currentTime = new Date();

      // Calculate end of timeout period 
      const timeoutEndDate = new Date(timeoutStartDate);
      timeoutEndDate.setHours(timeoutEndDate.getHours() + timeoutTime);

      if (currentTime < timeoutEndDate) {
        setShowTimeoutPopup(true);
        setIsTimedOut(true);
      } else {
        setShowTimeoutPopup(false);
        setIsTimedOut(false);
        (async () =>{
          // Update the users status to 'complete' in the database
          const user = await getUserByName();
          setUpdatedUser({ ...user, status: 'complete' });
          const response = await fetch('/api/user/update', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updatedUser),
          });
          if(!response.ok){
            console.error("error updating user");
          }
        })();

      }
    } else {
      setShowTimeoutPopup(false);
      setIsTimedOut(false);
    }
  }, [status, timeoutDate, timeoutTime, time]);

  function handleClick(gameName) {

    // if user is timed out stop them from going to games 
    if(isTimedOut){
      setShowTimeoutPopup(true);
      return;
    }

    const gamesWithoutLobbies = ["Solitaire", "Slots", "Roulette"];
    setSelectedGame(gameName);
    if (gamesWithoutLobbies.includes(gameName)) {
      navigate(`/${gameName.toLowerCase()}`);
      return;
    }
    setShowLobbyList(!showLobbyList);
  }

  function formatTimeRemaining(timeoutDateStr, timeoutHours) {
    const timeoutStartDate = new Date(timeoutDateStr);
    const timeoutEndDate = new Date(timeoutStartDate);
    timeoutEndDate.setHours(timeoutEndDate.getHours() + timeoutHours);
    
    const currentTime = new Date();
    const timeDiff = timeoutEndDate - currentTime;
    
    // this is for converting milliseconds to hours and minutes
    const hours = Math.floor(timeDiff / (1000 * 60 * 60));
    const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
    
    return `${hours} hour${hours !== 1 ? 's' : ''} and ${minutes} minute${minutes !== 1 ? 's' : ''}`;
  }

  return (
    <>
      <div id="main-flex" className={showSetup ? "blur-background" : ""}>
        {showLobbyList && (
          <LobbySelect
            game={selectedGame}
            setShowLobbyList={setShowLobbyList}
          />
        )}
        <div id="game-section">
          {!authed && !username && <h3>Must be logged in to play a game!</h3>}
          <h2> Games </h2>
          <div id="game-menu">
            {games.map((game) => (
              <div
                className="column"
                key={game.name}
                onClick={() => handleClick(game.name)}
              >
                <div className="game">
                  <img
                    src={`/assets/${game.name.toLowerCase()}-logo.webp`}
                    alt={`${game.name} logo`}
                  />
                  <h2> {game.name} </h2>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div id="leaderboard">
          <h2> Leaderboard </h2>
          <Leaderboard
            secondColumn="Money Lost"
            gameName="home"
          ></Leaderboard>
        </div>
      </div>

      {showSetup && (
        <div className="setup-overlay">
          <Setup />
        </div>
      )}

      {showTimeoutPopup && (
        <div className="setup-overlay">
          <div className="timeout-popup">
            <h2>Account Temporarily Suspended</h2>
            <p>Your account is currently timed out.</p>
            <p>Time remaining: {formatTimeRemaining(timeoutDate, timeoutTime)}</p>
            <p>You will be able to play again after the timeout period ends.</p>
            <button onClick={() => setShowTimeoutPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}
