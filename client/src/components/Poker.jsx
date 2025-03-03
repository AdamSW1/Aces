/* eslint-disable no-unused-vars */
import GameCard from "./common/game/card";
import Shuffle from "shuffle";
import { useState, useEffect } from "react";
import "../styles/poker.css";
import "../hooks/useAuth";
import { useAuth } from "../hooks/useAuth";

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
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);

  const {username} = useAuth();
  const players = [`${username}`, 'dealer'];

  useEffect(() => {
    const freshDeck = Shuffle.shuffle();
    setDeck(freshDeck);
  }, []);

  function startGame() {
    if (!deck) return;

    setPlayerCards(deck.draw(2));
    setStart(true);
    setPot(0);
    setBetAmount(0);
    setCurrentBet(0);
    setPlayerHasRaised(false);
  }

  function handleCheck() {
    if (players[currentPlayerIndex] !== username) return;
    nextTurn();
  }

  function handleBet() {
    if (players[currentPlayerIndex] !== username) return;
  
    if (betAmount > 0 && betAmount <= playerChips) {
      setPlayerChips(playerChips - betAmount);
      setPot(pot + betAmount);
      setCurrentBet(betAmount);
      setPlayerHasRaised(true);
      nextTurn();
    }
  }

  function handleCall() {
    if (players[currentPlayerIndex] !== username) return;
  
    setPlayerChips(playerChips - currentBet);
    setPot(pot + currentBet);
    nextTurn();
  }

  function handleRaise() {
    if (players[currentPlayerIndex] !== username) return;
  
    const raiseAmount = betAmount;
    if (raiseAmount <= currentBet || raiseAmount > playerChips) return; // Ensure valid raise
  
    setPlayerChips(playerChips - raiseAmount);
    setPot(pot + raiseAmount);
    setCurrentBet(raiseAmount);
    setPlayerHasRaised(true);
    nextTurn();
  }

  function handleFold() {
    if (players[currentPlayerIndex] !== username) return;
  
    setStart(false);
  }

  function nextTurn() {
    setCurrentPlayerIndex((prevIndex) => {
      const nextIndex = (prevIndex + 1) % players.length;
      if (players[nextIndex] === 'dealer') {
        setTimeout(() => {
          revealCommunityCard();
          setCurrentPlayerIndex(0); 
        }, 1000);
      }
      return nextIndex;
    });
  }
  

  function revealCommunityCard() {
    if (communityCards.length < 3) {
      setCommunityCards(deck.draw(3));
    } else if (communityCards.length === 3) {
      setCommunityCards([...communityCards, deck.draw(1)]);
    } else if (communityCards.length === 4) {
      setCommunityCards([...communityCards, deck.draw(1)]);
    } else {
      console.log("All community cards are revealed.");
    }
  }
  
  
  const isDealerTurn = players[currentPlayerIndex] !== username;
  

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
        <h3>Current Turn: {players[currentPlayerIndex]}</h3>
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

            <button onClick={handleCheck} disabled={isDealerTurn}>Check</button>
            <button onClick={handleBet} disabled={isDealerTurn}>Bet</button>
            <button onClick={handleCall} disabled={isDealerTurn || !playerHasRaised}>Call</button>
            <button onClick={handleRaise} disabled={isDealerTurn}>Raise</button>
            <button onClick={handleFold} disabled={isDealerTurn}>Fold</button>
          </div>
          <h3>{username} Chips: ${playerChips}</h3>
        </>
      )}
    </div>
  );
}
