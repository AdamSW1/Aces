import {useState, useEffect} from 'react'
import { useNavigate } from "react-router-dom";


export default function LobbySelect({game}){
  const [lobbies, setLobbies] = useState([]);
  const navigate = useNavigate()

  useEffect(() =>{
    const getRooms = async () => {
      try {
        const resp = await fetch(`/api/chats/lobbies/${game}`);
        const rooms = await resp.json();
        console.log(rooms);
        setLobbies(rooms);
      } catch (e) {
        //need a proper UI
        console.error('No rooms available' + e.message);
      }
    };
    getRooms();
  }, [game])

  function handleLobbyClick(path, lobby){
    
    navigate(path, {state: {"lobby":lobby}});
  }

  return(
    <section>
      {lobbies.map((l)=>(
        <div key={`${game}-lobby-${l.lobby}`} onClick={()=>{handleLobbyClick(`/${game}`, l.lobby)}}>
            Lobby: {l.lobby}  
            players: {l.playerCount}
        </div>
      ))}
    </section>
  )
}