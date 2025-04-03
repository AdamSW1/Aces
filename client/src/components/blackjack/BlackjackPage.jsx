import "../../styles/main.css";
import "../../styles/blackjack.css";
import Leaderboard from "../Leaderboard";
import { useLocation } from "react-router-dom";
import BackButton from "../common/BackButton";
import { useState, useEffect, useCallback } from "react";
import Shuffle from "shuffle";
import { determineWinner, hit, resetBoard } from "../utils/blackjack_utils.mjs";
import { updateBalance } from "../utils/betting_utils.mjs";
import { useAuth } from "../../hooks/useAuth";
import BlackjackCardSection from "./BlackjackCardSection";
import CustomBetSection from "../common/CustomBet";
import Chat from "../chat/Chat";
import BlackjackButtons from "./BlackjackButtons";
import { updateLosses, updateWinning } from "../utils/update_utils.mjs";
import { useTranslation } from "react-i18next";
import GameInfo from "../common/GameInfo";
/**
 * Holds all the components necessary to play Blackjack. Includign the logic.
 * @param {any} props containing all data passed to the component
 * @returns the entire blackjack page react code
 */
export default function BlackjackPage() {
  const [deck, setDeck] = useState(Shuffle.shuffle());
  const [dealerCards, setDealerCards] = useState([]);
  const [playerCards, setPlayerCards] = useState([]);
  const [isTurnOver, setIsTurnOver] = useState(true);
  const [isGameOver, setIsGameOver] = useState(false);
  const [playerTotal, setPlayerTotal] = useState();
  const [dealerTotal, setDealerTotal] = useState();
  const { t } = useTranslation();

  const [resultMessage, setResultMessage] = useState(t("blackjack.welcome"));  const [bet, setBet] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  const [isPaidOut, setIsPaidOut] = useState(false);
  const location = useLocation();
  const lobby = location.state.lobby;
  const { email, balance, losses, refreshSession, username } = useAuth() ?? {};

  /**
   * This dependency array is a bit long, but around half is from useAuth and never changes 
   * (refreshSession, email, username are included for lint rule). 
   * Needed because payout happens automatically when game ends.
   * 
   * Payout winning bets. If the player loses updates losess. If already paid out does nothing.
   * @param {number} multiplier - A multipler how much the user has won (compared to original bet)
   */
  const payout = useCallback(
    async (multiplier) => {
      if (!multiplier && !isPaidOut) {
        const newLoss = losses + parseInt(bet);
        await updateLosses(newLoss, email, refreshSession);
      }

      if (multiplier > 0 && !isPaidOut) {
        const payoutAmount = bet * multiplier;
        const winnings = payoutAmount - bet;
        try {
          await updateWinning(winnings, username, "Blackjack", refreshSession);
          await updateBalance(
            email,
            balance,
            payoutAmount * -1,
            refreshSession
          );
        } catch (e) {
          setErrorMessage(e.message);
        }
      }
    },
    [balance, bet, email, isPaidOut, losses, refreshSession, username]
  );

  /**
   * Resets the board, deals cards to player/dealer, resets all states.
   */
  async function startGame() {
    if (bet <= 0) {
      setErrorMessage("Please enter a bet greater than 0");
    } else {
      try {
        await updateBalance(email, balance, bet, refreshSession);
        setIsTurnOver(!isTurnOver);
        setIsGameOver(false);
        setIsPaidOut(false);
        resetBoard(
          setPlayerCards,
          setDealerCards,
          deck,
          setDeck,
          setPlayerTotal,
          setDealerTotal
        );
        // If no error triggered reset the message
        setErrorMessage("");
      } catch (e) {
        setErrorMessage(e.message);
      }
    }
  }

  /**
   * Draws a card for the player and updates the deck/hand/total.
   */
  function playerHit() {
    hit(playerCards, setPlayerCards, deck, setDeck, setPlayerTotal);
  }

  /**
   * Doubles the players bet, draws 1 card, and then stands.
   */
  async function doubleDown() {
    await updateBalance(email, balance, bet, refreshSession);
    const newBet = bet * 2;
    setBet(newBet);
    playerHit();
    setIsTurnOver(true);
  }

  // Checks player total and ends turn when 21 or higher.
  useEffect(() => {
    if (playerTotal >= 21) {
      setIsTurnOver(true);
    }
  }, [playerTotal]);

  // Runs the dealers turn when player's is over. If the dealer can't hit, the game is over.
  useEffect(() => {
    if (isTurnOver && dealerTotal !== undefined) {
      if (dealerTotal < 17 && playerTotal <= 21) {
        hit(dealerCards, setDealerCards, deck, setDeck, setDealerTotal);
      } else {
        setIsGameOver(true);
      }
    }
  }, [isTurnOver, playerTotal, dealerTotal, dealerCards, deck]);

  // Pays out as soon as the game is over.
  useEffect(() => {
    if (isGameOver) {
      const payoutMultiplier = determineWinner(
        playerTotal,
        dealerTotal,
        setResultMessage,
        t
      );

      payout(payoutMultiplier);
      setIsPaidOut(true);
    }
  }, [dealerTotal, isGameOver, payout, playerTotal, t]);

  const blackjackRules = (
    <div>
      <strong>{t('blackjack.rules.objective')}</strong>
      <br /><br />
      <strong>{t('blackjack.rules.cardValues')}</strong>
      <ul>
        <li>{t('blackjack.rules.ace')}</li>
        <li>{t('blackjack.rules.faceCards')}</li>
        <li>{t('blackjack.rules.numberCards')}</li>
      </ul>
      <br />
      <strong>{t('blackjack.rules.basicRules')}</strong>
      <ul>
        <li>{t('blackjack.rules.rule1')}</li>
        <li>{t('blackjack.rules.rule2')}</li>
        <li>{t('blackjack.rules.rule3')}</li>
        <li>{t('blackjack.rules.rule4')}</li>
        <li>{t('blackjack.rules.rule5')}</li>
      </ul>
      <br />
      {t('blackjack.rules.payouts')}
    </div>
  );
  
  return (
    <main id="blackjack-main">
      <div id="blackjack-extra-buttons">
        <BackButton route="/" />
        <GameInfo rules={blackjackRules} />
      </div>
      <div id="blackjack-flex">
        <section id="blackjack-section">
          <p
            id="blackjack-result"
            className="blackJackText"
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

          <BlackjackButtons
            startGame={startGame}
            playerHit={playerHit}
            isTurnOver={isTurnOver}
            setIsTurnOver={setIsTurnOver}
            canDoubleDown={
              balance >= bet && !isTurnOver && playerCards.length === 2
            }
            doubleDown={doubleDown}
          />

          <CustomBetSection
            id="blackjack-bet-section"
            bet={bet}
            setBet={setBet}
            disabled={!isTurnOver}
            errorMessage={errorMessage}
          />
        </section>
        <section id="blackjack-leaderboard-and-chat">
          <div id="leaderboard">
            <h2> Leaderboard </h2>
            <Leaderboard
              secondColumn="Money Won"
              gameName="Blackjack"
            ></Leaderboard>
          </div>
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
