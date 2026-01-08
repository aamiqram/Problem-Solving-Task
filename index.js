// Problem 1: Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}

// Problem 2: Count Vowels in a String
function countVowels(str) {
  let count = 0;
  const vowels = "aeiouAEIOU";

  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

// Problem 3: Check for Palindrome
function isPalindrome(str) {
  const reversed = str.split("").reverse().join("");
  return str === reversed;
}

// Problem 4: Find the Maximum Number
function findMax(arr) {
  return Math.max(...arr);
}

// Problem 5: Remove Duplicates from an Array
function removeDuplicates(arr) {
  return [...new Set(arr)];
}

// Problem 6: Sum of All Numbers in an Array
function sumArray(arr) {
  return arr.reduce((total, current) => total + current, 0);
}

// Problem 7: Find Even Numbers in an Array
function filterEvenNumbers(arr) {
  return arr.filter((num) => num % 2 === 0);
}

// Problem 8: Capitalize First Letter of Each Word
function capitalizeWords(str) {
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// Problem 9: Find the Factorial of a Number
function findFactorial(num) {
  if (num < 0) return undefined;
  let factorial = 1;
  for (let i = 1; i <= num; i++) {
    factorial *= i;
  }
  return factorial;
}

// Problem 10: PingPong Challenge
function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}

// --- TESTING THE FUNCTIONS ---
console.log("1. Reverse:", reverseString("drawer"));
console.log("2. Vowels:", countVowels("Education"));
console.log("3. Palindrome:", isPalindrome("racecar"));
console.log("4. Max:", findMax([54, 10, 96, 31]));
console.log("5. Unique:", removeDuplicates([1, 2, 2, 3, 4, 4, 5]));
console.log("6. Sum:", sumArray([1, 2, 3, 4, 5, 6, 7, 8, 9]));
console.log("7. Evens:", filterEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
console.log("8. Capitalize:", capitalizeWords("assignment completed"));
console.log("9. Factorial:", findFactorial(7));
console.log("10. PingPong:");
pingPong();
