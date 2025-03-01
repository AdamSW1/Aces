import "../styles/main.css";
import "../styles/blackjack.css";
import Leaderboard from "./Leaderboard";
import { useState, useEffect } from "react";
import Shuffle from "shuffle";
import { determineWinner, hit, resetBoard } from "./utils/blackjack_utils.mjs";
import { placeBet } from "./utils/betting_utils.mjs";
import { useAuth } from "../hooks/useAuth";
import BlackjackCardSection from "./BlackjackCardSection";

export default function BlackjackPage() {
  const [deck, setDeck] = useState();
  const [dealerCards, setDealerCards] = useState([]);
  const [playerCards, setPlayerCards] = useState([]);
  // Going to move this into its own component eventually
  // eslint-disable-next-line no-unused-vars
  const [canDoubleDown, setCanDoubleDown] = useState(false);
  const [isTurnOver, setIsTurnOver] = useState(true);
  const [playerTotal, setPlayerTotal] = useState();
  const [dealerTotal, setDealerTotal] = useState();
  const [resultMessage, setResultMessage] = useState("Welcome to Blackjack!");
  const [bet, setBet] = useState(0);
  const { email, balance, losses, refreshSession } = useAuth() ?? {};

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

  // This useEffect's dependency array is a bit long, maybe refactor.
  // Runs the dealers turn when player's is over.
  useEffect(() => {
    if (isTurnOver && dealerTotal !== undefined) {
      if (dealerTotal < 17 && playerTotal <= 21) {
        hit(dealerCards, setDealerCards, deck, setDeck, setDealerTotal);
      } else {
        determineWinner(playerTotal, dealerTotal, setResultMessage);
      }
    }
  }, [isTurnOver, dealerTotal, dealerCards, deck, playerTotal]);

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
          ></BlackjackCardSection>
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
                setIsTurnOver(!isTurnOver);
                resetBoard(
                  setPlayerCards,
                  setDealerCards,
                  deck,
                  setDeck,
                  setPlayerTotal,
                  setDealerTotal
                );
                await placeBet(email, balance, losses, bet, refreshSession);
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
          <div id="bet-section">
              <label htmlFor="bet-input"> Bet Amount: </label>
              <input type="number" min={0} value={bet} onChange={(e) => setBet(e.target.value)}></input>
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
