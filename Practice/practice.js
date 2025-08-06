class Practice {
  constructor() {}
  //Find the pair which the sum is = 0 return the pair elements in a sorted array.
  sumZero_BruteForce(arr) {
    if (arr.length == 0) return undefined;
    for (let i = 0; i < arr.length; i++) {
      for (let j = 1; j < arr.length; j++) {
        if (arr[i] + arr[j] === 0) {
          return [arr[i], arr[j]];
        }
      }
    }
    return undefined;
  }

  sumZero_Optimized(arr) {
    if (arr.length === 0) return undefined;
    let left = 0;
    let right = arr.length - 1;
    while (left < right) {
      let sum = arr[left] + arr[right];
      if (sum === 0) {
        return [arr[left], arr[right]];
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
    return undefined;
  }

  //Find no of unique elements in the given sorted array
  checkUniqueValues(arr) {
    if (arr.length === 0) return 0;
    let i = 0;
    for (let j = 1; j < arr.length; j++) {
      if (arr[i] !== arr[j]) {
        i++;
        arr[i] = arr[j];
      }
    }
    return i + 1;
  }
}

const practice = new Practice();
// console.log(practice.sumZero_BruteForce([-9, -2, -1, 3, 4, 5, 6, 7]));
// console.log(practice.sumZero_Optimized([-9, -2, -1, 2, 3, 4, 5, 6, 7]));
// console.log(practice.checkUniqueValues([-1, -1, 2, 3, 3, 3, 4, 5, 5, 6, 7, 7]));

//[-9-1,2,3,4,5,6,7,9]

//Remove Duplicates from the sorted arr (only positive numbers) => [1,1,1,2,3,4,5,6,7,8,8] =>[1,2,3,4,5,6,7,8]

function removeDuplicates(arr) {
  //O(n^2)
  let i = 0;

  for (let j = 1; j < arr.length; j++) {
    if (arr[i] !== arr[j]) {
      i++;
      arr[i] = arr[j];
    }
  }
  console.log(arr.slice(0, i + 1), i + 1);
}
// removeDuplicates([1, 1, 2, 3, 3, 4, 5]);

// Find the pair when two elements are added that matches the target value

function findPair1(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) {
        return [arr[i], arr[j]];
      }
    }
  }
  return [];
}

let tm = performance.now();
findPair1([1, 1, 2, 3, 3, 4, 5], 6);
let tm1 = performance.now();
console.log((tm1 - tm) / 1000, "Seconds");

function findPair(arr, target) {
  let i = 0;
  let j = arr.length - 1;

  while (i < j) {
    let sum = arr[i] + arr[j];
    if (sum === target) {
      return [arr[i], arr[j]];
    } else if (sum < target) {
      i++;
    } else {
      j--;
    }
  }
  return [];
}

let time = performance.now();
findPair([1, 1, 2, 3, 3, 4, 5], 6);
let time1 = performance.now();
console.log((time1 - time) / 1000, "Seconds");

///count the no of uniqe count in the string; "vivek" = > 3

// function countUnique(str) {
//   let count = new Map();
//   for (let i of str) {
//     count.set(i, (count.get(i) || 0) + 1);
//   }

//   let uniqueCount = 0;
//   for (let val of count.keys()) {
//     if (count.get(val) == 1) {
//       uniqueCount++;
//     }
//   }
//   console.log(uniqueCount);
// }
// countUnique("vivek");

function countUnique(str) {
  let count = {};
  let uniqueCount = 0;
  for (let i of str) {
    count[i] = (count[i] || 0) + 1;
  }

  for (let val in count) {
    if (count[val] == 1) {
      uniqueCount++;
    }
  }
  console.log(uniqueCount);
}
countUnique("vivek");
