import { useEffect, useRef, useState } from "react";
import { dropTargetForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";

/**
 * @name getColor
 * @description Determines the background color for a game section based on drag-over state
 * @param {boolean} isDraggedOver - Whether a draggable element is currently over this section
 * @returns {string|undefined} The background color to apply, or undefined if not dragged over
 */
function getColor(isDraggedOver) {
  if (isDraggedOver) {
    return "skyblue";
  }
}

/**
 * @name mapRankToNum
 * @description Converts card rank strings to their corresponding numerical values
 * @param {string} cardRank - The card rank as a string (e.g., "Ace", "Two", "King")
 * @returns {number} The numerical value of the card (Ace=1, Two=2, ..., King=13, Joker=0)
 */
function mapRankToNum(cardRank) {
  let rankNum;
  switch (cardRank) {
    case "Ace":
      rankNum = 1;
      break;
    case "Two":
      rankNum = 2;
      break;
    case "Three":
      rankNum = 3;
      break;
    case "Four":
      rankNum = 4;
      break;
    case "Five":
      rankNum = 5;
      break;
    case "Six":
      rankNum = 6;
      break;
    case "Seven":
      rankNum = 7;
      break;
    case "Eight":
      rankNum = 8;
      break;
    case "Nine":
      rankNum = 9;
      break;
    case "Ten":
      rankNum = 10;
      break;
    case "Jack":
      rankNum = 11;
      break;
    case "Queen":
      rankNum = 12;
      break;
    case "King":
      rankNum = 13;
      break;
    default:
      // For the joker cards used as bases for the foundation
      rankNum = 0;
      break;
  }
  return rankNum;
}

/**
 * @name isNotSameColor
 * @description Determines if two card suits are of different colors
 * @param {string} sourceCardSuit - The suit of the source card ("Heart", "Diamond", "Spade", or "Club")
 * @param {string} destinationCardSuit - The suit of the destination card
 * @returns {boolean} True if cards are of different colors (red vs black), false otherwise
 */
function isNotSameColor(sourceCardSuit, destinationCardSuit) {
  const redSuits = new Set(["Heart", "Diamond"]);
  const blackSuits = new Set(["Spade", "Club"]);

  const result =
    (redSuits.has(sourceCardSuit) && blackSuits.has(destinationCardSuit)) ||
    (blackSuits.has(sourceCardSuit) && redSuits.has(destinationCardSuit));

  return result;
}

/**
 * @name canMove
 * @description Validates if a card move is legal according to Solitaire rules
 * @param {string} start - The starting location of the card
 * @param {string} destination - The destination location for the card
 * @param {string} sourceCardRank - The rank of the card being moved
 * @param {string} sourceCardSuit - The suit of the card being moved
 * @param {Object|null} destinationCard - The card at the destination, or null if empty
 * @param {boolean} hasChildCards - Whether the source card has other cards stacked on it
 * @returns {boolean} True if the move is valid according to game rules, false otherwise
 */
function canMove(
  start,
  destination,
  sourceCardRank,
  sourceCardSuit,
  destinationCard,
  hasChildCards
) {

  if (start === 'stockReserves') {
    // Only allow moving from stockReserves to stockDealt
    if (destination === 'stockDealt') {
      return true;
    }

    // Block all other moves from stockReserves
    return false;
  }

  if (destination.startsWith('foundation-') && hasChildCards) {
    return false;
  }

  if (!destinationCard ||
    destinationCard.key && destinationCard.key.startsWith('card-backing')) {
    // Only allow placing a king on an empty tableau pile
    if (destination.startsWith('tableau-')) {
      return sourceCardRank === "King";
    }

    // For empty foundation piles, only allow Aces
    if (destination.startsWith('foundation-') && !start.startsWith("foundation-")) {
      return sourceCardRank === "Ace";
    }

    return false;
  }

  const sourceCardRankNumber = mapRankToNum(sourceCardRank);
  const destinationCardRankNumber = mapRankToNum(destinationCard.props.rank);

  // If moving to the tableau cards must alternate and be descending
  if (destination.startsWith('tableau-')) {
    return (
      sourceCardRankNumber === destinationCardRankNumber - 1 &&
      isNotSameColor(sourceCardSuit, destinationCard.props.suit)
    );
  }

  // For foundation moves: same suit, ascending order
  if (destination.startsWith('foundation-')) {
    return (
      sourceCardRankNumber === destinationCardRankNumber + 1 &&
      sourceCardSuit === destinationCard.props.suit
    );
  }

  return false;
}

/**
 * @name SolitaireGameSection
 * @description Component that represents a section on the Solitaire game board (tableau, foundation, or stock)  
 * Handles drag and drop functionality and validates moves according to game rules
 * @param {Object} props - Component props
 * @param {ReactNode|ReactNode[]} props.children - Child components (cards) to render in this section
 * @param {string} props.location - Identifier for this game section (e.g., "tableau-0", "foundation-1")
 * @returns {React.JSX.Element} A div representing a game section with drag and drop capabilities
 */
export default function SolitaireGameSection({ children, location }) {
  const ref = useRef(null);
  const [isDraggedOver, setIsDraggedOver] = useState(false);

  useEffect(() => {
    const el = ref.current;

    return dropTargetForElements({
      element: el,
      /**
       * @name getData
       * @description Provides data about the drop target for the drag and drop operation
       * @returns {Object} An object containing the location of this game section
       */
      getData: () => ({ location }),
      /**
       * @name canDrop
       * @description Determines if a dragged card can be dropped in this section based on game rules
       * @param {Object} params - Drop event parameters
       * @param {Object} params.source - Information about the source card being dragged
       * @returns {boolean} True if the card can be dropped here, false otherwise
       */
      canDrop: ({ source }) => {
        let childCard;

        // In the case of the foundation 'children' is only one object, not an array
        if (Array.isArray(children)) {
          childCard = children[children.length - 1];
        }
        // if the child card isnt a backing joker, assign it to childCard
        else if (children && children.props.text !== '2J') {
          childCard = children;
        }
        else childCard = null;

        if (
          !canMove(
            source.data.location,
            location,
            source.data.rank,
            source.data.suit,
            childCard,
            source.data.hasChildCards
          )
        ) {
          return false;
        }
        return true;

      },
      /**
       * @name onDragEnter
       * @description Handler for when a draggable element enters this drop target  
       * Updates the UI to provide visual feedback
       * @returns {void}
       */
      onDragEnter: () => setIsDraggedOver(true),
      /**
       * @name onDragLeave
       * @description Handler for when a draggable element leaves this drop target  
       * Removes visual feedback from the UI
       * @returns {void}
       */
      onDragLeave: () => setIsDraggedOver(false),
      /**
       * @name onDrop
       * @description Handler for when a draggable element is dropped on this target  
       * Removes drag-over styling
       * @returns {void}
       */
      onDrop: () => setIsDraggedOver(false),
    });
  }, [location, children]);

  return (
    <div
      key={location + "section"}
      id={location}
      className="game-section"
      style={{ backgroundColor: getColor(isDraggedOver) }}
      ref={ref}
    >
      {children}
    </div>
  );
}
