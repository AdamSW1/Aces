import { useEffect, useRef, useState } from "react";
import { dropTargetForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";

function getColor(isDraggedOver) {
  if (isDraggedOver) {
    return "skyblue";
  }
}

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

function isNotSameColor(sourceCardSuit, destinationCardSuit) {
  const redSuits = new Set(["Heart", "Diamond"]);
  const blackSuits = new Set(["Spade", "Club"]);


  const result =
    (redSuits.has(sourceCardSuit) && blackSuits.has(destinationCardSuit)) ||
    (blackSuits.has(sourceCardSuit) && redSuits.has(destinationCardSuit));

  return result;
}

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

export default function SolitaireGameSection({ children, location }) {
  const ref = useRef(null);
  const [isDraggedOver, setIsDraggedOver] = useState(false);

  useEffect(() => {
    const el = ref.current;

    return dropTargetForElements({
      element: el,
      getData: () => ({ location }),
      canDrop: ({ source }) => {
        let childCard;

        // In the case of the foundation 'children' is only one object, not an array
        if (Array.isArray(children)){
          childCard = children[children.length - 1];
        }
        // if the child card isnt a backing joker, assign it to childCard
        else if(children && children.props.text !== '2J'){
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
      onDragEnter: () => setIsDraggedOver(true),
      onDragLeave: () => setIsDraggedOver(false),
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
