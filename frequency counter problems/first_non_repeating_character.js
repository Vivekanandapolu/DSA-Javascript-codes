function find_first_non_repeatin_char(str) {
  if (str.length === 0) return "None";
  let counts = new Map();

  for (let i of str) {
    counts.set(i, (counts.get(i) || 0) + 1);
  }
  for (let char of counts.keys()) {
    if (counts.get(char) === 1) {
      return char;
    }
  }
  return "None";
}
console.log(find_first_non_repeatin_char("javascript"));
