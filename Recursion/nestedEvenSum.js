function nestedEvenSum(obj) {
  let sum = 0;
  for (let key in obj) {
    let value = obj[key];
    if (typeof value === "number" && value % 2 === 0) {
      sum += value;
    } else if (typeof value === "object" && !Array.isArray(value)) {
      sum += nestedEvenSum(value);
    }
  }
  return sum;
}
var obj2 = {
  a: 2,
  b: { b: 2, bb: { b: 3, bb: { b: 2 } } },
  c: { c: { c: 2 }, cc: "ball", ccc: 5 },
  d: 1,
  e: { e: { e: 2 }, ee: "car" },
};

nestedEvenSum(obj2); // 10
