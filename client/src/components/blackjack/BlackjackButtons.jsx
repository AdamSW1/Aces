import { useTranslation } from 'react-i18next';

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