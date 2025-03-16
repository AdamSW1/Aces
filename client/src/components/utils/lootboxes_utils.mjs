const chunkArray = (array, size) => {
  return Array.from({ length: Math.ceil(array.length / size) }, (_, index) =>
    array.slice(index * size, index * size + size)
  );
};

const distributeItemsEvenly = (items, boxSize) => {
  const result = [];
  for (let i = 0; i < boxSize; i++) {
    let index = i * 10; 
    if (index < items.length) {
      result.push(items[index]);
    }
  }
  return result;
};

export {chunkArray, distributeItemsEvenly}