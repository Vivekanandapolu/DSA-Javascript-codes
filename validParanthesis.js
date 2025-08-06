function isValid(s) {
  let stack = [];
  let map = {
    ")": "(",
    "}": "{",
    "]": "[",
  };

  for (let char of s) {
    if (!map[char]) {
      stack.push(char); // Push opening brackets
    } else {
      if (stack.pop() !== map[char]) return false; // Mismatched closing bracket
    }
  }

  return stack.length === 0; // Check if all brackets are closed
}

// Test Cases
isValid("()");
