import {useState, useEffect} from 'react'
import { Link } from "react-router-dom";


export default function LobbySelect({game}){
  const [lobbies, setLobbies] = useState([]);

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

  return(
    <section>
      {lobbies.map((l)=>(
        <div key={`${game}-lobby-${l.lobby}`}>
          <Link to={`/${game}`} state={{"lobby":l.lobby}}>
            Lobby: {l.lobby}  
            players: {l.playerCount}
          </Link>
        </div>
      ))}
    </section>
  )
}