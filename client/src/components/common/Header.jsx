import '../../styles/header.css';
import Login from './Login';
import { Link } from "react-router-dom";

export default function Header(){
  return(
    <header id="header">
      <Login/>
      <Link to={"/"} >
        <img id="logo-image" src="./assets/logo-temp.png"/>
      </Link>
      <Link to={"/lootbox"}>
        <img id="lootbox-image" src="./assets/lootbox.svg"/>
      </Link>
    </header>
  );
}