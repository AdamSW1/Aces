import { useTranslation } from 'react-i18next';

/**
 * A React component that renders the buttons for the Blackjack game
 * 
 * @param {Object} props - The props passed to the component
 * @param {boolean} props.isTurnOver - Whether the current player's turn is over
 * @param {Function} props.startGame - Function to start the Blackjack game
 * @param {Function} props.playerHit - Function for the player to hit
 * @param {Function} props.setIsTurnOver - Function to set the player's turn over state
 * @param {boolean} props.canDoubleDown - Whether the player can double down
 * @param {Function} props.doubleDown - Function to double down the bet
 * @returns {React.JSX.Element} The rendered Blackjack game buttons
 */
export default function BlackjackButtons(props) {
  const { t } = useTranslation();

  return (
    <div id="blackjack-buttons">
      <button disabled={!props.isTurnOver} onClick={async () => props.startGame()}>
        {t('blackjack.startGame')}
      </button>
      <button disabled={props.isTurnOver} onClick={() => props.playerHit()}>
        {t('blackjack.hit')}
      </button>
      <button disabled={props.isTurnOver} onClick={() => props.setIsTurnOver(!props.isTurnOver)}>
        {t('blackjack.stand')}
      </button>
      <button disabled={!props.canDoubleDown} onClick={() => props.doubleDown()}>
        {t('blackjack.doubleDown')}
      </button>
    </div>
  );
}