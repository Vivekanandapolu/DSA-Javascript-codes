function hasPairWithSum(arr, target) {
  let i = 0;
  j = arr.length - 1;
  while (i < j) {
    let sum = arr[i] + arr[j];
    if (sum === target) return true;
    else if (sum > target) j--;
    else i++;
  }
  return false;
}

console.log(hasPairWithSum([1, 2, 3, 4, 6], 11)); // true => 1 + 6
