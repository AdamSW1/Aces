import { draggable } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import { useEffect, useRef, useState } from "react";
import "../../styles/card.css";

export default function GameCard({ location, text, rank, suit, visible = true, isDraggable = true }) {
  const ref = useRef(null);
  // eslint-disable-next-line no-unused-vars
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const el = ref.current;
    //This card is not visible it is NOT draggable.
    if (!isDraggable || (!visible && location !== "stockReserves")) {
      return;
    }

    // Function to check if this card has any cards below it in the tableau
    const checkForChildCards = () => {
      // Only relevant for tableau cards
      if (!location.startsWith('tableau-')) {
        return false;
      }

      // Get all cards in this tableau
      const tableauCards = Array.from(document.querySelectorAll(`#${location} .gameCard`));
      if (!tableauCards.length) return false;

      // Find position of current card
      const currentIndex = tableauCards.findIndex(card => card === el);
      if (currentIndex === -1) return false;

      // If it's not the last card, it has children
      return currentIndex < tableauCards.length - 1;
    };

    // makes the card draggable
    return draggable({
      element: el,
      getInitialData: () => ({ 
        location, 
        text, 
        rank, 
        suit, 
        visible,
        hasChildCards: checkForChildCards()
      }),
      onDragStart: () => setDragging(true),
      onDrop: () => setDragging(false),
    });
  }, [text, location, visible, rank, suit, isDraggable]);

  // Choose to display the card or its back
  const cardImage = visible
    ? `/assets/card/${text}.svg`
    : "/assets/card/Redback.svg";

  return <img src={cardImage} key={cardImage} className="gameCard" ref={ref} />;
}
