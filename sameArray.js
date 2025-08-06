// function same(arr1, arr2) {
//   //Check the lengths of the array has same or not , if not return false. else continue
//   let isEveryNumberHassquared = false;
//   if (arr1.length !== arr2.length) {
//     return false;
//   }

//   //Check all the numbers in both the arrays are numbers are not .
//   let checkiSAllareNumbersOrNot =
//     arr1.some((i) => isNaN(i)) || arr2.some((i) => isNaN(i));

//   if (!checkiSAllareNumbersOrNot) {
//     for (let i of arr1) {
//       let squaredValue = i * i;
//       if (!arr2.includes(squaredValue)) {
//         isEveryNumberHassquared = false;
//       } else {
//         isEveryNumberHassquared = true;
//       }
//     }
//   }
//   return isEveryNumberHassquared;
// }
//Both the arrays
// let arr1 = [1, 2, 3];
// let arr2 = [1, 4, 9];
// same(arr1, arr2);

function same(arr1, arr2) {
  //Check the lengths of the array has same or not , if not return false. else continue
  if (arr1.length !== arr2.length) {
    return false;
  }

  for (let i of arr1) {
    let currentIndex = arr2.indexOf(i * i);
    if (currentIndex == -1) {
      return false;
    }
    console.log(arr2);
    arr2.splice(currentIndex, 1);
  }
  return true;
}

let arr1 = [1, 2, 3];
let arr2 = [1, 4, 9];
console.log(same(arr1, arr2));
