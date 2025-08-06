//Write a function that takes a string and return a object contains the each character count

// Unit test
// -> case-insensitive
// -> do not count spaces or special characters
// -> Allow only alpha numeric characters

//Method - 1 without simplyfying

function charCount(str) {
  let counter = {};
  for (let i = 0; i < str.length; i++) {
    let char = str[i].toLowerCase();
    if (/[a-z0-9]/.test(char)) {
      if (counter[char] > 0) {
        counter[char]++;
      } else {
        counter[char] = 1;
      }
    }
  }
  return counter;
}

let time1 = performance.now();
charCount(
  "Vivekananda Reddyjjjjjjjjjjjjjsdfjsdfkdsjfkdsbfhdsjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjj!@ snk23432432343221 3432243243232"
);
let time2 = performance.now();

console.log((time2 - time1) / 1000, "Seconds1");

//Method -2 with simplyfying

function charCount1(str) {
  let counter = {};
  for (let char of str) {
    char = char.toLowerCase();
    if (/[a-z0-9]/.test(char)) {
      counter[char] = ++counter[char] || 1;
    }
  }
  return counter;
}

let t1 = performance.now();
charCount1(
  "Vivekananda Reddyjjjjjjjjjjjjjsdfjsdfkdsjfkdsbfhdsjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjj!@ snk23432432343221 3432243243232"
);

let t2 = performance.now();

console.log((t2 - t1) / 1000, "Seconds2");

//Method -3 with some simplyfying using Ascii values

//Ascii 0-9(48-57) a-z(97-122) A-Z(65-90)

function charCount3(str) {
  let counter = {};
  str.split("").forEach((char) => {
    char = char.toLowerCase();
    let code = char.charCodeAt(0);
    if ((code >= 97 && code <= 122) || (code >= 48 && code <= 57)) {
      counter[char] = ++counter[char] || 1;
    }
  });
  return counter;
}
let tm1 = performance.now();
charCount3(
  "Vivekananda Reddyjjjjjjjjjjjjjsdfjsdfkdsjfkdsbfhdsjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjj!@ snk23432432343221 3432243243232"
);
let tm2 = performance.now();

console.log((tm2 - tm1) / 1000, "Seconds3");

//Some more optimized code
function charCount4(str) {
  let counter = {};
  for (let char of str.toLowerCase()) {
    let code = char.charCodeAt(0);
    if ((code >= 97 && code <= 122) || (code >= 48 && code <= 57)) {
      counter[char] = (counter[char] || 0) + 1;
    }
  }
  return counter;
}
let tme1 = performance.now();
charCount4(
  "Vivekananda Reddyjjjjjjjjjjjjjsdfjsdfkdsjfkdsbfhdsjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjj!@ snk23432432343221 3432243243232"
);
let tme2 = performance.now();

console.log((tme2 - tme1) / 1000, "Seconds4");

//In the above all 4 methods -> 4th one is the best one in time complexcity
