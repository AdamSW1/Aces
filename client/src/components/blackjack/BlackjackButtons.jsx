/**
 * Provides buttons for all possible moves in Blackjack. 
 * @param {any} props containing all data passed to the component
 * @returns buttons to start game, double down, stand, hit.
*/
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
