import '../../styles/header.css';
import Login from './Login';
import { Link } from "react-router-dom";
import { useAuth } from '../../hooks/useAuth';
import { addBalance } from '../utils/betting_utils.mjs';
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
        <p>Balance: {balance}</p>
        <button
          onClick={() => {
            addBalance(email, balance, 1000, refreshSession);
          }}
        > Add 1000 </button>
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
      <ToggleTheme></ToggleTheme>
    </header>
  );
}