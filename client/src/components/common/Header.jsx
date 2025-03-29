import '../../styles/header.css';
import Login from './Login';
import { Link } from "react-router-dom";
import { useAuth } from '../../hooks/useAuth';
import ToggleTheme from './ToggleTheme';
import ToggleLanguage from './ToggleLanguage';

/**
 * A React component that renders a Header containing a logo, a login section, balance section, 
 * links to different routes
 * 
 * @component
 * @returns {React.JSX.Element} The rendered Header component.
 */
export default function Header(){
  const { username } = useAuth();

  return(
    <header id="header">
      <Login/>
      
      <Link to={"/"} >
        <img id="logo-image" src="./assets/logo-temp.webp"/>
      </Link>
      <div id="balance-section" style={{
          visibility:
            username ? "visible" : "hidden",
        }}>
      </div>
      <Link to={"/lootboxes"}>
        <img id="lootbox-image" src="./assets/lootbox.svg"/>
      </Link>
      <ToggleTheme/>
      <ToggleLanguage/>
    </header>
  );
}