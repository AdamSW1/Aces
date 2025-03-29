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

/**
 * Poker game component 
 * @component
 * @returns {React.JSX.Element} - The rendered Poker component
 */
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
      /**
       * Handles setting the players state
       * @param {Object} lobby - Lobby object with all the players
       */
      pokerOtherPlayers: (lobby) => setPlayers(lobby.players),
      updatePokerDeck: setCommunityCards,
      playerPaidUpdate: setPlayers,
      /**
       * @async
       * Fetches the hand and chips of each user and sets the state
       * Sets all the values needed to start a poker game into their respective state
       */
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

      /**
       * Makes the game end
       * @param {Boolean} end - Should be equal to false 
       */
      endGame: (end) => {
        setStart(end);
        setRoundHasEnded(true);
      },

      /**
       * Fetches the updated chips of the user and sets it to the state
       */
      chipsUpdate: async () => {
        try {
          const res = await fetch(`/api/getChips/${gameName}/${lobbyNumber}/${username}`);
          const chips = await res.json();
          if (!chips.error) setPlayerChips(chips.chips);
        } catch (error) {
          console.error("Error fetching chips:", error);
        }
      },

      /**
       * Checks if the user has called and then sets it to the state
       */
      hasCalled: async () => {
        try {
          const res = await fetch(`/api/getCalled/${gameName}/${lobbyNumber}/${username}`);
          const data = await res.json();
          if (!data.error) setPlayerHasCalled(data.hasCalled);
        } catch (error) {
          console.error("Error fetching call status:", error);
        }
      },

      /**
       * Checks if the user folded and sets the state
       */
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

    /**
     * Removes all the socket events from the sockets
     */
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


  /**
   * Handles paying the initial cost to play poker
   * Also sets all related states
   * Emits a socket to say that this specific user has payed
   */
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

  /**
   * Gives the user the chips he won when he cashes out
   */
  async function handleReward() {
    await updateWinning(playerChips, username, 'Poker', refreshSession);
    await updateBalance(email, balance, playerChips * -1, refreshSession);
    navigate("/");
  }

  /**
   * Function that starts the game
   * Emits the start game event
   */
  function startGame() {
    const allPaid = players.every(player => player.hasPaid);
    if (!allPaid) {
      setText("All players must pay 1000 before starting");
      return;
    }
    socket.emit('startPokerGame', room, gameName, lobbyNumber);
  }

  /**
   * Handles the checking logic (just goes to the next turn)
   */
  function handleCheck() {
    if (!isYourTurn) {
      return;
    }
    nextTurn(`${username} checked`);
  }

  /**
   * Emits an event to say that the specific user has checked 
   */
  function handleCall() {
    if (!isYourTurn) {
      return;
    }
    socket.emit('pokerCall', room, lobbyNumber, username, currentBet);
    nextTurn(`${username} called`);
  }

  /**
   * Handles the raise logic of the specific user
   * Emits an event to increase the pot amount
   */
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

  /**
   * Handles the fold logic
   * Emits an event to say that this specific user has folded
   */
  function handleFold() {
    if (!isYourTurn) {
      return;
    }
    socket.emit('pokerFold', room, lobbyNumber, username);
    nextTurn(`${username} folded`);
  }

  /**
   * Emits an event that displays what each player does
   * This event also handles the core logic of Poker
   * For example if its round 2: 3 cards will show on all screens
   * @param {String} text - Text to show on all player screens
   */
  function nextTurn(text) {
    socket.emit('pokerNextTurn', room, lobbyNumber, currentPlayerIndex, text);
  }

  const isYourTurn = players.length > 0 && players[currentPlayerIndex]?.username === username;

  const pokerRules = (
    <div>
    <strong>{t('poker.objective')}</strong>
    <br /><br />
    <strong>{t('poker.handRankings')}</strong>
    <ul>
      <li><strong>{t('poker.royalFlush')}</strong></li>
      <li><strong>{t('poker.straightFlush')}</strong></li>
      <li><strong>{t('poker.fourOfAKind')}</strong></li>
      <li><strong>{t('poker.fullHouse')}</strong></li>
      <li><strong>{t('poker.flush')}</strong></li>
      <li><strong>{t('poker.straight')}</strong></li>
      <li><strong>{t('poker.threeOfAKind')}</strong></li>
      <li><strong>{t('poker.twoPair')}</strong></li>
      <li><strong>{t('poker.onePair')}</strong></li>
      <li><strong>{t('poker.highCard')}</strong></li>
    </ul>
    <br />
    <strong>{t('poker.basicRules')}</strong>
    <ul>
      <li>{t('poker.rule1')}</li>
      <li>{t('poker.rule2')}</li>
      <li>{t('poker.rule3')}</li>
      <li>{t('poker.rule4')}</li>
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
            {t('poker.payButton')}
          </button>
        ) : !start ? (
          <button className="poker-button" onClick={startGame}>
            {t('poker.startButton')}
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

