//Sorted aray of integers , the funtion should find the first pair where the sum is zero

//Method1
// function sumZero(sortedArr) {
//   if (!sortedArr.length) {
//     return false;
//   }
//   for (let i = 0; i < sortedArr.length; i++) {
//     for (let j = i + 1; j < sortedArr.length; j++) {
//       if (sortedArr[i] + sortedArr[j] === 0) {
//         return [sortedArr[i], sortedArr[j]];
//       }
//     }
//   }
//   return undefined;
// }

// let arr = [-3, -2, -1, -10, -19];
// let arr1 = [-3, -2, -1, 1, 2, 3];

// console.log(sumZero(arr1));

// Method -2 Using Two pointer Technique
// function sumZero(arr) {
//   if (!arr.length) {
//     return undefined;
//   }
//   let leftIndex = 0;
//   let rightIndex = arr.length - 1;
//   while (leftIndex < rightIndex) {
//     let sum = arr[leftIndex] + arr[rightIndex];
//     console.log(leftIndex, "==", rightIndex, "===", sum);
//     if (sum === 0) {
//       return [arr[leftIndex], arr[rightIndex]];
//     } else if (sum > 0) {
//       rightIndex--;
//     } else {
//       leftIndex++;
//     }
//   }
//   return undefined;
// }

// console.log(sumZero([-10, -3, -1, 0, 10, 23, 10]));

function findPairWithSumZero(arr) {
  if (arr.length === 0) return [];
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    console.log(arr[left], "==", arr[right]);
    let sum = arr[left] + arr[right];
    if (sum === 0) {
      return [arr[left], arr[right]];
    } else if (sum < 0) {
      left++;
    } else {
      right--;
    }
  }
  return [];
}

console.log(findPairWithSumZero([-2, -1, 0, 1, 2, 3, 4, 5]));
