function mostFrequent(arr) {
  let counter = {};
  let mostFrequentVal = 0;
  let mostFrequentKey;
  for (let i of arr) {
    counter[i] = (counter[i] || 0) + 1;
  }
  for (let j in counter) {
    if (counter[j] > mostFrequentVal) {
      mostFrequentVal = counter[j];
      mostFrequentKey = Number(j);
    }
  }
  return mostFrequentKey;
}

console.log(mostFrequent([1, 3, 3, 3, 3, 3, 3, 2, 1, 4, 1])); // Output: 1
