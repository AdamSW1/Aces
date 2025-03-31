import "../../styles/header.css";
import Login from "./Login";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import ToggleTheme from "./ToggleTheme";
import ToggleLanguage from "./ToggleLanguage";
import { io } from "socket.io-client";
import { useEffect, useState } from "react";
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
  const [globalMessages, setGlobalMessages] = useState(" emssage");
  const [messageVisible, setMessageVisible] = useState(false);
  const [cooldown, setCooldown] = useState(false);

  useEffect(() => {
    /**
     * A use effect to listen on emit messages to display global messages
     * sets appropriate states for message display
     * Has a check to prevent spam 
     */
    const handleGlobalMessage = (receivedMessage) => {
      if (!messageVisible && !cooldown) {
        setGlobalMessages(receivedMessage);
        setMessageVisible(true);

        // Show message for 10 seconds
        setTimeout(() => {
          setMessageVisible(false);
          setGlobalMessages("");
          setCooldown(true);

          // After 20 seconds of cooldown, allow a new message
          setTimeout(() => {
            setCooldown(false);
          }, 20000); // Cooldown 
        }, 10000); // Message display duration
      }
    };

    socket.on("GlobalMessageLoot", handleGlobalMessage);

    // Cleanup the socket listener when the component unmounts
    return () => {
      socket.off("GlobalMessageLoot", handleGlobalMessage);
    };
  }, [messageVisible, cooldown]); // Now listen to both messageVisible and cooldown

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

      {messageVisible && <div id="global-message">{globalMessages}</div>}

      <ToggleTheme />
      <ToggleLanguage />
    </header>
  );
}
