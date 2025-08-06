//Brute force Approch

// function ContainsDuplicate(arr) {
//   let frequencyCounter = new Map();
//   for (let i of arr) {
//     frequencyCounter.set(i, (frequencyCounter.get(i) || 0) + 1);
//   }
//   for (let n of frequencyCounter.values()) {
//     if (n > 1) {
//       return true;
//     }
//   }
//   return false;
// }
// console.log(ContainsDuplicate([23, 232, 2343, 24324223]));

function ContainsDuplicate(arr) {
  let frequencyCounter = new Set();
  for (let i of arr) {
    if (frequencyCounter.has(i)) return true;
    frequencyCounter.add(i);
  }
  return false;
}
console.log(ContainsDuplicate([23, 23234, 2343, 24324223]));
