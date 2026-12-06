

let sentence = "  I am learning JavaScript programming  ";

// Remove extra spaces from beginning and end
let cleanSentence = sentence.trim();

// Count words
let words = cleanSentence.split(" ");

// Count characters without spaces
let characters = cleanSentence.replaceAll(" ", "").length;

// Check JavaScript word
let check = cleanSentence.includes("JavaScript");

// Convert to uppercase
let upper = cleanSentence.toUpperCase();

console.log("Original:", sentence);
console.log("Total Words:", words.length);
console.log("Total Characters:", characters);
console.log("Contains JavaScript:", check);
console.log("Uppercase:", upper);
