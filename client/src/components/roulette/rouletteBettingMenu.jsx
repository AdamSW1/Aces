import { useState } from "react";
import { useTranslation } from 'react-i18next';

/**
 * Renders the betting menu for the roulette game.
 *
 * @param {Object} props - The component props
 * @param {number} props.winnings - The user's current winnings
 * @param {number} props.betAmount - The current bet amount
 * @param {Function} props.setBetAmount - Function to update the bet amount
 * @param {boolean} props.canSelect - Whether the user can place bets
 * @param {Function} props.readyToBet - Function triggered when the spin starts
 * @param {number} props.balance - The user's available balance
 * @returns {React.JSX.Element} The rendered betting menu
 */
function RouletteBettingMenu({
  winnings,
  betAmount,
  setBetAmount,
  canSelect,
  readyToBet,
  balance,
}) {
  const { t } = useTranslation();
  const [errorMessage, setErrorMessage] = useState("");

  /**
   * Handles setting bets and adjusting them
   * @param {Number} amount - The amount to add to the bet
   * @returns 
   */
  const handleBetClick = (amount) => {
    setErrorMessage("");
    if (canSelect) {
      // Check if clearing bet
      if (amount < 0) {
        setBetAmount(0);
        return;
      }

      // Check if new bet amount would exceed balance
      if (betAmount + amount > balance) {
        setErrorMessage(t("roulette.errorMessage"));
        return;
      }

      setBetAmount((prev) => prev + amount);
    }
  };

  return (
    <section id="money-menu-cont">
      {errorMessage && <div id="error-message">{errorMessage}</div>}
      <button onClick={() => handleBetClick(5)}>5$</button>
      <button onClick={() => handleBetClick(10)}>10$</button>
      <button onClick={() => handleBetClick(50)}>50$</button>
      <button onClick={() => handleBetClick(100)}>100$</button>
      <button onClick={() => handleBetClick(-betAmount)}>{t("roulette.clearBet")}</button>

      <div id="user-bet">{t("roulette.betAmount")}: {betAmount + "$"}</div>

      <p id="winnings-display">{t("roulette.winnings")}: {winnings + "$"}</p>
      <button id="start-spin-btn" onClick={readyToBet}>
        {t("roulette.startSpinButton")}
      </button>
    </section>
  );
}

export default RouletteBettingMenu;