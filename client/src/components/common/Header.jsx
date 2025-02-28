import '../../styles/header.css';
import Login from './Login';
import { Link } from "react-router-dom";
import { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import fetchInfo from '../utils/request_utils';

export default function Header(){
  const [balance, setBalance] = useState(0);
  const { username } = useAuth();
  useEffect(()=>{
      (async() => {
        const data = await fetchInfo(`/api/users/${username}`);
        setBalance(data.userData[0].balance);
      })();
    }, [username]);
  return(
    <header id="header">
      <Login/>
      <Link to={"/"} >
        <img id="logo-image" src="./assets/logo-temp.png"/>
      </Link>
      <p>Balance: {balance}</p>
      <Link to={"/lootbox"}>
        <img id="lootbox-image" src="./assets/lootbox.svg"/>
      </Link>
    </header>
  );
}