/* eslint-disable no-unused-vars */
import GameCard from "./common/game/card";
import Shuffle from "shuffle";
import { useState, useEffect } from "react";
import "../styles/poker.css";

export default function Poker() {
  const [deck, setDeck] = useState(null);
  const [communityCards, setCommunityCards] = useState([]);
  const [playerCards, setPlayerCards] = useState([]);
  const [pot, setPot] = useState(0);
  const [playerChips, setPlayerChips] = useState(1000);
  const [betAmount, setBetAmount] = useState(0);
  const [start, setStart] = useState(false);
  const [currentBet, setCurrentBet] = useState(0);
  const [playerHasRaised, setPlayerHasRaised] = useState(false);

  useEffect(() => {
    const freshDeck = Shuffle.shuffle();
    setDeck(freshDeck);
  }, []);

  function startGame() {
    if (!deck) return;

    setPlayerCards(deck.draw(2));
    setCommunityCards(deck.draw(3));
    setStart(true);
    setPot(0);
    setBetAmount(0);
    setCurrentBet(0);
    setPlayerHasRaised(false);
  }

  function handleCheck() {
    // Not implmented yet
  }

  function handleBet() {
    // Not implemented yet
  }

  function handleCall() {
    // Not implemented yet
  }

  function handleRaise() {
    // Not implemented yet
  }

  function handleFold() {
    setStart(false);
  }

  return (
    <div className="poker-table">
      <h2>Pot: ${pot}</h2>


      <div className="hands">
        <div className="community-cards">
          <h2>Community Cards</h2>
          <div>
            {communityCards.map((card) => (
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

      {!start ? (
        <button className="poker-button" onClick={startGame}>
          Start Game
        </button>
      ) : (
        <>
          <div className="poker-actions">
            <input
              type="number"
              min="0"
              max={playerChips}
              value={betAmount}
              onChange={(e) => setBetAmount(Number(e.target.value))}
              placeholder="Bet Amount"
            />
            <button onClick={handleCheck}>Check</button>
            <button onClick={handleBet}>Bet</button>
            <button onClick={handleCall} disabled={!playerHasRaised}>
              Call
            </button>
            <button onClick={handleRaise}>Raise</button>
            <button onClick={handleFold}>Fold</button>
          </div>
          <h3>Your Chips: ${playerChips}</h3>
        </>
      )}
    </div>
  );
}
