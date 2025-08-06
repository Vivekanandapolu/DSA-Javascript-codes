function maxVal(arr) {
  let max = -Infinity;
  for (let i of arr) {
    max = Math.max(max, i);
  }
  return max;
}
prompt("Enter value");
console.log(maxVal([1, 2, 2, 324, 23, 2323]));
