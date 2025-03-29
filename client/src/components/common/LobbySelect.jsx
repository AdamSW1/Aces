import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../../styles/lobbySelect.css";
import { getSocket, disconnectSocket } from "../utils/socketService_utils";

/**
 * @name LobbySelect
 * @description Component that shows a popup of all the lobbies and their player counts for a game
 * @param {Object} props - Component props
 * @param {string} props.game - Name of the game to show the lobbies for
 * @param {React.SetStateAction} props.setShowLobbyList - Callback for when the lobby list is closed
 * @returns a section with a close button and a list of lobbies for a game 
 */
export default function LobbySelect({ game, setShowLobbyList }) {
  const { t } = useTranslation();
  const [lobbies, setLobbies] = useState([]);
  const navigate = useNavigate();
  const socket = getSocket();

  useEffect(() => {
    /** gets all the lobbies for the passed game name */
    const getRooms = async () => {
      try {
        const resp = await fetch(`/api/chats/tables/${game}`);
        const rooms = await resp.json();
        setLobbies(rooms);
      } catch (e) {
        console.error(t("lobbySelect.noRooms") + ": " + e.message);
      }
    };
    getRooms();

    socket.emit("getLobbyPlayers", game);
    socket.on("receivePlayerCount", (lobbiesWithPlayers) => {
      const updatedLobbies = lobbies.map((lobby) => {
        const matchingLobby = lobbiesWithPlayers.find((l) => l.lobby === lobby.lobby);
        return matchingLobby ? { ...lobby, playerCount: matchingLobby.playerCount } : lobby;
      });
      setLobbies(updatedLobbies);
    });

    /** Handler for disconnecting the socket when the window is unloaded */
    const onUnload = () => {
      socket.off("receivePlayerCount");
      disconnectSocket();
    };

    /** call onUnload function if the window is refreshed or closed */
    window.onbeforeunload = function () {
      return onUnload();
    };

    return () => {
      onUnload();
    };
  }, [game, lobbies]);

  /** navigate to the appropriate game and pass it the chosen lobby */
  function handleLobbyClick(path, lobby) {
    navigate(path, { state: { lobby: lobby } });
  }

  return (
    <section className="lobby-select">
      <div id="close-lobby-select" onClick={() => setShowLobbyList(false)}>
        {t("lobbySelect.close")}
      </div>
      <ul id="lobby-list">
        {lobbies.map((l) => (
          <li
            className="lobby"
            key={`${game}-lobby-${l.lobby}`}
            onClick={() => handleLobbyClick(`/${game}`, l.lobby)}
          >
            <div className="lobby-number">
              {t("lobbySelect.lobby")} {l.lobby}:
            </div>
            <div className="lobby-players">
              {l.playerCount} {t("lobbySelect.players")}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}