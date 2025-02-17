import "../styles/main.css";
import "../styles/blackjack.css";
import Leaderboard from "./Leaderboard";
import { useState, useEffect } from "react";
import GameCard from "./common/game/card";
import Shuffle from "shuffle";

export default function BlackjackPage() {
  // eslint-disable-next-line no-unused-vars
  const [deck, setDeck] = useState();
  const [dealerCards, setDealerCards] = useState([])
  const [playerCards, setPlayerCards] = useState([])

  useEffect(() => {
    const newDeck = Shuffle.shuffle();
    setDealerCards(newDeck.draw(2));
    setPlayerCards(newDeck.draw(2));
    setDeck(newDeck);
  }, []);

  return (
    <main>
      <h1> Blackjack </h1>
      <div id="main-flex">
        <section id="blackjack-section">
          <h2> Dealer Cards </h2>
          {dealerCards.map((card, index) => {
            return <GameCard
              text={`${card.description}${card.suit}`}
              key={card.description + "-" + card.suit}
              visible={index != 0}
            > </GameCard>
          })}
          <h2> Player Cards </h2>
          {playerCards.map((card) => {
            return <GameCard
              text={`${card.description}${card.suit}`}
              key={card.description + "-" + card.suit}
            > </GameCard>
          })}
        </section>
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
