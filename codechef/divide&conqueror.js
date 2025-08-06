function countInversions(arr) {
  let count = 0;

  function mergeSort(arr) {
    if (arr.length <= 1) return arr;

    let mid = Math.floor(arr.length / 2);
    let left = mergeSort(arr.slice(0, mid));
    let right = mergeSort(arr.slice(mid));

    return merge(left, right);
  }

  function merge(arr1, arr2) {
    let i = 0,
      j = 0,
      sortedArr = [];
    while (i < arr1.length && j < arr2.length) {
      if (arr1[i] < arr2[j]) {
        sortedArr.push(arr1[i]);
        i++;
      } else {
        count += arr1.length - i;
        sortedArr.push(arr2[j]);
        j++;
      }
    }

    return [...sortedArr, ...arr1.slice(i), ...arr2.slice(j)];
  }
  console.log(mergeSort(arr), count);
}
countInversions([10, 2, 4, 5, 6, 7]);
