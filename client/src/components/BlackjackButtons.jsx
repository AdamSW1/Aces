
// The section which allows users to bet on Blackjack (can be reused).
export default function BlackjackButtons(props) {
  return (
    <div id="blackjack-buttons">
    <button
      disabled={!props.isTurnOver}
      onClick={async () => props.startGame()}
    >
      Start Game
    </button>
    <button
      disabled={props.isTurnOver}
      onClick={() => props.playerHit()}
    >
      Hit
    </button>
    <button
      disabled={props.isTurnOver}
      onClick={() => props.setIsTurnOver(!props.isTurnOver)}
    >
      Stand
    </button>
    <button disabled={!props.canDoubleDown} onClick={() => props.doubleDown()}>
      Double Down
    </button>
  </div>
  );
}
