import "../styles/main.css";
import "../styles/blackjack.css";
import Leaderboard from "./Leaderboard";
import { useState, useEffect } from "react";
import GameCard from "./common/game/card";
import Shuffle from "shuffle";
import { hit, resetBoard } from "./utils/blackjack_utils.mjs";

export default function BlackjackPage() {
  const [deck, setDeck] = useState();
  const [dealerCards, setDealerCards] = useState([]);
  const [playerCards, setPlayerCards] = useState([]);
  // Going to move this into its own component eventually
  // eslint-disable-next-line no-unused-vars
  const [canDoubleDown, setCanDoubleDown] = useState(false);
  const [isTurnOver, setIsTurnOver] = useState(true);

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
          <div className="cards-section">
            <h2> Dealer Cards </h2>
            {dealerCards.map((card, index) => {
              return (
                <GameCard
                  text={`${card.description}${card.suit}`}
                  key={card.description + "-" + card.suit}
                  visible={index != 0}
                ></GameCard>
              );
            })}
          </div>
          <div className="cards-section">
            <h2> Player Cards </h2>
            {playerCards.map((card) => {
              return (
                <GameCard
                  text={`${card.description}${card.suit}`}
                  key={card.description + "-" + card.suit}
                ></GameCard>
              );
            })}
          </div>
          <div id="blackjack-buttons">
            <button
              disabled={!isTurnOver}
              onClick={() => {
                setIsTurnOver(!isTurnOver);
                resetBoard(setPlayerCards, setDealerCards, deck, setDeck);
              }}>
              Start Game
            </button>
            <button
              disabled={isTurnOver}
              onClick={() => hit(playerCards, setPlayerCards, deck, setDeck)}>
              Hit
            </button>
            <button
              disabled={isTurnOver}
              onClick={() => setIsTurnOver(!isTurnOver)}>
              Stand
            </button>
            <button disabled={!canDoubleDown}> Double Down </button>
          </div>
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
