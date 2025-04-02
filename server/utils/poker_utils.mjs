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

/**
 * Calculates the best hand a player has (player hand + community cards)
 * @param {Array} holeCards The hand of the user (2 cards)
 * @param {Array} communityCards  Global cards usually 5
 * @returns Best poker hand (ex. Three of a kind)
 *          With a rank (ex. 3)
 */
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

/**
 * Calculate the highest valued card in a player's hand
 * @param {Array} holeCards The user's hands
 * @returns Best High card value
 */
function evaluateHighCard(holeCards) {
  const values = holeCards.map((card) => CARD_VALUES[card.description]).sort((a, b) => b - a);
  return values[0];
}


/**
 * Finds the rank of the given hand
 * @param {Array} hand Combined hand player + community (5 cards max)
 * @returns a rank of a hand (Three of a Kind rank: 3)
 */
function getHandRank(hand) {
  const values = hand.map((card) => CARD_VALUES[card.description]).sort((a, b) => b - a);
  const suits = hand.map((card) => card.suit);
  const uniqueValues = [...new Set(values)];
  const counts = values.reduce((acc, v) => (acc[v] = (acc[v] || 0) + 1, acc), {});

  const isFlush = new Set(suits).size === 1;
  const isStraight = uniqueValues.length === 5 && 
                     (uniqueValues[0] - uniqueValues[4] === 4 || 
                      uniqueValues.join(',') === '14,5,4,3,2');
                      
  if (isFlush && isStraight && uniqueValues[0] === 14) {
    return { rank: 9, name: 'Royal Flush', highCard: uniqueValues };
  }

  if (isFlush && isStraight) {
    return { rank: 8, name: 'Straight Flush', highCard: uniqueValues };
  }

  if (Object.values(counts).includes(4)) {
    const fourCard = parseInt(Object.keys(counts).find(key => counts[key] === 4));
    const kicker = uniqueValues.filter(v => v !== fourCard)[0];
    return { rank: 7, name: 'Four of a Kind', highCard: [fourCard, kicker] };
  }

  if (Object.values(counts).includes(3) && Object.values(counts).includes(2)) {
    const threeCard = parseInt(Object.keys(counts).find(key => counts[key] === 3));
    const pair = parseInt(Object.keys(counts).find(key => counts[key] === 2));
    return { rank: 6, name: 'Full House', highCard: [threeCard, pair] };
  }

  if (isFlush) {
    return { rank: 5, name: 'Flush', highCard: values };
  }

  if (isStraight) {
    return { rank: 4, name: 'Straight', highCard: uniqueValues };
  }

  if (Object.values(counts).includes(3)) {
    const threeCard = parseInt(Object.keys(counts).find(key => counts[key] === 3));
    const kickers = uniqueValues.filter(v => v !== threeCard).slice(0, 2);
    return { rank: 3, name: 'Three of a Kind', highCard: [threeCard, ...kickers] };
  }

  if (Object.values(counts).filter(v => v === 2).length === 2) {
    const pairs = Object.keys(counts).
      filter(key => counts[key] === 2).
      map(Number).
      sort((a, b) => b - a);
    const kicker = uniqueValues.find(v => !pairs.includes(v));
    return { rank: 2, name: 'Two Pair', highCard: [...pairs, kicker] };
  }

  if (Object.values(counts).includes(2)) {
    const pair = parseInt(Object.keys(counts).find(key => counts[key] === 2));
    const kickers = uniqueValues.filter(v => v !== pair).slice(0, 3);
    return { rank: 1, name: 'One Pair', highCard: [pair, ...kickers] };
  }

  return { rank: 0, name: `High Card (${values[0]})`, highCard: values };
}

export {evaluateHand, evaluateHighCard};