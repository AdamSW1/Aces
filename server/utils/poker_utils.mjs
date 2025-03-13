const CARD_VALUES = {
  'Two': 2, 'Three': 3, 'Four': 4, 'Five': 5, 'Six': 6, 'Seven': 7, 
  'Eight': 8, 'Nine': 9, 'Ten': 10,
  'Jack': 11, 'Queen': 12, 'King': 13, 'Ace': 14
};


/**
 * Function that gets all different combination of an array.
 * @param {Array} arr Array of cards. Usually 7 cards
 * @param {*} size  The size of the array you want to get all combinations of 
 * (ex. 5 will give arrays of 5)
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

function evaluateHand(holeCards, communityCards) {
  const allCards = [...holeCards, ...communityCards];
  const allCombinations = Array.from(getCombinations(allCards, 5));

  let bestHand = { rank: 0, name: 'High Card', highCard: holeCards };

  for (const hand of allCombinations) {
    const handRank = getHandRank(hand);
    if (handRank.rank > bestHand.rank) {
      bestHand = handRank;
    }
  }

  return bestHand;
}


function evaluateHighCard(holeCards) {
  console.log(holeCards);
  const values = holeCards.map((card) => CARD_VALUES[card.description]).sort((a, b) => b - a);
  return values[0];
}

function getHandRank(hand) {
  const values = hand.map((card) => CARD_VALUES[card.description]).sort((a, b) => b - a);
  const suits = hand.map((card) => card.suit);
  const uniqueValues = [...new Set(values)];
  const counts = values.reduce((acc, v) => (acc[v] = (acc[v] || 0) + 1, acc), {});

  const isFlush = calculateFlush(suits);
  const isStraight = calculateStraight(uniqueValues);
  const isRoyal = calculateRoyal(isFlush, isStraight, uniqueValues);

  if (isRoyal) {
    return { rank: 9, name: 'Royal Flush', highCard: values};
  }
  if (isStraight && isFlush) {
    return { rank: 8, name: 'Straight Flush', highCard: values};
  }
  if (Object.values(counts).includes(4)) {
    const fourCard = Object.keys(counts).find(key => counts[key] === 4);
    return { rank: 7, name: 'Four of a Kind', highCard: fourCard };
  }
  if (Object.values(counts).includes(3) && Object.values(counts).includes(2)) {
    return { rank: 6, name: 'Full House', highCard: values};
  }
  if (isFlush) {
    return { rank: 5, name: 'Flush', highCard: values };
  }
  if (isStraight) {
    return { rank: 4, name: 'Straight', highCard: values };
  }
  if (Object.values(counts).includes(3)) {
    const threeCard = Object.keys(counts).find(key => counts[key] === 3);
    return { rank: 3, name: 'Three of a Kind', highCard: threeCard};
  }
  if (Object.values(counts).filter((v) => v === 2).length === 2) {
    const twoPair = Object.values(counts).filter((v) => v === 2);
    return { rank: 2, name: 'Two Pair', highCard: twoPair};
  }
  if (Object.values(counts).includes(2)) {
    const pair = Object.keys(counts).find(key => counts[key] === 2);
    return { rank: 1, name: 'One Pair', highCard: pair };
  }
  return { rank: 0, name: `High Card (${values[0]})`, highCard: values};
}

function calculateFlush(suits) {
  return new Set(suits).length === 1;
}

function calculateStraight(uniqueValues) {
  if (uniqueValues.length !== 5) return false;
  return (uniqueValues[0] - uniqueValues[4] === 4) || 
         (uniqueValues.join(',') === '14,5,4,3,2'); 
}

function calculateRoyal(isFlush, isStraight, uniqueValues) {
  return isStraight && isFlush && uniqueValues.includes(14);
}


export {evaluateHand, evaluateHighCard};