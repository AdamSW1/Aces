import "../styles/main.css";
import "../styles/blackjack.css";
import Leaderboard from "./Leaderboard";
import {useLocation} from 'react-router-dom';
import { useState, useEffect, useCallback } from "react";
import Shuffle from "shuffle";
import { determineWinner, hit, resetBoard } from "./utils/blackjack_utils.mjs";
import { updateBalance } from "./utils/betting_utils.mjs";
import { useAuth } from "../hooks/useAuth";
import BlackjackCardSection from "./BlackjackCardSection";
import BlackjackBetSection from "./BlackjackBetSection";
import Chat from './Chat';


export default function BlackjackPage() {
  const [deck, setDeck] = useState();
  const [dealerCards, setDealerCards] = useState([]);
  const [playerCards, setPlayerCards] = useState([]);
  const [canDoubleDown, setCanDoubleDown] = useState(false);
  const [isTurnOver, setIsTurnOver] = useState(true);
  const [playerTotal, setPlayerTotal] = useState();
  const [dealerTotal, setDealerTotal] = useState();
  const [resultMessage, setResultMessage] = useState("Welcome to Blackjack!");
  const [bet, setBet] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  const [isPaidOut, setIsPaidOut] = useState(false);
  const { email, balance, losses, refreshSession, username } = useAuth() ?? {};

  // Checks if the bet is allowed or not. Returns true or false if valid.
  // Move into utils maybe
  const validateBet = async (bet) => {
    if (bet <= 0) {
      setErrorMessage("Please enter a bet greater than 0");
      return false;
    }

    try {
      await updateBalance(email, balance, losses, bet, refreshSession);
      return true;
    } catch (e) {
      setErrorMessage(e.message);
      return false;
    }
  };

  // Payout winning bets. If the player loses or has already been paid out, returns right away.
  const payout = useCallback(
    async (multiplier) => {
      if (multiplier <= 0 || isPaidOut) {
        return;
      }

      const payoutAmount = bet * multiplier * -1;

      try {
        await updateBalance(email, balance, losses, payoutAmount, refreshSession);
      } catch (e) {
        setErrorMessage(e.message);
      }
    },
    [balance, bet, email, isPaidOut, losses, refreshSession]
  );

  const location = useLocation();
  const lobby = location.state.lobby;

  // Initializes the deck
  useEffect(() => {
    const newDeck = Shuffle.shuffle();
    setDeck(newDeck);
  }, []);

  // Checks player total and ends turn when 21 or higher.
  useEffect(() => {
    if (playerTotal >= 21) {
      setIsTurnOver(true);
    }
  }, [playerTotal]);

  // Sets if the user can double down.
  useEffect(() => {
    if (balance >= bet && !isTurnOver){
      setCanDoubleDown(true);
    } else {
      setCanDoubleDown(false);
    }
  }, [balance, bet, isTurnOver]);
 
  // This useEffect's dependency array is a bit long, maybe refactor.
  // Runs the dealers turn when player's is over.
  useEffect(() => {
    if (isTurnOver && dealerTotal !== undefined) {
      if (dealerTotal < 17 && playerTotal <= 21) {
        hit(dealerCards, setDealerCards, deck, setDeck, setDealerTotal);
      } else {
        const payoutMultiplier = determineWinner(
          playerTotal,
          dealerTotal,
          setResultMessage
        );
        // If the player won, pays out once.
        if (payoutMultiplier) {
          payout(payoutMultiplier);
          setIsPaidOut(true);
        }
      }
    }
  }, [isTurnOver, dealerTotal, dealerCards, deck, playerTotal, payout]);

  return (
    <main>
      <h1> Blackjack </h1>
      <div id="main-flex">
        <section id="blackjack-section">
          <p
            id="result"
            style={{ visibility: isTurnOver ? "visible" : "hidden" }}
          >
            {resultMessage}
          </p>
          <BlackjackCardSection
            cards={dealerCards}
            isTurnOver={isTurnOver}
            isDealer={true}
            total={dealerTotal}
            playerName="Dealer"
          />

          <BlackjackCardSection
            cards={playerCards}
            isTurnOver={isTurnOver}
            isDealer={false}
            total={playerTotal}
            playerName="Player"
          ></BlackjackCardSection>
          
          <div id="blackjack-buttons">
            <button
              disabled={!isTurnOver}
              onClick={async () => {
                const isValid = await validateBet(bet);
                if (isValid) {
                  setIsTurnOver(!isTurnOver);
                  setIsPaidOut(false);
                  resetBoard(
                    setPlayerCards,
                    setDealerCards,
                    deck,
                    setDeck,
                    setPlayerTotal,
                    setDealerTotal
                  );
                }
              }}
            >
              Start Game
            </button>
            <button
              disabled={isTurnOver}
              onClick={() =>
                hit(
                  playerCards,
                  setPlayerCards,
                  deck,
                  setDeck,
                  setPlayerTotal,
                  setDealerTotal
                )
              }
            >
              Hit
            </button>
            <button
              disabled={isTurnOver}
              onClick={() => setIsTurnOver(!isTurnOver)}
            >
              Stand
            </button>
            <button disabled={!canDoubleDown}> Double Down </button>
          </div>
          <BlackjackBetSection 
            bet={bet}
            setBet={setBet}
            errorMessage={errorMessage}
          />
          
        </section>
        <section id="blackjack-leaderboard-and-chat">
          <Leaderboard></Leaderboard>
          <section id="chat-section">
            <div id="chat">
              <Chat lobbyName={`Blackjack-${lobby}`} user={username} />
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}
