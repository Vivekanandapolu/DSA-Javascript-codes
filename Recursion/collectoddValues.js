function outer(list) {
  let oddValues = [];

  function helperFun(values) {
    if (values.length <= 1) return values;
    if (values[0] % 2 !== 0) {
      oddValues.push(values[0]);
    }
    helperFun(values.slice(1));
  }
  helperFun(list);
  return oddValues;
}

console.log(outer([12, 3, 4, 5, 2, 43, 2432, 3, 2, 3, 3, 2]));
