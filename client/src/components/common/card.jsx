import { draggable } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import { useEffect, useRef, useState } from "react";
import "../../styles/card.css";

/**
 * @name GameCard
 * @description A component representing a playing card in the Solitaire game  
 * Handles the display and draggable behavior of cards
 * @param {Object} props - Component props
 * @param {string} props.location - The current location of the card (e.g., "tableau-0", "foundation-1")
 * @param {string} props.text - The card identifier text (e.g., "AceHeart", "KingSpade")
 * @param {string} props.rank - The rank of the card (e.g., "Ace", "King")
 * @param {string} props.suit - The suit of the card (e.g., "Heart", "Spade")
 * @param {boolean} [props.visible=true] - Whether the card is face up (true) or face down (false)
 * @param {boolean} [props.isDraggable=true] - Whether the card can be dragged
 * @returns {React.JSX.Element} An image element representing the card
 */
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

    /**
     * @name checkForChildCards
     * @description Determines if this card has any cards stacked on top of it in a tableau column  
     * Used to decide if the card should drag the cards below it when moved
     * @returns {boolean} True if this card has cards stacked on it, false otherwise
     */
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
      /**
       * @name getInitialData
       * @description Provides initial data for the drag operation
       * @returns {Object} An object containing card properties (location, text, rank, suit, visible)
       * and whether it has child cards stacked on it
       */
      getInitialData: () => ({ 
        location, 
        text, 
        rank, 
        suit, 
        visible,
        hasChildCards: checkForChildCards()
      }),
      /**
       * @name onDragStart
       * @description Handler for when a drag operation starts on this card  
       * Updates the UI state to reflect dragging
       * @returns {void}
       */
      onDragStart: () => setDragging(true),
      /**
       * @name onDrop
       * @description Handler for when a drag operation ends for this card  
       * Resets the UI state after dragging completes
       * @returns {void}
       */
      onDrop: () => setDragging(false),
    });
  }, [text, location, visible, rank, suit, isDraggable]);

  // Choose to display the card or its back
  const cardImage = visible
  
    ? `https://acesblob.blob.core.windows.net/pfpblob/${text}.svg`
    : "https://acesblob.blob.core.windows.net/pfpblob/Redback.svg";

  return <img src={cardImage} key={cardImage} className="gameCard" ref={ref} />;
}
