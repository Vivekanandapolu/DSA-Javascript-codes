function sortDuplicates(arr) {
  if (arr.length <= 1) return arr;
  let swapped;
  do {
    swapped = false;
    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i] > arr[i + 1]) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        swapped = true;
      }
    }
  } while (swapped);
  console.log(arr);
}
sortDuplicates([2, 3, 42, 4, 2, 0]);
