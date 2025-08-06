// function isIsomorphic(str1, str2) {
//   if (str1.length !== str2.length) return false;
//   let counter1 = new Map();
//   let counter2 = new Map();
//   for (let i of str1) {
//     counter1.set(i, (counter1.get(i) || 0) + 1);
//   }

//   for (let i of str2) {
//     counter2.set(i, (counter2.get(i) || 0) + 1);
//   }

//   for (let i of counter1.values()) {
//     if (!counter2.get(counter1.get(i))) {
//       return false;
//     }
//     counter2.delete(counter1.get(i));
//   }
//   return true;
// }

// console.log(isIsomorphic("egg", "egg")); // Output: true

function isIsomorphic(s, t) {
  if (s.length !== t.length) return false;

  let mapS = new Map(); // Maps s[i] -> t[i]
  let mapT = new Map(); // Maps t[i] -> s[i]

  for (let i = 0; i < s.length; i++) {
    let charS = s[i];
    let charT = t[i];

    if (
      (mapS.has(charS) && mapS.get(charS) !== charT) ||
      (mapT.has(charT) && mapT.get(charT) !== charS)
    ) {
      return false;
    }

    mapS.set(charS, charT);
    mapT.set(charT, charS);
  }

  return true;
}

// ✅ Test Cases
console.log(isIsomorphic("egg", "add")); // ✅ true
console.log(isIsomorphic("foo", "bar")); // ✅ false
console.log(isIsomorphic("paper", "title")); // ✅ true
console.log(isIsomorphic("badc", "baba")); // ✅ false
