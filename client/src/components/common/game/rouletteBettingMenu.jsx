import { useEffect } from "react";

function RouletteBettingMenu({ winnings, betAmount, setBetAmount, canSelect }) {
  const handleBetClick = (amount) => {
    if (canSelect) {
      setBetAmount((prev) => prev + amount);
    }
  };

  useEffect(() => {
    console.log("Received winnings in RouletteMoneyMenu:", winnings);
  }, [winnings]);

  return (
    <section id="money-menu-cont">
      <button onClick={() => handleBetClick(5)}>5$</button>
      <button onClick={() => handleBetClick(10)}>10$</button>
      <button onClick={() => handleBetClick(50)}>50$</button>
      <button onClick={() => handleBetClick(100)}>100$</button>
      <button onClick={() => handleBetClick(-betAmount)}>clear</button>

      <div id="user-bet">Selected Bet: {betAmount + "$"}</div>

      <div
        id="winnings-display"
        style={{ marginTop: "10px", fontWeight: "bold" }}
      >
        Winnings: {winnings + "$"}
      </div>
    </section>
  );
}

export default RouletteBettingMenu;
