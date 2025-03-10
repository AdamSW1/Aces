import GameCard from "./common/game/card";
import { useState, useEffect } from "react";
import "../styles/poker.css";
import "../hooks/useAuth";
import { useAuth } from "../hooks/useAuth";
import {updateBalance} from "./utils/betting_utils.mjs";
import { useNavigate, useLocation } from "react-router-dom";
import { io } from 'socket.io-client';
import { updateLosses, updateWinning } from "./utils/update_utils.mjs";

export default function Poker() {
  const [communityCards, setCommunityCards] = useState([]);
  const [playerCards, setPlayerCards] = useState([]);
  const [pot, setPot] = useState(0);
  const [playerChips, setPlayerChips] = useState(0);
  const [betAmount, setBetAmount] = useState(0);
  const [start, setStart] = useState(false);
  const [currentBet, setCurrentBet] = useState(0);
  const [playerHasCalled, setPlayerHasCalled] = useState(false);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [text, setText] = useState("");
  const [hasPayed, setHasPayed] = useState(false);
  const [roundEnded, setRoundHasEnded] = useState(false);
  const [fold, setFold] = useState(false);
  const [players, setPlayers] = useState([]);
  
  const {username, email, balance, refreshSession, losses} = useAuth();
  
  const location = useLocation();
  const navigate = useNavigate();
  const socket = io();
  const lobby = location.state.lobby;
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
      'balance': balance,
      'hasPlayed': false,
      'hasFolded': false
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
        const response2 = await fetch(`/api/getChips/${gameName}/${lobbyNumber}/${username}`);
        const data = await response.json();
        const chips = await response2.json();
        if (data.error) {
          console.error(data.error);
        } else {
          setPlayerCards(data.hand);
          setPlayerChips(chips.chips);
          setStart(true);
          setPlayerHasCalled(true);
          setCurrentPlayerIndex(0);
          setBetAmount(0);
          setCurrentBet(0);
          setRoundHasEnded(false);
          setCommunityCards([]);
          setText('Game Started');
        }
      } catch (error) {
        console.error("Error fetching hand:", error);
      }
    });

    socket.on('nextTurn', (index) => {
      setCurrentPlayerIndex(index);
    });

    socket.on('newText', (text) => {
      setText(text);
    });

    socket.on('potUpdate', (pot) => {
      setPot(pot);
    });

    socket.on('betUpdate', (bet) => {
      setCurrentBet(bet);
    });

    socket.on('endGame', (end) => {
      setStart(end);
      setRoundHasEnded(true);
    });

    socket.on('chipsUpdate', async() => {
      try {
        const response = await fetch(`/api/getChips/${gameName}/${lobbyNumber}/${username}`);
        const chips = await response.json();
        if (chips.error) {
          console.error(chips.error);
        } else {
          setPlayerChips(chips.chips);
        }
      } catch (error) {
        console.error("Error fetching hand:", error);
      }
    });

    socket.on('hasCalled', async() => {
      try {
        const response = await fetch(`/api/getCalled/${gameName}/${lobbyNumber}/${username}`);
        const data = await response.json();
        if (data.error) {
          console.error(data.error);
        } else {
          setPlayerHasCalled(data.hasCalled);
        }
      } catch (error) {
        console.error("Error fetching hand:", error);
      }
    });

    socket.on('playerFolded', async() => {
      try {
        const response = await fetch(`/api/getCalled/${gameName}/${lobbyNumber}/${username}`);
        const data = await response.json();
        if (data.error) {
          console.error(data.error);
        } else {
          setFold(data.hasFolded);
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

  async function handlePay() {
    if( balance < 1000) {
      setText("Not enought money to play");
      return;
    }
    try {
      await updateBalance(email, balance, losses, 1000, refreshSession);
      const newLoss = losses - 1000;
      await updateLosses(newLoss, username, refreshSession);
      setHasPayed(true);
      setPlayerChips(1000);
      socket.emit('playerPaid', room, gameName, lobbyNumber, username);
    // eslint-disable-next-line no-unused-vars
    } catch (e) {
      setText("Payment failed");
    }
  }

  async function handleReward() {
    await updateWinning(playerChips, username, 'Poker', refreshSession);
    await updateBalance(email, balance, losses, playerChips * -1, refreshSession);
    navigate("/");
  }

  function startGame() {
    const allPaid = players.every(player => player.hasPaid);
    if (!allPaid) {
      setText("All players must pay 1000 before starting");
      return;
    }
    socket.emit('startPokerGame', room, gameName, lobbyNumber);
  }

  function handleCheck() {
    if (!isYourTurn) {
      return;
    }
    nextTurn(`${username} checked`);
  }

  function handleCall() {
    if (!isYourTurn) {
      return;
    }
    socket.emit('pokerCall', room, lobbyNumber, username, currentBet);
    nextTurn(`${username} called`);
  }

  function handleRaise() {
    if (!isYourTurn) {
      return;
    }
    const raiseAmount = betAmount;
    if (raiseAmount <= currentBet ) {
      setText("You have to bet more than the current bet.");
      return;
    };
    if(raiseAmount > playerChips) {
      setText("You dont have enough chips to bet this amount.");
      return;
    }

    socket.emit('pokerRaise', room, lobbyNumber, username, raiseAmount);
    nextTurn(`${username} raised ${raiseAmount}`);
  }

  function handleFold() {
    if (!isYourTurn) {
      return;
    }
    socket.emit('pokerFold', room, lobbyNumber, username);
    nextTurn(`${username} folded`);
  }

  function nextTurn(text) {
    socket.emit('pokerNextTurn', room, lobbyNumber, currentPlayerIndex, text);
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
        <h3>Current Turn: {players.length > 0 && players[currentPlayerIndex].username}</h3>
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
            {!playerHasCalled ? (
              <button onClick={handleCall} disabled={!isYourTurn || fold}>
                Call
              </button>
            ) : (
              <button onClick={handleCheck} disabled={!isYourTurn || fold}>
                Check
              </button>
            )}
            <button onClick={handleRaise} disabled={!isYourTurn || fold}>
              Raise
            </button>
            <button onClick={handleFold} disabled={!isYourTurn || fold}>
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
