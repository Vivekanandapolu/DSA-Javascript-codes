function groupAnagrams(arr) {
  let map = new Map();

  for (let i of arr) {
    let sortedStr = i.split("").sort().join("");
    if (!map.has(sortedStr)) {
      map.set(sortedStr, [i]);
    } else {
      map.get(sortedStr).push(i);
    }
    console.log(map.entries());
  }
  return Array.from(map.values());
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
