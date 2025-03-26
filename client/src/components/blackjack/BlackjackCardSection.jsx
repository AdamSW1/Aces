import { useTranslation } from 'react-i18next';
import GameCard from "../common/card";

/**
 * Shows player/dealer cards.
 * @param {any} props containing all data passed to the component
 * @returns a section for cards with each card mapped to a GameCard and the total score.
 */
export default function BlackjackCardSection(props) {
  const { t } = useTranslation();

  return (
    <>
      <h2 className="blackJackText">{t('blackjack.cardsTitle', { name: props.playerName })}</h2>
      <div className="cards-section">
        {props.cards.map((card, index) => (
          <GameCard
            text={`${card.description}${card.suit}`}
            key={card.description + "-" + card.suit}
            visible={index !== 0 || props.isTurnOver || !props.isDealer}
          />
        ))}
      </div>
      <p
        className="score blackJackText"
        style={{
          visibility: props.isTurnOver || !props.isDealer ? "visible" : "hidden",
        }}
      >
        {t('blackjack.total', { name: props.playerName, total: props.total })}
      </p>
    </>
  );
}