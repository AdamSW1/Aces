import '../../styles/header.css';
import Login from './Login';
import { Link } from "react-router-dom";
import { useAuth } from '../../hooks/useAuth';
import ToggleTheme from './ToggleTheme';

export default function Header(){
  const { email, balance, username, refreshSession, role } = useAuth();

  return(
    <header id="header">
      <Login/>
      <Link to={"/"} >
        <img id="logo-image" src="./assets/logo-temp.png"/>
      </Link>
      <div id="balance-section" style={{
          visibility:
            username ? "visible" : "hidden",
        }}>
      </div>
      <Link to={"/lootboxes"}>
        <img id="lootbox-image" src="./assets/lootbox.svg"/>
      </Link>

      { role === 'admin' || role === 'owner' &&
        <Link to={"/admin"}>
            <div id="admin-dash-btn">
              Admin Dashboard
            </div>
        </Link>
      }
      <ToggleTheme/>
    </header>
  );
}