
// The section which allows users to bet on Blackjack (can be reused).
export default function BlackjackBetSection(props) {
  return (
    <div id="bet-section">
    <label htmlFor="bet-input"> Bet Amount: </label>
    <input
      type="number"
      value={props.bet}
      disabled={props.disabled}
      onChange={(e) => props.setBet(e.target.value)}
    ></input>
    <p id="blackjack-error"> {props.errorMessage} </p>
  </div>
  );
}
