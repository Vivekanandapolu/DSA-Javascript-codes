let fruits = ["banana", "apple", "cherry", "date"];

function sortStrings(arr, func) {
  if (arr.length <= 1) return arr;
  const comparator =
    func && typeof func === "function" ? func : (a, b) => a.localeCompare(b);
  for (let i = 1; i < arr.length; i++) {
    let currentStr = arr[i];
    let j = i - 1;
    while (j >= 0 && comparator(arr[j], currentStr) > 0) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = currentStr;
  }
  console.log(arr);
  return arr;
}

function helperFunc(a, b) {
  return b.localeCompare(a);
}
sortStrings([...fruits], helperFunc);
