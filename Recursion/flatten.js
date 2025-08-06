// function flatten(arr) {
//   if (arr.length === 0) return [];
//   if (Array.isArray(arr[0])) {
//     return flatten(arr[0]).concat(flatten(arr.slice(1)));
//   }
//   return [arr[0]].concat(flatten(arr.slice(1)));
// }

// flatten([[1], [2], [3]]); // [1,2,3]
// console.log(flatten([[[[1], [[[2]]], [[[[[[[3]]]]]]]]]])); // [1, 2, 3]
// flatten([[[[1], [[[2]]], [[[[[[[3]]]]]]]]]]); // [1,2,3

let arrrr = [[[[[[[[1]]]]]]], [[[[3]]]], 33, [[[[[2]]]]]]; //[1,3,33,2]

function flattingArr(arr) {
  if (arr.length === 0) return [];
  if (Array.isArray(arr[0])) {
    return flattingArr(arr[0]).concat(flattingArr(arr.slice(1)));
  } else {
    return [arr[0]].concat(flattingArr(arr.slice(1)));
  }
}
console.log(flattingArr(arrrr));
