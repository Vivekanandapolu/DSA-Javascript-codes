function find_duplicate_nums_in_arr(arr) {
  if (arr.length === 0) return [];
  let frequencyCounter = {};
  let duplicateNums = new Set();
  for (let num of arr) {
    frequencyCounter[num] = (frequencyCounter[num] || 0) + 1;
    if (frequencyCounter[num] > 1) {
      duplicateNums.add(num);
    }
  }
  return [...duplicateNums];
}

console.log(
  find_duplicate_nums_in_arr([
    1, 2, 2, 3, 34, 9, 9, 9, 9, 9, 9, 4, 5, 5, 6, 6, 7, 8, 8,
  ])
);
