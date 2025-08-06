function capitalizeWords(arr) {
  if (arr.length === 0) return [];
  let currentStr = arr[0].toUpperCase();
  return [currentStr, ...capitalizeWords(arr.slice(1))];
}

let words = ["i", "am", "learning", "recursion"];
capitalizeWords(words); // ['I', 'AM', 'LEARNING', 'RECURSION']
