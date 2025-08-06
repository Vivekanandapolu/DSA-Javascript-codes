function insertionSort(arr, func) {
  if (arr.length === 0) return arr;
  const comparator =
    func && typeof func === "function" ? func : (a, b) => a - b;
  for (let i = 1; i < arr.length; i++) {
    let currentEle = arr[i];
    let j = i - 1;
    while (j >= 0 && comparator(arr[j], currentEle) > 0) {
      arr[j + 1] = arr[j];
      j--;
    }

    arr[j + 1] = currentEle;
  }
  return arr;
}
insertionSort([5, 3, 8, 4, 2]);

// ✅ Time Complexity:

// Best Case: O(n) (Already sorted)

// Worst Case: O(n²) (Reverse sorted)
