//Add all even numbers in the Obj => obj can eitheer have nested , nested ,nested infinite..., return sum of even numbers using recursion
function addAllEvenNums(obj) {
  //Solution
  let sum = 0;
  for (let key in obj) {
    let value = obj[key];
    if (typeof value === "number" && value % 2 === 0) {
      sum += value;
    } else if (typeof value === "object" && !Array.isArray(value)) {
      sum += addAllEvenNums(value);
    }
  }
  return sum;
}

let obj = {
  num: 10,
  obj: {
    val: 11,
    num: 2,
    vals: {
      num: 100,
      isTrue: true,
    },
  },
};
addAllEvenNums(obj);
console.log(addAllEvenNums(obj)); //Output 112
