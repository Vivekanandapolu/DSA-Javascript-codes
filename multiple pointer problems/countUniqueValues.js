// In a Sorted Array; count the uniquevalues

//method -1 using while loop
function countUniqueValues(arr) {
  if (arr.length == 0) return 0;
  let first = 0;
  let second = 1;
  while (second < arr.length) {
    if (arr[first] == arr[second]) {
      second += 1;
    } else {
      first += 1;
      arr[first] = arr[second];
    }
  }
  return first + 1;
}
let arr = [1, 1, 1, 2, 4, 4, 5, 6, 7, 8, 8, 9, 10];

console.log(countUniqueValues(arr));

//Method -2 using basic for loop ==> Efficient
// function countUniqueValues(arr) {
//   if (arr.length == 0) return 0;
//   let i = 0;
//   for (let j = 1; j < arr.length; j++) {
//     if (arr[i] !== arr[j]) {
//       i++;
//       arr[i] = arr[j];
//     }
//   }
//   return i + 1;
// }
// let arr = [1, 1, 1, 2, 4, 4, 5, 6, 7, 8, 8, 9, 10];

// console.log(countUniqueValues(arr));

//method -3 using slow and fast pointer approch in two pointer pattern for un sorted array

function countUniquesvaluesCount(arr) {
  if (arr.length === 0) return 0;
  let i = 0;
  for (let j = 1; j < arr.length; j++) {
    if (arr[i] !== arr[j]) {
      i++;
      arr[i] = arr[j];
    }
  }
  console.log(arr.slice(0, i + 1));
  return i + 1;
}

console.log(countUniquesvaluesCount([1, 1, 1, 2, 4, 4, 5, 6, 7, 8, 8, 9, 10]));
