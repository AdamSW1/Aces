import { useTranslation } from 'react-i18next';

export default function BlackjackBetSection(props) {
  const { t } = useTranslation();

  return (
    <div id="bet-section">
      <label htmlFor="bet-input" className="blackJackText">
        {t('blackjack.betAmount')}
      </label>
      <input
        type="number"
        value={props.bet}
        disabled={props.disabled}
        onChange={(e) => props.setBet(e.target.value)}
        className="option"
      />
      <p id="blackjack-error">{props.errorMessage}</p>
    </div>
  );
}