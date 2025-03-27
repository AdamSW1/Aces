import GameCard from "../common/card";
import { useState, useEffect } from "react";
import BackButton from "../common/BackButton";
import "../../styles/poker.css";
import "../../hooks/useAuth";
import { useAuth } from "../../hooks/useAuth";
import { updateBalance } from "../utils/betting_utils.mjs";
import { useNavigate, useLocation } from "react-router-dom";
import { io } from 'socket.io-client';
import { updateLosses, updateWinning } from "../utils/update_utils.mjs";
import GameInfo from "../common/GameInfo";
import { useTranslation } from 'react-i18next';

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

  const { username, email, balance, refreshSession, losses } = useAuth();

  const location = useLocation();
  const navigate = useNavigate();
  const socket = io();
  const lobby = location.state.lobby;
  const room = `Poker-${lobby}`;
  const roomInfo = room.split('-');
  const gameName = roomInfo[0];
  const lobbyNumber = roomInfo[1];
  const { t } = useTranslation();

  useEffect(() => {
    let user = {
      username,
      hand: [],
      chips: 1000,
      hasPaid: false,
      hasCalled: true,
      balance,
      hasPlayed: false,
      hasFolded: false,
    };

    socket.emit("joinPoker", room, gameName, lobbyNumber, user);

    const eventHandlers = {
      pokerOtherPlayers: (lobby) => setPlayers(lobby.players),
      updatePokerDeck: setCommunityCards,
      playerPaidUpdate: setPlayers,
      startPokerGame: async () => {
        try {
          const [handRes, chipsRes] = await Promise.all([
            fetch(`/api/getHand/${gameName}/${lobbyNumber}/${username}`),
            fetch(`/api/getChips/${gameName}/${lobbyNumber}/${username}`),
          ]);
          const [data, chips] = await Promise.all([handRes.json(), chipsRes.json()]);
          if (!data.error && !chips.error) {
            setPlayerCards(data.hand);
            setPlayerChips(chips.chips);
            setStart(true);
            setPlayerHasCalled(true);
            setCurrentPlayerIndex(0);
            setBetAmount(0);
            setCurrentBet(0);
            setRoundHasEnded(false);
            setCommunityCards([]);
            setText("Game Started");
          }
        } catch (error) {
          console.error("Error fetching hand:", error);
        }
      },
      nextTurn: setCurrentPlayerIndex,
      newText: setText,
      potUpdate: setPot,
      betUpdate: setCurrentBet,
      endGame: (end) => {
        setStart(end);
        setRoundHasEnded(true);
      },
      chipsUpdate: async () => {
        try {
          const res = await fetch(`/api/getChips/${gameName}/${lobbyNumber}/${username}`);
          const chips = await res.json();
          if (!chips.error) setPlayerChips(chips.chips);
        } catch (error) {
          console.error("Error fetching chips:", error);
        }
      },
      hasCalled: async () => {
        try {
          const res = await fetch(`/api/getCalled/${gameName}/${lobbyNumber}/${username}`);
          const data = await res.json();
          if (!data.error) setPlayerHasCalled(data.hasCalled);
        } catch (error) {
          console.error("Error fetching call status:", error);
        }
      },
      playerFolded: async () => {
        try {
          const res = await fetch(`/api/getCalled/${gameName}/${lobbyNumber}/${username}`);
          const data = await res.json();
          if (!data.error) setFold(data.hasFolded);
        } catch (error) {
          console.error("Error fetching fold status:", error);
        }
      },
    };

    Object.entries(eventHandlers).forEach(([event, handler]) => socket.on(event, handler));

    const onUnload = () => {
      socket.emit("leaveRoom", room, gameName, lobbyNumber, user);
      Object.keys(eventHandlers).forEach((event) => socket.off(event));
    };

    window.addEventListener("beforeunload", onUnload);
    return () => {
      onUnload();
      window.removeEventListener("beforeunload", onUnload);
    };
  }, []);


  async function handlePay() {
    if (balance < 1000) {
      setText("Not enought money to play");
      return;
    }
    try {
      await updateBalance(email, balance, 1000, refreshSession);
      const newLoss = losses + 1000;
      await updateLosses(newLoss, email, refreshSession);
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
    await updateBalance(email, balance, playerChips * -1, refreshSession);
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
    if (raiseAmount <= currentBet) {
      setText("You have to bet more than the current bet.");
      return;
    };
    if (raiseAmount > playerChips) {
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

  const pokerRules = (
    <div>
      <strong>Objective:</strong> The goal of poker is to win chips by having the best hand or by making other players fold.
      <br /><br />
      <strong>Hand Rankings (Highest to Lowest):</strong>
      <ul>
        <li><strong>Royal Flush:</strong> A, K, Q, J, 10 of the same suit.</li>
        <li><strong>Straight Flush:</strong> Five consecutive cards of the same suit.</li>
        <li><strong>Four of a Kind:</strong> Four cards of the same rank.</li>
        <li><strong>Full House:</strong> Three of a kind + a pair.</li>
        <li><strong>Flush:</strong> Five cards of the same suit (not in order).</li>
        <li><strong>Straight:</strong> Five consecutive cards (any suits).</li>
        <li><strong>Three of a Kind:</strong> Three cards of the same rank.</li>
        <li><strong>Two Pair:</strong> Two different pairs.</li>
        <li><strong>One Pair:</strong> Two cards of the same rank.</li>
        <li><strong>High Card:</strong> The highest card in hand if no other combinations.</li>
      </ul>
      <br />
      <strong>Basic Rules:</strong>
      <ul>
        <li>Each player is dealt a hand of cards.</li>
        <li>Players take turns betting, calling, raising, or folding.</li>
        <li>The best five-card hand at showdown wins the pot.</li>
        <li>If all but one player folds, the remaining player wins the pot.</li>
      </ul>
    </div>
  );

    return (
    <div className="poker">
      <aside className="poker-side">
        <BackButton route="/" />
        <GameInfo rules={pokerRules} />
      </aside>

      <div className="poker-table">
        <h2>{t('poker.pot', { pot })}</h2>
        <div className="hands">
          <div className="community-cards">
            <h2>{t('poker.communityCards')}</h2>
            <div>
              {communityCards.map((card) => (
                <GameCard
                  text={`${card.description}${card.suit}`}
                  key={`${card.description}-${card.suit}`}
                />
              ))}
            </div>
          </div>
          <h3 className="pokerHeader">{t('poker.currentTurn', { player: players[currentPlayerIndex]?.username })}</h3>
          <h3 className="pokerHeader">{text}</h3>
          <div className="player-hand">
            <h2>{t('poker.yourHand')}</h2>
            <div className="player-cards">
              {playerCards.map((card) => (
                <GameCard
                  text={`${card.description}${card.suit}`}
                  key={`${card.description}-${card.suit}`}
                />
              ))}
            </div>
            <h3 className="pokerHeader">{t('poker.chips', { player: username, chips: playerChips })}</h3>
          </div>
        </div>

        {!hasPayed ? (
          <button className="poker-button" onClick={handlePay}>
            {t('poker.payToPlay')}
          </button>
        ) : !start ? (
          <button className="poker-button" onClick={startGame}>
            {t('poker.startGame')}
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
                  {t('poker.call')}
                </button>
              ) : (
                <button onClick={handleCheck} disabled={!isYourTurn || fold}>
                  {t('poker.check')}
                </button>
              )}
              <button onClick={handleRaise} disabled={!isYourTurn || fold}>
                {t('poker.raise')}
              </button>
              <button onClick={handleFold} disabled={!isYourTurn || fold}>
                {t('poker.fold')}
              </button>
            </div>
          </>
        )}
        {roundEnded && (
          <button className="poker-button" onClick={handleReward}>
            {t('poker.cashOut')}
          </button>
        )}
      </div>
    </div>
  );
}

