// function bubbleSort(arr) {
//   for (let i = arr.length; i > 0; i--) {
//     for (let j = 0; j < i - 1; j++) {
//       if (arr[j] > arr[j + 1]) {
//         [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
//       }
//     }
//   }
//   return arr;
// }
// bubbleSort([2350, 2323, 213, 243, 43, 432]);

function bubbleSort(arr) {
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
  return arr;
}
bubbleSort([1, 10, 3, 4, 5]);

//Practice

function bubbleSort(arr, comparator) {
  if (arr.length <= 1) return arr;
  let compare = typeof comparator === "function" ? comparator : (a, b) => a - b;

  let swaped;
  do {
    swaped = false;
    for (let i = 0; i < arr.length - 1; i++) {
      if (compare(arr[i], arr[i + 1]) > 0) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        swaped = true;
      }
    }
  } while (swaped);
  return arr;
}
