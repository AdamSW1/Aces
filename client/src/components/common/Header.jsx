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
  const [globalMessages, setGlobalMessages] = useState("SOmehitn something something");
  const [messageVisible, setMessageVisible] = useState(true);
  const [currentMessageType, setCurrentMessageType] = useState("admin");
  
  useEffect(() => {
    socket.on("GlobalMessages", (receivedMessage, messageType) => {
      if (messageType === "admin") {
        // If an admin message comes in, override any existing message
        setGlobalMessages(receivedMessage);
        setMessageVisible(true);
        setCurrentMessageType("admin");

        // Timeout to hide the admin message after 15 seconds
        setTimeout(() => {
          setMessageVisible(false);
          setGlobalMessages("");
          setCurrentMessageType("");
        }, 15000);
      } else if (messageType === "prize" && currentMessageType !== "admin") {
        // If a prize message comes in, only show it if no admin message is currently visible
        setGlobalMessages(receivedMessage);
        setMessageVisible(true);
        setCurrentMessageType("prize");

        // Timeout to hide the prize message after 5 seconds
        setTimeout(() => {
          setMessageVisible(false);
          setGlobalMessages("");
          setCurrentMessageType("");
        }, 5000);
      }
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
