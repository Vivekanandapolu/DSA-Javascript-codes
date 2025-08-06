function duplicates(arr) {
  if (!arr.length) return 0;
  let counter = new Map();
  for (let i of arr) {
    if (!counter.has(i)) {
      counter.set(i, 1);
    }
  }
  return counter.size;
}
console.log(duplicates([1, 2, 2, 3, 4, 5, 6, 7, 7, 8]));
