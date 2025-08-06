//Brute force
// function countInversions(arr) {
//   let count = 0;
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] > arr[j]) {
//         count++;
//       }
//     }
//   }
//   console.log(count);
//   return count;
// }
// countInversions([2, 4, 1, 3, 5]);

//Optimized
function mergeAndCount(arr, left, mid, right) {
  let leftArr = arr.slice(left, mid + 1);
  let rightArr = arr.slice(mid + 1, right + 1);

  let i = 0,
    j = 0,
    k = left,
    swaps = 0;

  while (i < leftArr.length && j < rightArr.length) {
    if (leftArr[i] <= rightArr[j]) {
      arr[k++] = leftArr[i++];
    } else {
      arr[k++] = rightArr[j++];
      swaps += mid + 1 - (left + i); // Count inversions
    }
  }

  while (i < leftArr.length) arr[k++] = leftArr[i++];
  while (j < rightArr.length) arr[k++] = rightArr[j++];

  return swaps;
}

function mergeSortAndCount(arr, left, right) {
  if (left >= right) return 0; // Base case

  let mid = Math.floor((left + right) / 2);
  let count = 0;

  count += mergeSortAndCount(arr, left, mid); // Count inversions in left half
  count += mergeSortAndCount(arr, mid + 1, right); // Count inversions in right half
  count += mergeAndCount(arr, left, mid, right); // Count inversions during merge

  return count;
}

let arr = [2, 4, 1, 3, 5];
let inversionCount = mergeSortAndCount(arr, 0, arr.length - 1);

console.log(inversionCount); // Output: 3
