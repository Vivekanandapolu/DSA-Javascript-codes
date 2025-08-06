// NOrmal

// function countVowels(str) {
//   let count = 0;
//   let vowels = ["a", "e", "i", "o", "u"];
//   for (let i of str) {
//     if (vowels.includes(i)) {
//       count++;
//     }
//   }
//   console.log(count);
// }

// countVowels("vivekananda");

function countVowels(str) {
  if (str.length === 0) return 0;
  let vowels = ["a", "e", "i", "o", "u"];
  if (vowels.includes(str[0].toLowerCase())) {
    return 1 + countVowels(str.slice(1));
  } else {
    return countVowels(str.slice(1));
  }
}

countVowels("vivekananda");
console.log(countVowels("vivekananda"));
