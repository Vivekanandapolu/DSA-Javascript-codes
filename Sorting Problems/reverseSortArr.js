let arr = [64, 34, 25, 12, 22, 11, 90];

// ✅ Bubble Sort (Descending)
function bubbleSortArr(arr) {
  if (arr.length <= 1) return arr;
  let swapped;
  do {
    swapped = false;
    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i] < arr[i + 1]) {
        // Fix: Use `<` instead of `>`
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        swapped = true;
      }
    }
  } while (swapped);
  console.log("Bubble Sort Descending:", arr);
  return arr;
}

// ✅ Selection Sort (Descending)
function selectionSortArr(arr) {
  if (arr.length <= 1) return arr;
  for (let i = 0; i < arr.length; i++) {
    // Fix: Left to right
    let maxIndex = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] > arr[maxIndex]) {
        // Fix: Find max instead of min
        maxIndex = j;
      }
    }
    [arr[i], arr[maxIndex]] = [arr[maxIndex], arr[i]];
  }
  console.log("Selection Sort Descending:", arr);
  return arr;
}

// ✅ Insertion Sort (Descending)
function insertionSortArr(arr) {
  if (arr.length <= 1) return arr;
  for (let i = 1; i < arr.length; i++) {
    // Fix: Left to right
    let currentVal = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] < currentVal) {
      // Fix: Reverse condition
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = currentVal;
  }
  console.log("Insertion Sort Descending:", arr);
  return arr;
}

let arr1 = [64, 34, 25, 12, 22, 11, 90];

bubbleSortArr([...arr1]); // Ensure to pass a copy so the array remains unmodified
selectionSortArr([...arr1]);
insertionSortArr([...arr1]);
