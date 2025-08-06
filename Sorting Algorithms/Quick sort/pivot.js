// Version with ES2015 Syntax
function pivot(arr, start = 0, end = arr.length - 1) {
  // We are assuming the pivot is always the first element
  let swapIdx = start;

  for (let i = 1; i <= arr.length; i++) {
    if (arr[start] > arr[i]) {
      swapIdx++;
      [arr[swapIdx], arr[i]] = [arr[i], arr[swapIdx]];
    }
  }

  // Swap the pivot from the start the swapPoint
  [arr[start], arr[swapIdx]] = [arr[swapIdx], arr[start]];
  console.log(arr);
  return swapIdx;
}

console.log(pivot([10, 2, 1, 3, 5, 2, 68, 3]));
