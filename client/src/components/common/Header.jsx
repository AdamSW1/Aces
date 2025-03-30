import "../../styles/header.css";
import Login from "./Login";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import ToggleTheme from "./ToggleTheme";
import ToggleLanguage from "./ToggleLanguage";
import { io } from "socket.io-client";
import { useEffect, useState } from "react";
import { use } from "react";
/**
 * A React component that renders a Header containing a logo, a login section, balance section,
 * links to different routes`
 *
 * @component
 * @returns {React.JSX.Element} The rendered Header component.
 */
export default function Header() {
  const { username } = useAuth();
  const socket = io();
  const [globalMessages, setGlobalMessages] = useState("");
  const [messageVisible, setMessageVisible] = useState(false);
  useEffect(() => {
    socket.on("GlobalMessages", (receivedMessage, messageType) => {
    
      if(messageType == "admin"){
        setGlobalMessages(receivedMessage);
        setMessageVisible(true);
  
       //time out to hide messages 
        setTimeout(() => {
          setMessageVisible(false);
          setGlobalMessages("");
        }, 15000);
      }
      else {
        setGlobalMessages(receivedMessage);
        setMessageVisible(true);

        setTimeout(() => {
          setMessageVisible(false);
          setGlobalMessages("");
        }, 15000);
      }
      return
    });

    // Clean up the socket listener when the component unmounts
    return () => {
      socket.off("GlobalMessages");
    };
  }, []);

  return (
    <header id="header">
      <Login />

      <Link to={"/"}>
        <img id="logo-image" src="./assets/logo-temp.webp" />
      </Link>
      <div
        id="balance-section"
        style={{
          visibility: username ? "visible" : "hidden",
        }}
      ></div>
      <Link to={"/lootboxes"}>
        <img id="lootbox-image" src="./assets/lootbox.svg" />
      </Link>

      {messageVisible && (
        <div
          id="global-message"
        >
          {globalMessages}
        </div>
      )}

      <ToggleTheme />
      <ToggleLanguage />
    </header>
  );
}
