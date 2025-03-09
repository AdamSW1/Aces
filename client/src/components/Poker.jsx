import GameCard from "./common/game/card";
import Shuffle from "shuffle";
import { useState, useEffect } from "react";
import "../styles/poker.css";
import "../hooks/useAuth";
import { useAuth } from "../hooks/useAuth";
import evaluateHand from "./utils/poker_utils.mjs";
import {updateBalance} from "./utils/betting_utils.mjs";
import { useNavigate, useLocation } from "react-router-dom";
import { io } from 'socket.io-client';

export default function Poker() {
  const [deck, setDeck] = useState(null);
  const [communityCards, setCommunityCards] = useState([]);
  const [playerCards, setPlayerCards] = useState([]);
  const [pot, setPot] = useState(0);
  const [playerChips, setPlayerChips] = useState(0);
  const [betAmount, setBetAmount] = useState(0);
  const [start, setStart] = useState(false);
  const [currentBet, setCurrentBet] = useState(0);
  const [playerHasRaised, setPlayerHasRaised] = useState(false);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [text, setText] = useState("");
  const [hasPayed, setHasPayed] = useState(false);
  const [roundEnded, setRoundHasEnded] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const {username, email, balance, refreshSession, losses} = useAuth();
  const [players, setPlayers] = useState([]);
  const socket = io();
  const lobby = location.state.lobby;
  const SMALL_BLIND = 10;
  const BIG_BLIND = 20;
  const room = `Poker-${lobby}`;
  const roomInfo = room.split('-');
  const gameName = roomInfo[0];
  const lobbyNumber = roomInfo[1];

  useEffect(() => {
  
  
    let user = {
      'username': username,
      'hand': [],
      'chips': 1000,
      'hasPaid': false,
      'hasCalled': true,
      'balance': balance
    };
  
    socket.emit('joinPoker', room, gameName, lobbyNumber, user);
  
    socket.on('pokerOtherPlayers', (lobby) => {
      const players = lobby.players;
      setPlayers(players);
    });

    socket.on('updatePokerDeck', (cards) => {
      setCommunityCards(cards);
    });

    socket.on('playerPaidUpdate', (updatedPlayers) => {
      setPlayers(updatedPlayers);
    });

    socket.on('startPokerGame', async() => {
      try {
        const response = await fetch(`/api/getHand/${gameName}/${lobbyNumber}/${username}`);
        const data = await response.json();
        if (data.error) {
          console.error(data.error);
        } else {
          setPlayerCards(data.hand);
          setStart(true);
          setCurrentPlayerIndex(0);
        }
      } catch (error) {
        console.error("Error fetching hand:", error);
      }
    });
  
    const onUnload = () => {
      socket.emit('leaveRoom', room, gameName, lobbyNumber, user);
    };
  
    window.onbeforeunload = onUnload;
    return () => {
      onUnload();
    };
  
  }, []);  

  useEffect(() => {
    const freshDeck = Shuffle.shuffle();
    setDeck(freshDeck);
  }, [start]);

  async function handlePay() {
    if( balance < 1000) {
      setText("Not enought money to play");
      return;
    }
    try {
      await updateBalance(email, balance, losses, 1000, refreshSession);
      setHasPayed(true);
      setPlayerChips(1000);
      socket.emit('playerPaid', room, gameName, lobbyNumber, username);
    // eslint-disable-next-line no-unused-vars
    } catch (e) {
      setText("Payment failed");
    }
  }

  async function handleReward() {
    await updateBalance(email, balance, losses, playerChips * -1, refreshSession);
    navigate("/");
  }

  function startGame() {
    if (!deck) {
      setText("Deck is not ready");
      return;
    }
    const allPaid = players.every(player => player.hasPaid);
    if (!allPaid) {
      setText("All players must pay 1000 before starting");
      return;
    }
    socket.emit('startPokerGame', room, gameName, lobbyNumber);
    setStart(true);
    setPot(SMALL_BLIND + BIG_BLIND); 
    setPlayerChips((chips) => chips - SMALL_BLIND);
    setBetAmount(0);
    setCurrentBet(0);
    setPlayerHasRaised(false);
    setRoundHasEnded(false);
  }

  function handleCheck() {
    if (players[currentPlayerIndex] !== username) {
      return;
    };
    setText(`${username} checked`);
    nextTurn();
  }

  function handleCall() {
    if (players[currentPlayerIndex] !== username) {
      return;
    };
    setText(`${username} called`);
  
    setPlayerHasRaised(false);
    setPlayerChips(playerChips - currentBet);
    setPot(pot + currentBet);
    nextTurn();
  }

  function handleRaise() {
    const raiseAmount = betAmount;
    if (raiseAmount <= currentBet || raiseAmount > playerChips) {
      return;
    };
    setText(`${username} raised ${raiseAmount}`);
  
    setPlayerChips(playerChips - raiseAmount);
    setPot(pot + raiseAmount);
    setCurrentBet(raiseAmount);
    setPlayerHasRaised(true);
    nextTurn();
  }

  function handleFold() {
    if (players[currentPlayerIndex] !== username) {
      return;
    };
    setText(`${username} folded`);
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
      setPot(pot + BIG_BLIND * 2);
      setCurrentBet(BIG_BLIND * 2);
      setPlayerHasRaised(true);
      setText(`Dealer raised`);
    } else if (communityCards.length === 3) {
      setCommunityCards([...communityCards, deck.draw(1)]);
      setPot(pot + BIG_BLIND * 3);
      setCurrentBet(BIG_BLIND * 3);
      setPlayerHasRaised(true);
      setText(`Dealer raised`);
    } else if (communityCards.length === 4) {
      setCommunityCards([...communityCards, deck.draw(1)]);
      setText(`Dealer checked`);
    } else {
      const allHands = evaluateHand(playerCards, communityCards);
      setText(`Your best hand is: ${allHands}`);
      setPlayerChips(playerChips + pot);
      setStart(false);
      setRoundHasEnded(true);
    }
  }
  
  
  const isYourTurn = players.length > 0 && players[currentPlayerIndex]?.username === username;
  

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
        {/* <h3>Current Turn: {players[currentPlayerIndex].username}</h3> */}
        <h3>{text}</h3>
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
          <h3>{username} Chips: ${playerChips}</h3>
        </div>
      </div>

      {!hasPayed ? (
        <button className="poker-button" onClick={handlePay}>
          Pay $1000 to Play
        </button>
      ) : !start ? (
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
            {playerHasRaised ? (
              <button onClick={handleCall} disabled={!isYourTurn}>
                Call
              </button>
            ) : (
              <button onClick={handleCheck} disabled={!isYourTurn}>
                Check
              </button>
            )}
            <button onClick={handleRaise} disabled={!isYourTurn}>
              Raise
            </button>
            <button onClick={handleFold} disabled={!isYourTurn}>
              Fold
            </button>
          </div>
        </>
      )}
      {roundEnded && (
        <button className="poker-button" onClick={handleReward}>
          Cash out
        </button>
      )}
    </div>
  );
}
