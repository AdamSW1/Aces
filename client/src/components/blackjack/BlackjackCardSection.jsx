import GameCard from "../common/card";

/**
 * Shows player/dealer cards.
 * @param {any} props containing all data passed to the component
 * @returns a section for cards with each card mapped to a GameCard and the total score.
*/
export default function BlackjackCardSection(props) {
  return (
    <>
      <h2 className="blackJackText"> {props.playerName} Cards </h2>
      <div className="cards-section">
        {props.cards.map((card, index) => {
          return (
            <GameCard
              text={`${card.description}${card.suit}`}
              key={card.description + "-" + card.suit}
              visible={index != 0 || props.isTurnOver || !props.isDealer}
            ></GameCard>
          );
        })}
      </div>
      <p
        className={`score blackJackText`} 
        style={{
          visibility:
            props.isTurnOver || !props.isDealer ? "visible" : "hidden",
        }}
      >
        {props.playerName} Total: {props.total}
      </p>
    </>
  );
}
