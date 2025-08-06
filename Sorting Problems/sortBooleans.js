function sortBooleans(arr) {
  if (arr.length <= 1) return arr;
  for (let i = 1; i < arr.length; i++) {
    let currentVal = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > currentVal) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = currentVal;
  }
  return arr;
}

let arr = [true, false, true, false, true];

sortBooleans(arr);

// function sortNums(arr) {
// if(arr.length<=1) return arr;
//   let swapped;
//   do {
//     swapped = false;
//     for (let i = 0; i < arr.length - 1; i++) {
//       if (arr[i] > arr[i + 1]) {
//         [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]]; //Eg: [1,5] = [5,1]
//         swapped = true;
//       }
//     }
//   } while (swapped);
//   console.log(arr);
//   return arr;
// }
// sortNums([1, 5, 9, 1, 34, 45, -6]); // Output [-6,1,5,9,34,45]

// function sortNums(arr) {
//   for (let i = 0; i < arr.length; i++) {
//     let minValue = i;
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[j] < arr[minValue]) minValue = j;
//     }
//     if (i !== minValue) [arr[i], arr[minValue]] = [arr[minValue], arr[i]];
//     console.log(i, minValue, "=>", arr);
//   }
//   return arr;
// }
// sortNums([1,1, 5, 9,  34, 45]); // Output [1,5,9,34,45]
