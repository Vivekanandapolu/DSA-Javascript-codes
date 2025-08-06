function averagePair(arr, avgNum) {
  // add whatever parameters you deem necessary - good luck!
  if (arr.length === 0) return false;
  for (let i = 0; i < arr.length; i++) {
    for (let j = 1; j < arr.length; j++) {
      if ((arr[i] + arr[j]) / 2 === avgNum) {
        return true;
      }
    }
  }
  return false;
}
let tm1 = performance.now();
averagePair([1, 3, 3, 5, 6, 7, 10, 12, 19], 3);
let tm2 = performance.now();
console.log((tm2 - tm1) / 1000, "Seconds");
///Ends with O(n2) ;

//Oprimized Solution with O(n) time complexity
function averagePair2(arr, avgNum) {
  if (arr.length === 0) return false;
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    let avgVal = (arr[left] + arr[right]) / 2;
    if (avgVal === avgNum) {
      return true;
    } else if (avgVal < avgNum) {
      left++;
    } else {
      right--;
    }
  }
  return false;
}

let time1 = performance.now();
averagePair2([1, 3, 3, 5, 6, 7, 10, 12, 19], 3);
let time2 = performance.now();
console.log((time2 - time1) / 1000, "Seconds for second approach");
