function findPair(arr, diff) {
  if (arr.length === 0) return false;
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    let difVal = arr[left] - arr[right];
    console.log(difVal, "//");
    if (difVal === diff) {
      return true;
    } else if (difVal < diff) {
      left++;
    } else {
      right--;
    }
  }
  return false;
}
console.log(findPair([6, 1, 4, 10, 2, 4], 0));
