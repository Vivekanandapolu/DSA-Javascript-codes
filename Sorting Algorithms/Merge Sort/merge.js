function mergeArrs(arr1, arr2) {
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

  //[ 1, 3, 5, 6, 7, 30, 34, 50 ]
  console.log([...sortedArr, ...arr1.slice(i), ...arr2.slice(j)]);
  return [...sortedArr, ...arr1.slice(i), ...arr2.slice(j)];
}
mergeArrs([1, 3, 5], [2, 4, 6]);
