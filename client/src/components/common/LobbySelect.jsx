import {useState, useEffect} from 'react';
import { useNavigate } from "react-router-dom";

import { io } from 'socket.io-client';
const socket = io();

export default function LobbySelect({game}){
  const [lobbies, setLobbies] = useState([]);
  const navigate = useNavigate();

  useEffect(() =>{
    const getRooms = async () => {
      try {
        const resp = await fetch(`/api/chats/tables/${game}`);
        const rooms = await resp.json();
        setLobbies(rooms);
      } catch (e) {
        //need a proper UI
        console.error('No rooms available' + e.message);
      }
    };
    getRooms();

    socket.emit('getLobbyPlayers', game);

    socket.on('receivePlayerCount', (lobbiesWithPlayers) => {

      const updatedLobbies = lobbies.map(lobby => {
        const matchingLobby = lobbiesWithPlayers.find(l => l.lobby === lobby.lobby);
        return matchingLobby ? { ...lobby, playerCount: matchingLobby.playerCount } : lobby;
      });
      setLobbies(updatedLobbies);
    });

  }, [game, lobbies]);


  function handleLobbyClick(path, lobby){
    navigate(path, {state: {"lobby":lobby}});
  }

  return(
    <section>
      {lobbies.map((l)=>(
        <div key={`${game}-lobby-${l.lobby}`} onClick={()=>{handleLobbyClick(`/${game}`, l.lobby);}}>
            Lobby: {l.lobby}  
            players: {l.playerCount}
        </div>
      ))}
    </section>
  );
}