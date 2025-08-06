let people = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 20 },
  { name: "Charlie", age: 30 },
];

//Insertion Sort

// function sortObjects(arr, func) {
//   if (arr.length <= 1) return arr;
//   const comparator =
//     func && typeof func === "function" ? func : (a, b) => a.age - b.age;
//   for (let i = 1; i < arr.length; i++) {
//     let currentObj = arr[i];
//     let j = i - 1;
//     while (j >= 0 && comparator(arr[j], currentObj) > 0) {
//       arr[j + 1] = arr[j];
//       j--;
//     }
//     arr[j + 1] = currentObj;
//   }
//   console.log(arr);
//   return arr;
// }

//Bubble Sort

function sortObjects(arr, func) {
  if (arr.length <= 1) return arr;
  let sortedArr = [...arr]; // Clone array

  const comparator =
    func && typeof func === "function" ? func : (a, b) => a.age - b.age;
  let swapped;
  do {
    swapped = false;
    for (let i = 0; i < sortedArr.length - 1; i++) {
      if (comparator(sortedArr[i], sortedArr[i + 1]) > 0) {
        [sortedArr[i + 1], sortedArr[i]] = [sortedArr[i], sortedArr[i + 1]];
        swapped = true;
      }
    }
  } while (swapped);
  console.log(sortedArr);
  return sortedArr;
}

//Selection Sort for objects
// function sortObjects(arr, func) {
//   if (arr.length <= 1) return arr;
//   const comparator =
//     func && typeof func === "function" ? func : (a, b) => a.age - b.age;
//   for (let i = 0; i < arr.length; i++) {
//     let minIndex = i;
//     for (let j = i + 1; j < arr.length; j++) {
//       if (comparator(arr[minIndex], arr[j]) > 0) minIndex = j;
//     }
//     if (i !== minIndex) [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
//   }
//   console.log(arr);
//   return arr;
// }

// function helperFunc(a, b) {
//   return a.age - b.age;
// }
// sortObjects([...people], helperFunc);

function sortObjects(arr, func) {
  if (arr.length <= 1) return arr;
  const comparator =
    func && typeof func === "function" ? func : (a, b) => a.age - b.age;

  const nameComp = (a, b) => a.name.localeCompare(b.name);

  let swapped;
  do {
    swapped = false;

    for (let i = 0; i < arr.length - 1; i++) {
      console.log(comparator(arr[i], arr[i + 1]));
      if (comparator(arr[i], arr[i + 1]) > 0) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        swapped = true;
      } else if (comparator(arr[i], arr[i + 1]) === 0) {
        console.log("Else ");
        if (nameComp(arr[i], arr[i + 1]) > 0) {
          [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
          swapped = true;
        }
      }
    }
  } while (swapped);
  return arr;
}

function helperFunc(a, b) {
  return a.age - b.age;
}

let students = [
  { name: "Zara", age: 30 },
  { name: "Alice", age: 30 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 20 },
];

sortObjects(students);
