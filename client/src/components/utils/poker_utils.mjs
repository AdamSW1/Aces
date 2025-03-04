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