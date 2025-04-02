import { useTranslation } from 'react-i18next';
import '../../styles/blackjack.css';
import '../../styles/customBet.css';

/**
 * The section which allows users to bet on Blackjack. 
 * @param {any} props containing all data passed to the component
 * @returns an input to set the bet for the user
 */
export default function CustomBetSection(props) {
  const { t } = useTranslation();
  return (
    <div id="bet-section">
    <label htmlFor="bet-input" className="customBetText"> {t('blackjack.betAmount')} </label>
    <input
      type="number"
      value={props.bet}
      disabled={props.disabled}
      onChange={(e) => props.setBet(e.target.value)}
      className="option"
    ></input>
    <p id="customBetError"> {props.errorMessage} </p>
  </div>
  );
}