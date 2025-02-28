import GameCard from "./common/game/card";
import Shuffle from "shuffle";
import { useState, useEffect } from "react";

export default function Poker() {
  const [deck, setDeck] = useState(null);
  const [dealerCards, setDealerCards] = useState([]);
  const [playerCards, setPlayerCards] = useState([]);

  useEffect(() => {
    const freshDeck = new Shuffle.shuffle
    setDeck(freshDeck);
    
    const initialPlayerCards = deck.draw(2);
    setPlayerCards(initialPlayerCards);
  }, []);

  return (
    <>
      {playerCards.map((card, index) => (
        <GameCard
          text={`${card.description}${card.suit}`}
          key={`${card.description}-${card.suit}`}
          visible={index !== 0}
        />
      ))}
    </>
  );
}
