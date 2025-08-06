function fristUniqueChar(str) {
  let counter = new Map();
  for (let i of str) {
    counter.set(i, (counter.get(i) || 0) + 1);
  }

  for (let i = 0; i < str.length; i++) {
    if (counter.get(str[i]) === 1) return i;
  }
  return -1;
}

fristUniqueChar("vivekanandareddy");
