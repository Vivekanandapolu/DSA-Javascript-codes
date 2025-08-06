function sameFrequency(num1, num2) {
  num1 = num1.toString();
  num2 = num2.toString();

  if (num1.length !== num2.length) return false;

  let counter = {};
  for (let i of num1) counter[i] = (counter[i] || 0) + 1;
  for (let j of num2) {
    if (!counter[j]) return false;
    counter[j]--;
  }
  return true;
}
