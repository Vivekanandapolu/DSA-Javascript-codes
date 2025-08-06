// Capitalize each word in the arr of strings ['foo',"bar","world","hello"] using recursion;

function capitalizeWords(arr) {
  if (arr.length === 0) return []; //base Condition
  let firstWord = arr[0].toUpperCase();
  return [firstWord].push(...capitalizeWords(arr.slice(1)));
}
capitalizeWords(["foo", "bar", "world", "hello"]);

/*
"bar", "world", "hello"

firstWord = bar
hello.push([]) = >[hello]

word,hello
*/
