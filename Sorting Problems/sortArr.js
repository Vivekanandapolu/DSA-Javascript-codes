// /*
// 1️⃣ Sort an Array (Basic)
// Implement Bubble Sort, Selection Sort, and Insertion Sort to sort the following array in ascending order:
// */
// let arr = [64, 34, 25, 12, 22, 11, 90];

// // Bubble Sort Algo
// function bubbleSortArr(arr) {
//   if (arr.length <= 1) return arr;
//   let swapped;
//   do {
//     swapped = false;
//     for (let i = 0; i < arr.length - 1; i++) {
//       if (arr[i] > arr[i + 1]) {
//         [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
//         swapped = true;
//       }
//     }
//   } while (swapped);
//   console.log(arr);
//   return arr;
// }

// bubbleSortArr(arr);

// //Selection Sort Algorithm
// // function selectionSortArr(arr) {
// //   if (arr.length <= 1) return arr;
// //   for (let i = 0; i < arr.length; i++) {
// //     let minValIndex = i;
// //     for (let j = i + 1; j < arr.length; j++) {
// //       if (arr[j] < arr[minValIndex]) minValIndex = j;
// //     }
// //     [arr[i], arr[minValIndex]] = [arr[minValIndex], arr[i]];
// //   }
// //   console.log(arr);
// //   return arr;
// // }

// // selectionSortArr(arr);

// //Reverse Selection sort
// function selectionSortArr(arr) {
//   if (arr.length <= 1) return arr;
//   for (let i = 0; i < arr.length; i++) {
//     let maxValIndex = i;
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[j] > arr[maxValIndex]) maxValIndex = j;
//     }
//     [arr[i], arr[maxValIndex]] = [arr[maxValIndex], arr[i]];
//   }
//   console.log(arr);
//   return arr;
// }

// selectionSortArr(arr);

// //Insertion Sort Algorithm

// function insertionSortArr(arr) {
//   if (arr.length <= 1) return arr;
//   for (let i = 1; i < arr.length; i++) {
//     let currenVal = arr[i];
//     let j = i - 1;
//     while (j >= 0 && arr[j] > currenVal) {
//       arr[j + 1] = arr[j];
//       j--;
//     }
//     arr[j + 1] = currenVal;
//   }
//   console.log(arr);
//   return arr;
// }

// insertionSortArr(arr);

//Find the Kth Smallest Element (Using Selection Sort)

function smallestEle(arr) {
  if (arr.length === 0) return undefined;
  if (arr.length === 1) return arr[0]; // Return the element itself if only one exists

  let minIndex = 0;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[minIndex]) minIndex = i;
  }
  return arr[minIndex];
}

console.log(smallestEle([7, 10, 4, 3, 20, 15]));
