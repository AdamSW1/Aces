import '../../styles/header.css';
import Login from './Login';

export default function Header(){
  return(
    <header id="header">
      <Login/>
      <img id="logo-image" src="./assets/logo-temp.png"/>
      <img id="lootbox-image" src="./assets/lootbox.svg"/>
    </header>
  );
}