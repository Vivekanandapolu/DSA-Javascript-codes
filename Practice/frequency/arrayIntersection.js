//Brute force approach

// function intersectionsOfArrays(arr1, arr2) {
//   let commonVals = new Set();
//   for (let i of arr1) {
//     for (let j of arr2) {
//       if (i === j) {
//         commonVals.add(i);
//       }
//     }
//   }
//   return [...commonVals];
// }
// intersectionsOfArrays([1, 2, 3, 4], [4, 3, 2, 3]);

//Optimized
function intersectionsOfArrays(arr1, arr2) {
  let set1 = new Set(arr1);
  let result = new Set();

  for (let num of arr2) {
    if (set1.has(num)) {
      result.add(num);
    }
  }

  return [...result];
}
console.log(intersectionsOfArrays([1, 2, 3, 4], [4, 3, 2, 3]));
