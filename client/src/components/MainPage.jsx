import "../styles/main.css";
import Leaderboard from "./Leaderboard";
import { useEffect, useState } from "react";
import fetchInfo from "./utils/request_utils";
import LobbySelect from "../components/common/LobbySelect";
import { useAuth } from "./../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import Setup from "./common/Setup";
import { useTranslation } from "react-i18next"; // Import i18n hook

/**
 * Main page component that displays available games, leaderboard,
 * and handles user authentication, setup, and timeout status
 * 
 * @component
 * @param {Object} props - Component properties
 * @param {boolean} props.authed - Indicates if the user is authenticated
 * @returns {React.JSX.Element} The rendered MainPage component
 */
export default function MainPage({ authed }) {
  const { t } = useTranslation();
  const [games, setGames] = useState([]);
  const [showLobbyList, setShowLobbyList] = useState(false);
  const [showSetup, setShowSetup] = useState(false);
  const [selectedGame, setSelectedGame] = useState(null);
  const [showTimeoutPopup, setShowTimeoutPopup] = useState(false);
  const [isTimedOut, setIsTimedOut] = useState(false);
  const [updatedUser, setUpdatedUser] = useState(null);
  const navigate = useNavigate();

  const { username, status, timeoutTime, timeoutDate } = useAuth() ?? {};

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

  /**
   * Fetches user data by username
   * 
   * @returns {Promise<Object>} A promise that resolves to the user data
   */
  async function getUserByName(){
    const response = await fetch(`/api/user/${username}`);
    const data = await response.json();
    return data.userData[0];
  }

  useEffect(() => {
    // If user is timed out, check if timeout has expired
    // If expired, update the user's status in the database
    if (status === 'timedOut' && timeoutDate && timeoutTime) {
      const timeoutStartDate = new Date(timeoutDate);
      const currentTime = new Date();
      const timeoutEndDate = new Date(timeoutStartDate);
      timeoutEndDate.setHours(timeoutEndDate.getHours() + timeoutTime);

      if (currentTime < timeoutEndDate) {
        setShowTimeoutPopup(true);
        setIsTimedOut(true);
      } else {
        setShowTimeoutPopup(false);
        setIsTimedOut(false);
        (async () =>{
          const user = await getUserByName();
          // Update the users status to 'complete' in the database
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
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, timeoutDate, timeoutTime, updatedUser]);

  /**
   * Handles game selection clicks
   * 
   * @param {string} gameName - The name of the selected game
   */
  function handleClick(gameName) {
    if (isTimedOut) {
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

  /**
   * Formats the remaining timeout duration into hours and minutes
   * 
   * @param {string} timeoutDateStr - The starting date of the timeout in string format
   * @param {number} timeoutHours - The number of hours for the timeout
   * @returns {string} The formatted time remaining (e.g., "2 hours and 30 minutes")
   */
  function formatTimeRemaining(timeoutDateStr, timeoutHours) {
    const timeoutStartDate = new Date(timeoutDateStr);
    const timeoutEndDate = new Date(timeoutStartDate);
    timeoutEndDate.setHours(timeoutEndDate.getHours() + timeoutHours);
    const currentTime = new Date();
    const timeDiff = timeoutEndDate - currentTime;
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
          {!authed && !username && <h3>{t("mainPage.loginMessage")}</h3>}
          <h2>{t("mainPage.games")}</h2>
          <div id="game-menu">
            {games.map((game) => (
              <div
                className="column"
                key={game.name}
                onClick={() => handleClick(game.name)}
              >
                <div className="game">
                  <img
                    src={`https://acesblob.blob.core.windows.net/pfpblob/${game.name.toLowerCase()}-logo.webp`}
                    alt={`${game.name} logo`}
                  />
                  <h2>{game.name}</h2>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div id="leaderboard">
          <h2>{t("mainPage.leaderboard")}</h2>
          <Leaderboard
            secondColumn={t("leaderboard.moneyLost")}
            gameName="home"
          />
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
            <h2>{t("mainPage.accountSuspended")}</h2>
            <p>{t("mainPage.accountSuspendedMessage")}</p>
            <p>{t("mainPage.timeRemaining")}{formatTimeRemaining(timeoutDate, timeoutTime)}</p>
            <p>{t("mainPage.timeoutMessage")}</p>
            <button onClick={() => setShowTimeoutPopup(false)}>{t("mainPage.close")}</button>
          </div>
        </div>
      )}
    </>
  );
}