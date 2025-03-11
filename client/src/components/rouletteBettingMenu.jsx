function RouletteBettingMenu({ winnings, betAmount, setBetAmount, canSelect, readyToBet,  }) {
  const handleBetClick = (amount) => {
    if (canSelect) {
      setBetAmount((prev) => prev + amount);
    }
  };

  return (
    <section id="money-menu-cont">
      <button onClick={() => handleBetClick(5)}>5$</button>
      <button onClick={() => handleBetClick(10)}>10$</button>
      <button onClick={() => handleBetClick(50)}>50$</button>
      <button onClick={() => handleBetClick(100)}>100$</button>
      <button onClick={() => handleBetClick(-betAmount)}>clear</button>

      <div id="user-bet">Selected Bet: {betAmount + "$"}</div>

      <p id="winnings-display">Winnings: {winnings + "$"}</p>
      <button id="start-spin-btn" onClick={readyToBet}>Start Spin</button>
    </section>
  );
}

export default RouletteBettingMenu;
