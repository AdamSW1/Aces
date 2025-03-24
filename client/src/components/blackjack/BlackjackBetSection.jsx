import '../../styles/blackjack.css';

/**
 * The section which allows users to bet on Blackjack. 
 * @param {any} props containing all data passed to the component
 * @returns an input to set the bet for the user
 */
export default function BlackjackBetSection(props) {
  return (
    <div id="bet-section">
    <label htmlFor="bet-input" className="blackJackText"> Bet Amount: </label>
    <input
      type="number"
      value={props.bet}
      disabled={props.disabled}
      onChange={(e) => props.setBet(e.target.value)}
      className="option"
    ></input>
    <p id="blackjack-error"> {props.errorMessage} </p>
  </div>
  );
}
