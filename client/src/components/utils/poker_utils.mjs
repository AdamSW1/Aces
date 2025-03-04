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