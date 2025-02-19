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
    case "One":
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
  }
  return rankNum;
}
function isNotSameColor(sourceCardSuit, destinationCardSuit) {
  const redSuits = new Set(["Heart", "Diamond"]);
  const blackSuits = new Set(["Spade", "Club"]);

  console.log(`Comparing ${sourceCardSuit} with ${destinationCardSuit}`);

  const result =
    (redSuits.has(sourceCardSuit) && blackSuits.has(destinationCardSuit)) ||
    (blackSuits.has(sourceCardSuit) && redSuits.has(destinationCardSuit));

  console.log(`Result: ${result}`);
  return result;
}
function canMove(
  start,
  destination,
  sourceCardRank,
  sourceCardSuit,
  destinationCard
) {
  const sourceCardRankNumber = mapRankToNum(sourceCardRank);
  // console.log(destinationCard);
  const destinationCardRankNumber = mapRankToNum(destinationCard.props.rank);
  // console.log("source ranknumber :" + sourceCardRankNumber);
  // console.log("destination rank number: " + destinationCardRankNumber);

  if (
    sourceCardRankNumber == destinationCardRankNumber - 1 &&
    isNotSameColor(sourceCardSuit, destinationCard.props.suit)
  ) {
    return true;
  }
}

export default function GameSection({ children, location }) {
  const ref = useRef(null);
  const [isDraggedOver, setIsDraggedOver] = useState(false);

  useEffect(() => {
    const el = ref.current;

    return dropTargetForElements({
      element: el,
      getData: () => ({ location }),
      canDrop: ({ source }) => {
        if (
          !canMove(
            source.data.location,
            location,
            source.data.rank,
            source.data.suit,
            children[children.length - 1]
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
