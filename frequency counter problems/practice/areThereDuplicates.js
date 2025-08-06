function areThereDuplicates(arr = [1, 2, 3, 2]) {
  if (arr.length <= 1) return false;

  let counter = {};

  for (let i of arr) {
    counter[i] = (counter[i] || 0) + 1;
    if (counter[i] > 1) return true;
  }
  return false;
}
console.log(areThereDuplicates());
