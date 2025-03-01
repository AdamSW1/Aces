import GameCard from "./common/game/card";
import Shuffle from "shuffle";
import { useState, useEffect } from "react";
import "../styles/Poker.css";

export default function Poker() {
  const [deck, setDeck] = useState(null);
  const [dealerCards, setDealerCards] = useState([]);
  const [playerCards, setPlayerCards] = useState([]);

  useEffect(() => {
    const freshDeck = Shuffle.shuffle();
    setDeck(freshDeck);
  }, []);

  function startGame() {
    if (!deck) return;

    setPlayerCards(deck.draw(2));
    // setDealerCards(deck.draw(2));
  }
  return (
    <div className="poker-table">
      <div className="hands">
        <div className="dealer-hand">
          <h2>Dealer&apos;s Hand</h2>
          <div>
          {dealerCards.map((card) => (
              <GameCard
                text={`${card.description}${card.suit}`}
                key={`${card.description}-${card.suit}`}
              />
            ))}
          </div>
        </div>
        <div className="player-hand">
          <h2>Your Hand</h2>
          <div>
            {playerCards.map((card) => (
              <GameCard
                text={`${card.description}${card.suit}`}
                key={`${card.description}-${card.suit}`}
              />
            ))}
          </div>
        </div>
      </div>
  
      <button className="poker-button" onClick={startGame}>Start Game</button>
    </div>
  );
  
}
