// function sortArr(arr) {
//   if (!arr.length) return [];
//   let i = 0;
//   for (let j = i + 1; j < arr.length; j++) {
//     if (arr[i] !== arr[j]) {
//       i++;
//       arr[i] = arr[j];
//     }
//   }
//   for (let j = 0; j <= i; j++) {
//     console.log(arr[j]);
//   }
//   return arr;
// }
// console.log(sortArr([1, 1, 2, 3, 4, 5, 6]));

// let arr = [10, 32, 323, 1, 23, 3];
// function sortArr(arr) {
//   if (arr.length <= 1) return arr;
//   for (let i = 0; i < arr.length; i++) {
//     let minIndex = i;
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[j] < arr[minIndex]) {
//         minIndex = j;
//       }
//     }
//     if (i !== minIndex) [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
//   }

//   return arr;
// }
// console.log(sortArr(arr));

function merge(arr1, arr2) {
  let i = 0,
    j = 0;
  let sortedArr = [];
  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] < arr2[j]) {
      sortedArr.push(arr1[i]);
      i++;
    } else {
      sortedArr.push(arr2[j]);
      j++;
    }
  }
  while (i < arr1.length) sortedArr.push(arr1[i++]); // Add remaining elements
  while (j < arr2.length) sortedArr.push(arr2[j++]);
  console.log(sortedArr);
}
merge([1, 5, 6], [3, 4]);
