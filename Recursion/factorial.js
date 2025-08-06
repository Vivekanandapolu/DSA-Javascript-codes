function factorial(num) {
  if (num === 0) return 1;
  console.log(num);
  return num * factorial(num - 1);
}
factorial(5);

function printDownToNum(num) {
  if (num === 5) {
    console.log(5);
    return 5;
  }
  console.log(num);
  return printDownToNum(num - 1);
}
printDownToNum(10);
