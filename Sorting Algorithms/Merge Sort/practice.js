//This Merge sort is done ny using Recursion and merging sorted arrays
//Split + Sort + Merge process

function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  let mid = Math.floor(arr.length / 2);
  let left = mergeSort(arr.slice(0, mid));
  let right = mergeSort(arr.slice(mid));

  return mergeTwoSortedArrays(left, right);
}

function mergeTwoSortedArrays(left, right) {
  console.log("Passed Array", left, right);
  let i = 0,
    j = 0,
    sortedArr = [];
  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) {
      sortedArr.push(left[i]);
      i++;
    } else {
      sortedArr.push(right[j]);
      j++;
    }
  }
  let newSort = [...sortedArr, ...left.slice(i), ...right.slice(j)];
  return [...sortedArr, ...left.slice(i), ...right.slice(j)];
}
mergeSort([10, 20, 1, 50, 3, 7, 8, 5]);
