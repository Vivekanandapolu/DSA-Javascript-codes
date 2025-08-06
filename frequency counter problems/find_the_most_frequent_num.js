function find_the_most_frequent_num(arr) {
  if (arr.length === 0) return null;
  let frequrecyCounter = {};

  let mostFrequentNum = null;
  let maxFrequency = 0;

  for (let i of arr) {
    frequrecyCounter[i] = (frequrecyCounter[i] || 0) + 1;

    if (frequrecyCounter[i] > maxFrequency) {
      maxFrequency = frequrecyCounter[i];
      mostFrequentNum = i;
    }
  }
  return { mostFrequentNum, maxFrequency };
}

console.log(
  find_the_most_frequent_num([
    11, 2, 3, 44, 3, 3, 3, 5, 5, 5, 55, 5, 5, 5, 5, 5, 5, 4, 5, 5, 6, 3, 3, 21,
    1, 2, 2, 2,
  ])
);
