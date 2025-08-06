function mergeTwoSortedArrays(arr1, arr2) {
  let i = 0;
  let j = 0;
  let mergedArray = [];
  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] < arr2[j]) {
      mergedArray.push(arr1[i]);
      i++;
    } else {
      mergedArray.push(arr2[j]);
      j++;
    }
  }

  while (i < arr1.length) {
    mergedArray.push(arr1[i]);
    i++;
  }

  while (j < arr2.length) {
    mergedArray.push(arr2[j]);
    j++;
  }
  return mergedArray;
}

console.log(
  mergeTwoSortedArrays(
    [1, 1, 1, 1, 1, 2, 2, 3, 4, 5, 6, 7],
    [1, 2, 3, 4, 5, 76, 87]
  )
);
