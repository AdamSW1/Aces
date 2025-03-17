import { useState } from "react";

function RouletteBettingMenu({
  winnings,
  betAmount,
  setBetAmount,
  canSelect,
  readyToBet,
  balance,
}) {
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
        setErrorMessage("Bet amount exceeds balance");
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
      <button onClick={() => handleBetClick(-betAmount)}>clear</button>

      <div id="user-bet">Selected Bet: {betAmount + "$"}</div>

      <p id="winnings-display">Winnings: {winnings + "$"}</p>
      <button id="start-spin-btn" onClick={readyToBet}>
        Start Spin
      </button>
    </section>
  );
}

export default RouletteBettingMenu;
