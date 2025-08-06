function capitalizeFirst(arr) {
  if (arr.length === 0) return [];
  let currentStr = arr[0][0].toUpperCase() + arr[0].slice(1);
  return [currentStr, ...capitalizeFirst(arr.slice(1))];
}

console.log(capitalizeFirst(["car", "taco", "banana"]));
