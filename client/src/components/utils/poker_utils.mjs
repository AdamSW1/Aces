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

function calculateFlush(suits) {
  return new Set(suits) === 1;
}

function calculateStraight(uniqueValues) {
  return uniqueValues.length === 5 && uniqueValues[0] - uniqueValues[4] === 4;
}

function calculateRoyal(isFlush, isStraight, uniqueValues) {
  return isStraight && isFlush && uniqueValues.includes(14);
}