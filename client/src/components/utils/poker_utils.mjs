const CARD_VALUES = {
  "Two": 2, "Three": 3, "Four": 4, "Five": 5, "Six": 6, "Seven": 7, "Eight": 8, "Nine": 9, "Ten": 10,
  "Jack": 11, "Queen": 12, "King": 13, "Ace": 14
};

const HAND_RANKS = [
  "High Card", "One Pair", "Two Pair", "Three of a Kind",
  "Straight", "Flush", "Full House", "Four of a Kind",
  "Straight Flush", "Royal Flush"
];



/**
 * Function that gets all different combination of an array.
 * @param {Array} arr Array of cards. Usually 7 cards
 * @param {*} size  The size of the array you want to get all combinations of (ex. 5 will give arrays of 5)
 * @returns Array of arrays with all possible combinations
 */
function getCombinations(arr, size) {
  const result = [];
  function combine(start, chosen) {
    if (chosen.length === size) {
      result.push([...chosen]);
      return;
    }
    for (let i = start; i < arr.length; i++) {
      combine(i + 1, [...chosen, arr[i]]);
    }
  }
  combine(0, []);
  return result;
}

export default function evaluateHand(holeCards, communityCards) {
  const allCards = [...holeCards, ...communityCards];
  const allCombinations = Array.from(getCombinations(allCards, 5));

  let bestHand = { rank: 0, name: "High Card" };

  for (const hand of allCombinations) {
    const handRank = getHandRank(hand);
    if (handRank.rank > bestHand.rank) {
      bestHand = handRank;
    }
  }

  return bestHand.name;
}

function getHandRank(hand) {
  const values = hand.map((card) => CARD_VALUES[card.description]).sort((a, b) => b - a);
  const suits = hand.map((card) => card.suit);
  const uniqueValues = [...new Set(values)];
  const counts = values.reduce((acc, v) => ((acc[v] = (acc[v] || 0) + 1), acc), {});

  const isFlush = calculateFlush(suits);
  const isStraight = calculateStraight(uniqueValues);
  const isRoyal = calculateRoyal(isFlush, isStraight, uniqueValues);

  if (isRoyal) {
    return { rank: 9, name: "Royal Flush" };
  }
  if (isStraight && isFlush) {
    return { rank: 8, name: "Straight Flush" };
  }
  if (Object.values(counts).includes(4)) 
    {
      return { rank: 7, name: "Four of a Kind" };
  }
  if (Object.values(counts).includes(3) && Object.values(counts).includes(2)) {
    return { rank: 6, name: "Full House" };
  }
  if (isFlush) {
    return { rank: 5, name: "Flush" };
  }
  if (isStraight) {
    return { rank: 4, name: "Straight" };
  }
  if (Object.values(counts).includes(3)) {
    return { rank: 3, name: "Three of a Kind" };
  }
  if (Object.values(counts).filter((v) => v === 2).length === 2) {
    return { rank: 2, name: "Two Pair" };
  }
  if (Object.values(counts).includes(2)) {
    return { rank: 1, name: "One Pair" };
  }

  return { rank: 0, name: `High Card (${values[0]})` };
}

function calculateFlush(suits) {
  return new Set(suits) === 1;
}

function calculateStraight(uniqueValues) {
  return uniqueValues.length === 5 && uniqueValues[0] - uniqueValues[4] === 4;
}

function calculateRoyal(isFlush, isStraight, uniqueValues) {
  return isStraight && isFlush && uniqueValues.includes(14);
}