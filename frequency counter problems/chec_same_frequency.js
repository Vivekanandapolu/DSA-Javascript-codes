//Method-1 Brute force

// function sameFrequency(a,b){
//     // good luck. Add any arguments you deem necessary.
//     a = Number(a.toString().split('').sort((a,b)=>a-b).join(''))
//     b = Number(b.toString().split('').sort((a,b)=>a-b).join(''))
//       if(a.length !== b.length) return false;
//       if(a!==b)return false
//       return true
//   }
//   sameFrequency(182,281)

//Method-2 optimized using frequency Counter

function sameFrequency(a, b) {
  // good luck. Add any arguments you deem necessary.
  a = a.toString();
  b = b.toString();
  if (a.length !== b.length) return false;
  let frequencyCounter = {};
  for (let val of b) {
    frequencyCounter[val] = (frequencyCounter[val] || 0) + 1;
  }
  for (let i of a) {
    if (!frequencyCounter[i]) {
      return false;
    } else {
      frequencyCounter[i]--;
    }
  }
  return true;
}
sameFrequency(18228, 28821);
