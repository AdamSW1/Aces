import "../styles/main.css";
import '../styles/slots.css';

import Leaderboard from "./Leaderboard";
// import { useState, useEffect } from "react";

export default function Slots(){
  return (
    <main>
      <div>
        <section id="blackjack-leaderboard-and-chat">
          <Leaderboard></Leaderboard>
          <section id="chat-section">
            <h2> Chat </h2>
            <div id="chat"> </div>
          </section>
          </section>
      </div>
    </main>
  );
}