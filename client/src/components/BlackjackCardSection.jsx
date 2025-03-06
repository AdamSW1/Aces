import GameCard from "./common/game/card";

// The section which displays a player/dealers cards and total.
export default function BlackjackCardSection(props) {
  return (
    <>
      <h2> {props.playerName} Cards </h2>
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
        className="score"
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
