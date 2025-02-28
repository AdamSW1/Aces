import '../../styles/header.css';
import Login from './Login';
import { Link } from "react-router-dom";
import { useAuth } from '../../hooks/useAuth';

export default function Header(){
  const { balance } = useAuth();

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