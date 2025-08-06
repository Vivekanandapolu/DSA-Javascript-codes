function merge(arr1, arr2) {
  let sortedArr = [];
  let i = 0,
    j = 0;
  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] < arr2[j]) {
      sortedArr.push(arr1[i]);
      i++;
    } else {
      sortedArr.push(arr2[j]);
      j++;
    }
  }
  return [...sortedArr, ...arr1.slice(i), ...arr2.slice(j)];
}

function mergeSort(arr) {
  if (arr.length <= 1) return arr; // Base case

  let mid = Math.floor(arr.length / 2);
  let left = mergeSort(arr.slice(0, mid));
  let right = mergeSort(arr.slice(mid));

  return merge(left, right);
}
let arr = mergeSort([1, 2, 90, 10, 110]);

let output = arr[arr.length - 1] - arr[0];
console.log(output);
