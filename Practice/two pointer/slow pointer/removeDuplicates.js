function removeDuplicates(arr) {
  if (arr.length === 0) return 0;

  let i = 0;
  //   let uniqueElements = [];
  for (let j = 1; j < arr.length; j++) {
    if (arr[i] !== arr[j]) {
      i++;
      arr[i] = arr[j];
    }
  }
  //   uniqueElements = arr.slice(0, i + 1);
  //   return uniqueElements;
  return i + 1;
}

console.log(removeDuplicates([1, 2, 4, 4, 5, 6, 7, 8, 8, 9]));
