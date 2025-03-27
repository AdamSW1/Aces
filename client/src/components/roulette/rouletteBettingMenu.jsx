import { useState } from "react";
import { useTranslation } from 'react-i18next';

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