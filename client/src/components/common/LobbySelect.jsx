import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../../styles/lobbySelect.css";
import { getSocket, disconnectSocket } from "../utils/socketService_utils";

export default function LobbySelect({ game, setShowLobbyList }) {
  const { t } = useTranslation();
  const [lobbies, setLobbies] = useState([]);
  const navigate = useNavigate();
  const socket = getSocket();

  useEffect(() => {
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

    const onUnload = () => {
      socket.off("receivePlayerCount");
      disconnectSocket();
    };

    window.onbeforeunload = function () {
      return onUnload();
    };

    return () => {
      onUnload();
    };
  }, [game, lobbies]);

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